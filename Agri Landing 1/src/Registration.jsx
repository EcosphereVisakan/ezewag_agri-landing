import RegistrationCTA from './RegistrationCTA'
import React,{useEffect,useState,useRef} from 'react'
import {X,Timer} from 'lucide-react'
import {session,end,time} from './workshop'
import {Price} from './Sections'
import {track,attribution} from './tracking'

const promotionKey='agri-2026-12-27-early-bird'
const cycleMs=14*60*1000

function useEarlyBird(visible){
 const [seconds,setSeconds]=useState(0)
 useEffect(()=>{
  if(!visible)return
  const now=Date.now()
  let until
  try{
   const saved=localStorage.getItem(promotionKey)
   until=saved===null?now+cycleMs:Number(saved)
   if(saved===null)localStorage.setItem(promotionKey,String(until))
  }catch{return}
  if(!Number.isFinite(until))return
  const deadline=Math.min(end||Infinity,Date.parse(session.start)||Infinity,Date.parse('2026-12-28T00:00:00+05:30'))
  let timeout
  function tick(){
   const now=Date.now()
   // Keep the original cycle boundary across reloads and background tabs.
   const elapsed=Math.max(0,now-(until-cycleMs))
   const remaining=Math.min(cycleMs-elapsed%cycleMs,deadline-now)
   setSeconds(Math.max(0,Math.ceil(remaining/1000)))
   if(remaining>0)timeout=setTimeout(tick,remaining%1000||1000)
  }
  tick()
  return ()=>clearTimeout(timeout)
 },[visible])
 return seconds
}

