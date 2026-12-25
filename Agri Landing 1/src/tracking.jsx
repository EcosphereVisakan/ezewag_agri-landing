import React,{useState,useEffect} from 'react'
import {session} from './workshop'
const pixel=import.meta.env.VITE_META_PIXEL_ID
const ga=import.meta.env.VITE_GA4_ID
let enabled=false,source={}
export const attribution=()=>enabled?source:null
function load(url){
 const s=document.createElement('script')
 s.async=true;s.src=url;document.head.appendChild(s)
}
function start(){
 if(enabled)return
 enabled=true
 const query=new URLSearchParams(location.search)
 const attrs={}
 for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid']){
  if(query.get(k))attrs[k]=query.get(k).slice(0,256)
 }
 if(attrs.fbclid)attrs.fbc='fb.1.'+Date.now()+'.'+attrs.fbclid
 attrs.referrer=document.referrer?new URL(document.referrer).hostname:'direct'
 source=attrs
 try{
  if(Object.keys(attrs).length===1)source=JSON.parse(sessionStorage.campaign||'null')||attrs
  sessionStorage.campaign=JSON.stringify(source)
 }catch{}
 if(pixel){
  const f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)}
  f.queue=[];f.loaded=true;f.version='2.0';window._fbq=f
  load('https://connect.facebook.net/en_US/fbevents.js')
  f('init',pixel)
 }
 if(ga){
  window.dataLayer=window.dataLayer||[]
  window.gtag=function(){window.dataLayer.push(arguments)}
  load('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ga))
  window.gtag('js',new Date());window.gtag('config',ga,{send_page_view:false})
 }
 track('PageView');track('ViewContent')
}
const events={PageView:'page_view',ViewContent:'view_item',RegistrationCTAClick:'registration_cta_click',RegistrationFormOpen:'registration_form_open',RegistrationFormSubmission:'registration_form_submission',InitiateCheckout:'begin_checkout',Purchase:'purchase',PaymentFailed:'payment_failed',RegistrationConfirmed:'registration_confirmed'}
const seen=new Set()
export function track(name,data={},id){
 if(!enabled)return
 if(id){
  if(seen.has(id))return
  seen.add(id)
  try{if(localStorage[id])return;localStorage[id]='sent'}catch{}
 }
 const cart=['ViewContent','InitiateCheckout','Purchase'].includes(name)?{currency:'INR',value:299,items:[{item_id:'agri-dec26',item_name:'Agri Export Workshop',price:299,quantity:1}]}:{}
 try{
  window.fbq?.(['PageView','ViewContent','InitiateCheckout','Purchase'].includes(name)?'track':'trackCustom',name,{...cart,...data},id?{eventID:id}:{})
  window.gtag?.('event',events[name],{...cart,...data})
 }catch{}
}
export function Consent(){
 const [choice,set]=useState('')
 useEffect(()=>{
  try{const saved=localStorage.measurement;set(saved||'ask');if(saved==='yes')start()}catch{set('ask')}
 },[])
 function choose(v){
  try{localStorage.measurement=v;if(v==='no')sessionStorage.removeItem('campaign')}catch{}
  set(v)
  if(v==='yes')start()
  else if(enabled){enabled=false;location.reload()}
 }
 if(!pixel&&!ga)return null
 return <div className="consent">{choice==='ask'?<>Allow analytics and ad measurement, including campaign and purchase tracking? {session.policies.Privacy&&<a href={session.policies.Privacy}>Privacy</a>} <button onClick={()=>choose('yes')}>Allow</button><button onClick={()=>choose('no')}>Decline</button></>:<button onClick={()=>set('ask')}>Privacy choices</button>}</div>
}
