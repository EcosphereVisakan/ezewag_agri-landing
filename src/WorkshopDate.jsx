import React,{useEffect,useRef,useState} from 'react'
import {X,ArrowRight} from 'lucide-react'

const target=Date.parse('2026-12-27T00:00:00+05:30')

// No countdown in the prerendered HTML: it would be frozen at build time.
const remaining=()=>typeof document==='undefined'?0:Math.max(0,Math.ceil((target-Date.now())/1000))

export function useWorkshopCountdown(){
 const [seconds,setSeconds]=useState(remaining)
 useEffect(()=>{
   if(!remaining())return
   const tick=setInterval(()=>{
     const left=remaining()
     setSeconds(left)
     if(!left)clearInterval(tick)
   },1000)
   return ()=>clearInterval(tick)
 },[])
 return seconds
}

export function Digits({seconds}){
 const parts=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
 return <div className="digits" role="timer">
   {['Days','Hours','Minutes','Seconds'].map((unit,i)=><div key={unit}><strong>{String(parts[i]).padStart(2,'0')}</strong>{unit}</div>)}
 </div>
}

export default function WorkshopDate({title,book,seconds}){
 const popup=useRef(null)
 const timer=useRef(null)
 function show(){
   clearTimeout(timer.current)
   if(!remaining() || document.querySelector('dialog[open]'))return

   popup.current.showModal()
   sessionStorage.setItem('agriCountdownSeen','yes')
 }
 useEffect(()=>{
   if(!remaining())return
   if(!sessionStorage.getItem('agriCountdownSeen'))timer.current=setTimeout(show,6000)
   return ()=>clearTimeout(timer.current)
 },[])
 if(!seconds)return title
 return <>
   <button className="date" onClick={show} aria-haspopup="dialog" title="View countdown">{title}</button>
   <dialog ref={popup} className="countdown" aria-labelledby="countTitle">
     <button aria-label="Close countdown" className="close" onClick={()=>popup.current.close()}><X/></button>
     <p>Live Agri Export Workshop</p>
     <h2 id="countTitle">Until workshop day</h2>
     <Digits seconds={seconds}/>
     <p>27 December 2026 · Midnight IST</p>
     <button className="cta" onClick={()=>{popup.current.close();book()}}>Book My Seat — ₹299 <ArrowRight size={20}/></button>
   </dialog>
 </>
}
