import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createHmac} from 'node:crypto'
import {createApi} from './api.js'

const user={email:'user@example.invalid',name:'Test',phone:'9876543210',mode:'pay'}
const env={DB_PATH:':memory:',RAZORPAY_KEY_ID:'key',RAZORPAY_KEY_SECRET:'secret',RAZORPAY_WEBHOOK_SECRET:'hook',JOIN_URL:'https://example.invalid',RESEND_API_KEY:'test',EMAIL_FROM:'test',GRAPH_VERSION:'test',WA_PHONE_ID:'test',WA_TOKEN:'test',WA_TEMPLATE:'test',META_TOKEN:'test',VITE_META_PIXEL_ID:'test'}
const settings={start:'2026-12-27T12:00:00+05:30',deadline:'2026-12-27T00:00:00+05:30',platform:'test',policies:{terms:'https://example.invalid'}}
const sign=(data,key)=>createHmac('sha256',key).update(data).digest('hex')

async function setup(t,options=env,config=settings){
 t.mock.timers.enable({apis:['Date'],now:Date.parse('2026-12-22')})
 const calls=[]
 const payment={id:'pay_1',order_id:'order_1',amount:29900,currency:'INR',status:'captured',captured:true}
 const api=createApi(options,async(url,opts)=>{
  calls.push([url,opts.body&&JSON.parse(opts.body)])
  return Response.json(url.endsWith('/orders')?{id:'order_1'}:payment)
 },config)
 const server=createServer(api.handler)
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>{server.close();api.db.close()})
 let cookie=''
 async function post(route,data,headers={}){
  const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+route,{method:'POST',body:JSON.stringify(data),headers:{cookie,'content-type':'application/json',...headers}})
  cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
  return {status:r.status,...await r.json()}
 }
 return {api,post,calls,payment}
}
test('requests validate and deduplicate without gateway',async t=>{
 const {api,post,calls}=await setup(t,{DB_PATH:':memory:'})
 assert.equal((await post('register',user)).status,409)
 const request={...user,mode:'request'}
 assert.equal((await post('register',{...request,phone:''})).status,422)
 assert.ok((await post('register',request)).saved)
 assert.ok((await post('register',request)).saved)
 assert.equal((await post('register',{...request,email:'other@example.invalid'})).status,409)
 assert.equal(api.db.prepare('SELECT count(*) AS n FROM workshop').get().n,1)
 assert.equal(calls.length,0)
})
test('deadline enforced at IST boundary',async t=>{
 const {post}=await setup(t)
 t.mock.timers.setTime(Date.parse('2026-12-26T18:30:00Z'))
 assert.equal((await post('register',user)).reason,'closed')
})
test('retries use one order and only a verified capture triggers deliveries',async t=>{
 const {api,post,calls,payment}=await setup(t)
 const input={...user,source:{utm_source:'test'},whatsapp:'on'}
 const order=await post('register',input)
 assert.equal(order.order,'order_1')
 assert.equal((await post('register',input)).token,order.token)
 assert.equal(calls.length,1)
 assert.equal(calls[0][1].amount,29900)
 const proof={token:order.token,razorpay_order_id:order.order,razorpay_payment_id:'pay_1',razorpay_signature:sign('order_1|pay_1','secret')}
 assert.equal((await post('verify',{...proof,razorpay_signature:'bad'})).status,403)
 for(const [k,v] of Object.entries({captured:false,amount:300,currency:'USD',order_id:'order_2'})){
  const old=payment[k];payment[k]=v
  assert.equal((await post('verify',proof)).paid,false)
  payment[k]=old
 }
 assert.equal(api.db.prepare('SELECT count(*) n FROM jobs').get().n,0)
 const data={event:'payment.captured',payload:{payment:{entity:payment}}}
 assert.equal((await post('webhook',data)).status,403)
 const headers={'x-razorpay-signature':sign(JSON.stringify(data),'hook')}
 assert.equal((await post('webhook',data,headers)).status,200)
 assert.ok((await post('verify',proof)).paid)
 assert.equal((await post('webhook',data,headers)).status,200)
 assert.equal((await post('register',input)).status,409)
 for(let i=0;i<5;i++)await api.drain()
 assert.equal(calls.filter(([url])=>url.endsWith('emails')).length,1)
 assert.equal(calls.filter(([url])=>url.endsWith('messages')).length,1)
 assert.equal(calls.filter(([url])=>url.endsWith('events')).length,1)
 assert.equal(calls.find(([url])=>url.endsWith('events'))[1].data[0].event_id,order.order)
})
test('without opt-in only email is queued',async t=>{
 const {api,post,payment}=await setup(t)
 await post('register',user)
 const data={event:'payment.captured',payload:{payment:{entity:payment}}}
 await post('webhook',data,{'x-razorpay-signature':sign(JSON.stringify(data),'hook')})
 assert.deepEqual(api.db.prepare('SELECT kind FROM jobs').all().map(j=>j.kind),['email'])
})
