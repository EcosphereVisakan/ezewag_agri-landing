import {DatabaseSync} from 'node:sqlite'
import {createHmac,createHash,randomUUID,timingSafeEqual} from 'node:crypto'
import {session,resources} from './src/workshop.js'

const amount=29900
const valid=(secret,data,sig)=>!!secret&&typeof sig==='string'&&/^[a-f0-9]{64}$/i.test(sig)&&timingSafeEqual(createHmac('sha256',secret).update(data).digest(),Buffer.from(sig,'hex'))
const hash=value=>createHash('sha256').update(value).digest('hex')
const text=(v,max)=>typeof v==='string'&&v.length<=max?v.trim():''
function campaign(source){
 if(!source||typeof source!=='object')return null
 return JSON.stringify(Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','fbc','referrer'].map(k=>[k,text(source[k],512)])))
}
export function createApi(env=process.env,send=fetch,settings=session){
 const db=new DatabaseSync(env.DB_PATH||'requests.sqlite')
 db.exec(`PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS workshop(
 id TEXT PRIMARY KEY, name TEXT, email TEXT UNIQUE COLLATE NOCASE, phone TEXT UNIQUE,
 product TEXT, consent INTEGER, source TEXT, owner TEXT, created INTEGER,
 lockUntil INTEGER DEFAULT 0, orderId TEXT UNIQUE, payment TEXT UNIQUE, paidAt INTEGER);
 CREATE TABLE IF NOT EXISTS jobs(reg TEXT, kind TEXT, retry INTEGER DEFAULT 0, attempts INTEGER DEFAULT 0, PRIMARY KEY(reg,kind));`)
 const run=(sql,...args)=>db.prepare(sql).run(...args)
 const get=(sql,...args)=>db.prepare(sql).get(...args)
 const {RAZORPAY_KEY_ID:key,RAZORPAY_KEY_SECRET:secret,RAZORPAY_WEBHOOK_SECRET:webhook,JOIN_URL:join,GRAPH_VERSION:version}=env
 const whatsapp=!!(env.WA_TOKEN&&env.WA_PHONE_ID&&env.WA_TEMPLATE&&version)
 const deadline=Date.parse(settings.deadline)
 const start=Date.parse(settings.start)
 const closed=()=>Date.now()>=Math.min(deadline||Infinity,start||Infinity,Date.parse('2026-12-28T00:00:00+05:30'))
 const pay=!!(key&&secret&&webhook&&env.RESEND_API_KEY&&env.EMAIL_FROM&&join?.startsWith('https://')&&
  settings.platform&&settings.start.startsWith('2026-12-27T')&&[settings.start,settings.deadline].every(t=>t.endsWith('+05:30'))&&deadline<=start&&
  Object.values(settings.policies).every(url=>url.startsWith('https://'))&&resources.every(r=>env[r.key]?.startsWith('https://')))
 async function request(url,token,body,extra={}){
  const response=await send(url,{method:body?'POST':'GET',headers:{Authorization:token,'Content-Type':'application/json',...extra},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)})
  if(!response.ok)throw Error('Provider unavailable')
  return response.json()
 }
 const razor=(path,body)=>request('https://api.razorpay.com/v1/'+path,'Basic '+Buffer.from(key+':'+secret).toString('base64'),body)
 async function confirm(row,payment){
  if(!row||!/^pay_[a-zA-Z0-9]+$/.test(payment))return false
  if(row.payment)return row.payment===payment
  const p=await razor('payments/'+payment)
  if(p.id!==payment||p.order_id!==row.orderId||p.amount!==amount||p.currency!=='INR'||p.status!=='captured'||!p.captured)return false
  db.exec('BEGIN IMMEDIATE')
  try{
   if(run('UPDATE workshop SET payment=?,paidAt=? WHERE id=? AND payment IS NULL',payment,Date.now(),row.id).changes){
    const jobs=['email']
    if(row.consent&&whatsapp)jobs.push('whatsapp')
    if(row.source&&env.META_TOKEN&&env.VITE_META_PIXEL_ID&&version)jobs.push('purchase')
    for(const kind of jobs)run('INSERT INTO jobs(reg,kind) VALUES(?,?)',row.id,kind)
   }
   db.exec('COMMIT')
  }catch(e){db.exec('ROLLBACK');throw e}
  return get('SELECT payment FROM workshop WHERE id=?',row.id).payment===payment
 }
 async function drain(){
  const row=get('SELECT * FROM jobs JOIN workshop ON reg=id WHERE retry<=? ORDER BY retry LIMIT 1',Date.now())
  if(!row||!run('UPDATE jobs SET retry=?,attempts=attempts+1 WHERE reg=? AND kind=? AND retry=?',Date.now()+60000,row.id,row.kind,row.retry).changes)return
  try{
   const graph='https://graph.facebook.com/'+version+'/'
   if(row.kind==='email'){
    const time=new Date(start).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})
    await request('https://api.resend.com/emails','Bearer '+env.RESEND_API_KEY,{
     from:env.EMAIL_FROM,to:[row.email],subject:'Your Ezewag Agri Export Workshop seat is confirmed',
     text:['Payment of ₹299 verified. Reference '+row.payment,time+' IST · '+settings.platform,'Join here '+join,...resources.map(r=>r.name+' — '+env[r.key])].join('\n')
    },{'Idempotency-Key':row.id})
   }else if(row.kind==='whatsapp'){
    await request(graph+env.WA_PHONE_ID+'/messages','Bearer '+env.WA_TOKEN,{messaging_product:'whatsapp',to:row.phone,type:'template',template:{name:env.WA_TEMPLATE,language:{code:env.WA_LANGUAGE||'en'},components:[{type:'body',parameters:[{type:'text',text:join}]}]}})
   }else{
    const source=JSON.parse(row.source)
    await request(graph+env.VITE_META_PIXEL_ID+'/events','Bearer '+env.META_TOKEN,{data:[{
     event_name:'Purchase',event_id:row.orderId,event_time:Math.floor(row.paidAt/1000),action_source:'website',event_source_url:'https://agri.ezewag.in/',
     user_data:{em:[hash(row.email)],ph:[hash(row.phone)],fbc:source.fbc||undefined},custom_data:{value:299,currency:'INR',order_id:row.orderId}
    }]})
   }
   run('DELETE FROM jobs WHERE reg=? AND kind=?',row.id,row.kind)
  }catch{
   console.error('Delivery retry scheduled',row.kind)
   run('UPDATE jobs SET retry=? WHERE reg=? AND kind=?',Date.now()+Math.min(3600000,30000*2**row.attempts),row.id,row.kind)
  }
 }
 const limits=new Map()
 async function handle(req,res){
  function reply(code,body={}){
   res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'})
   res.end(JSON.stringify(body))
  }
  const path=req.url
  if(path==='/api/status'&&req.method==='GET')return reply(200,{pay,whatsapp:pay&&whatsapp,closed:closed()})
  if(req.method!=='POST'||req.headers['content-type']?.split(';')[0]!=='application/json')return reply(400)
  if(req.headers['sec-fetch-site']==='cross-site')return reply(403)
  const hook=path==='/api/webhook'
  if(!hook){
   const ip=env.TRUST_PROXY==='1'&&req.headers['x-real-ip']||req.socket.remoteAddress
   const now=Date.now()
   for(const [k,v] of limits)if(v.until<now)limits.delete(k)
   if(!limits.has(ip))limits.set(ip,{until:now+60000,n:0})
   if(++limits.get(ip).n>60)return reply(429)
  }
  let raw=''
  req.setEncoding('utf8')
  for await(const chunk of req){raw+=chunk;if(raw.length>(hook?65536:8192))return reply(413)}
  if(hook&&!valid(webhook,raw,req.headers['x-razorpay-signature']))return reply(403)
  let data
  try{data=JSON.parse(raw)}catch{return reply(400)}
  if(!data||typeof data!=='object')return reply(400)
  if(hook){
   if(data.event!=='payment.captured')return reply(200)
   const p=data.payload?.payment?.entity
   const row=get('SELECT * FROM workshop WHERE orderId=?',p?.order_id||'')
   if(!row)return reply(200)
   return reply(await confirm(row,p.id)?200:409)
  }
  if(path==='/api/verify'){
   const row=get('SELECT * FROM workshop WHERE id=?',text(data.token,36))
   const pid=data.razorpay_payment_id
   if(!row?.orderId||row.orderId!==data.razorpay_order_id||!valid(secret,row.orderId+'|'+pid,data.razorpay_signature))return reply(403)
   return reply(200,{paid:await confirm(row,pid),order:row.orderId})
  }
  if(path!=='/api/register')return reply(404)
  if(closed())return reply(409,{reason:'closed'})
  if(data.mode!==(pay?'pay':'request'))return reply(409)
  const name=text(data.name,100),email=text(data.email,254).toLowerCase(),product=text(data.product,100)
  let phone=text(data.phone,22).replaceAll(' ','')
  if(/^\d{10}$/.test(phone))phone='91'+phone
  phone=phone.replace(/^\+/,'')
  if(!name||!/^\d{10,15}$/.test(phone)||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email))return reply(422,{reason:'invalid'})
  const owner=req.headers.cookie?.match(/(?:^|; *)agri=([a-f0-9-]{36})(?:;|$)/)?.[1]||randomUUID()
  res.setHeader('Set-Cookie','agri='+owner+'; Path=/api; HttpOnly; SameSite=Lax; Max-Age=2592000'+(env.NODE_ENV==='production'?'; Secure':''))
  run('INSERT OR IGNORE INTO workshop(id,name,email,phone,product,consent,source,owner,created) VALUES(?,?,?,?,?,?,?,?,?)',randomUUID(),name,email,phone,product,Number(whatsapp&&data.whatsapp==='on'),campaign(data.source),hash(owner),Date.now())
  const row=get('SELECT * FROM workshop WHERE email=? AND phone=?',email,phone)
  if(!row||row.payment||row.owner!==hash(owner))return reply(409,{reason:'duplicate'})
  if(!pay)return reply(200,{saved:true})
  run('UPDATE workshop SET consent=?,source=?,name=?,product=? WHERE id=?',Number(whatsapp&&data.whatsapp==='on'),campaign(data.source),name,product,row.id)
  if(!row.orderId){
   if(!run('UPDATE workshop SET lockUntil=? WHERE id=? AND lockUntil<? AND orderId IS NULL',Date.now()+30000,row.id,Date.now()).changes)return reply(409)
   try{
    const order=await razor('orders',{amount,currency:'INR',receipt:row.id})
    if(!order.id)throw Error()
    row.orderId=order.id
    run('UPDATE workshop SET orderId=? WHERE id=?',order.id,row.id)
   }finally{run('UPDATE workshop SET lockUntil=0 WHERE id=?',row.id)}
  }
  return reply(200,{order:row.orderId,key,token:row.id})
 }
 return {db,drain,handler:(req,res)=>handle(req,res).catch(()=>{res.writeHead(503);res.end('{}')})}
}