export function Sticky({open,book}){
 const [past,set]=useState(false)
 const [mobile,setMobile]=useState(false)
 useEffect(()=>{
  const media=window.matchMedia('(max-width:849px)')
  const update=()=>setMobile(media.matches)
  update()
  media.addEventListener('change',update)
  return ()=>media.removeEventListener('change',update)
 },[])
 useEffect(()=>{
  const observer=new IntersectionObserver(([e])=>set(e.boundingClientRect.bottom<=0),{rootMargin:'0px 0px 10000px 0px'})
  observer.observe(document.querySelector('.offer .cta'))
  return ()=>observer.disconnect()
 },[])
 const visible=mobile&&past&&!open
 const seconds=useEarlyBird(visible)
 if(!visible)return null
 const clock=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
 return <footer>
   {seconds>0?<div className="early-bird">
     <span>Early Bird Offer</span>
     <strong role="timer" aria-label="Repeating 14-minute reminder"><Timer size={18} aria-hidden="true"/>{clock}</strong>
     <small>Repeats every 14 min</small>
   </div>:<Price/>}
   <RegistrationCTA onClick={book}>Book My Seat{seconds>0?' — ₹299':''}</RegistrationCTA>
 </footer>
}
async function api(path,data){
 const r=await fetch('/api/'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)}:{cache:'no-store'})
 const result=await r.json()
 if(!r.ok)throw Error(result.reason)
 return result
}
function checkout(){
 if(window.Razorpay)return Promise.resolve()
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='https://checkout.razorpay.com/v1/checkout.js'
  script.onload=resolve;script.onerror=()=>reject(Error('checkout'))
  document.head.appendChild(script)
 })
}
export function Registration({dialog,open,onClose}){
 const [config,configure]=useState(null)
 const [status,set]=useState('')
 const [error,fail]=useState('')
 const proof=useRef(null)
 const busy=['saving','paying','verifying'].includes(status)
 useEffect(()=>{
  if(open)api('status').then(configure).catch(()=>configure({offline:true}))
 },[open])
 async function verify(){
  set('verifying');fail('')
  try{
   const {paid,order}=await api('verify',proof.current)
   if(!paid)throw Error()
   set('paid')
   track('Purchase',{transaction_id:order},order)
   track('RegistrationConfirmed',{},order+'-confirmed')
  }catch{
   set('pending');fail('Payment is not yet verified. Check again before paying elsewhere. Your payment reference is '+proof.current.razorpay_payment_id+'.')
  }
 }
 async function submit(e){
  e.preventDefault()
  if(busy)return
  if(proof.current)return verify()
  const data=Object.fromEntries(new FormData(e.currentTarget))
  fail('');set('saving')
  track('RegistrationFormSubmission')
  try{
   const result=await api('register',{...data,source:attribution(),mode:config.pay?'pay':'request'})
   if(result.saved)return set('saved')
   if(!result.order||!result.key)throw Error()
   await checkout()
   // Native modal dialogs sit above Razorpay's iframe. Keep the sticky bar suppressed.
   function restore(){if(!dialog.current.open)dialog.current.showModal()}
   let done=false
   const rz=new window.Razorpay({
    key:result.key,order_id:result.order,amount:29900,currency:'INR',name:'Ezewag',description:'Agri Export Workshop',
    prefill:{name:data.name,email:data.email,contact:data.phone},theme:{color:'#205250'},
    retry:{enabled:false},
    modal:{ondismiss(){if(done)return;restore();set('');fail('Checkout closed. You can try again.');track('PaymentFailed',{reason:'dismissed'})}},
    handler(response){done=true;proof.current={...response,token:result.token};restore();verify()}
   })
   rz.on('payment.failed',()=>{if(done)return;done=true;rz.close();restore();set('');fail('Payment failed. Check your payment method and retry.');track('PaymentFailed')})
   set('paying');track('InitiateCheckout')
   dialog.current.close('checkout');rz.open()
  }catch(err){
   if(!dialog.current.open)dialog.current.showModal()
   set('')
   const messages={duplicate:'Registration already started for these details. Check your email or use the original browser.',closed:'Registration is closed.',invalid:'Check your name, email and WhatsApp number.',checkout:'Checkout could not load. Please retry.'}
   fail(messages[err.message]||'Unable to continue. Please retry in a moment.')
  }
 }
 const closed=config?.closed||!!(end&&Date.now()>=end)
 return <dialog ref={dialog} aria-labelledby="formTitle" onCancel={e=>busy&&e.preventDefault()} onClose={e=>{if(e.target.returnValue==='checkout')e.target.returnValue='';else onClose()}}>
 <button disabled={busy} aria-label="Close" className="close" onClick={()=>dialog.current.close('dismiss')}><X/></button>
 <h2 id="formTitle">{status==='paid'?'Seat confirmed':status==='saved'?'Request saved':'Book your seat'}</h2>
 <p>27 December 2026 · {time} · ₹299</p>
 {status==='paid'?<p role="status">Payment verified. We’ll email your confirmation and joining link. Reference {proof.current.razorpay_payment_id}</p>:
 status==='saved'?<p role="status">No payment was taken. Your seat is not yet confirmed.</p>:
 closed&&!proof.current?<p>Registration is closed.</p>:
 <form onSubmit={submit}>
 <fieldset disabled={busy||!!proof.current}>
 <label>Full name<input name="name" autoComplete="name" required maxLength="100" pattern=".*\S.*"/></label>
 <label>WhatsApp number<input name="phone" autoComplete="tel" type="tel" required maxLength="22" pattern="\+?[0-9 ]{10,20}" placeholder="Include country code outside India"/></label>
 <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254"/></label>
 <label>Agricultural product of interest (optional)<input name="product" maxLength="100"/></label>
 {config?.whatsapp&&<label className="opt"><input type="checkbox" name="whatsapp"/>Send my confirmation and joining link by WhatsApp too.</label>}
 </fieldset>
 {config?.pay?<p>Total payable <b>₹299</b></p>:config?.offline?<p role="alert">Registration is temporarily unavailable.</p>:config&&<p>Online payment isn’t open yet. This saves a request only.</p>}
 <div className="policies">{Object.entries(session.policies).map(([key,url])=>url&&<a key={key} href={url} target="_blank" rel="noopener noreferrer">{key}</a>)}</div>
 {error&&<p role="alert">{error}</p>}
 <RegistrationCTA disabled={!config||config.offline||busy}>{busy?'Please wait…':proof.current?'Check payment status':!config?'Loading…':config.pay?'Pay ₹299':'Request my seat'}</RegistrationCTA>
 </form>}
 </dialog>
}
