import React,{useRef,useState,useEffect} from 'react'
import {ArrowLeft,ArrowRight,FileText,FileSpreadsheet,ChevronDown,ChevronUp} from 'lucide-react'
import {session,resources,end} from './workshop'

export function Price(){
 return <div className="price">{session.priceEvidence&&<s>₹1,999</s>}<strong>₹299</strong>{session.priceEvidence&&<span>85% OFF</span>}</div>
}
export function Timer(){
 const [left,set]=useState(null)
 useEffect(()=>{
   if(!end)return
   const tick=()=>set(Math.max(0,Math.ceil((end-Date.now())/1000)))
   tick()
   const id=setInterval(tick,1000)
   return ()=>clearInterval(id)
 },[])
 if(left===null)return null
 if(!left)return <h4>Registration closed</h4>
 return <><h4>Registration Closes In</h4><div className="digits" role="timer">{['Days','Hours','Minutes','Seconds'].map((label,i)=><div key={label}><strong>{String(Math.floor(left/[86400,3600,60,1][i])%[Infinity,24,60,60][i]).padStart(2,'0')}</strong>{label}</div>)}</div></>
}
export function TakeHome(){
 if(!resources.length)return null
 return <div className="wrap extras"><h2>Three Hours of Learning. A 30-Day Plan to Put It Into Action.</h2>
 <p>Practical resources to help you take your next steps towards international markets.</p>
 <ul>{resources.map(r=><li key={r.name}><img src={r.preview} loading="lazy" width="96" height="124" alt=""/><div>{r.name.includes('Calculator')?<FileSpreadsheet/>:<FileText/>}<h3>{r.name}</h3><p>{r.description}</p></div></li>)}</ul>
 <strong>Included with Your ₹299 Workshop Registration.</strong></div>
}
function Slides({children,title}){
 const rail=useRef(null)
 function move(d){
  const el=rail.current
  el.scrollTo({left:((Math.round(el.scrollLeft/el.clientWidth)+d+children.length)%children.length)*el.clientWidth})
 }
 return <div className="slides" aria-label={title} role="region">
 <div className="rail" ref={rail}>{children}</div>
 {children.length>1&&<><button aria-label="Previous slide" onClick={()=>move(-1)}><ArrowLeft/></button><button aria-label="Next slide" onClick={()=>move(1)}><ArrowRight/></button></>}
 </div>
}
export function Gallery(){
 const photos=session.photos.filter(p=>p.approved&&p.src&&p.caption)
 return photos.length?<Slides title="Trade activities">{photos.map(p=><figure key={p.src}><img src={p.src} alt="" loading="lazy"/><figcaption>{p.caption}</figcaption></figure>)}</Slides>:null
}
export function Stories(){
 const stories=session.cases.filter(s=>s.approved&&['consulting','workshop'].includes(s.type)&&['name','product','country','challenge','support','outcome'].every(k=>s[k])).slice(0,3)
 return stories.length?<div className="wrap extras"><h2>Real Businesses. Real Export Experiences.</h2>
 <Slides title="Verified experiences">{stories.map(s=><article key={s.name}>
 <strong>{s.type==='consulting'?'Consulting client':'Workshop participant'}</strong>
 <h3>{s.name} · {s.product} · {s.country}</h3>
 <p><b>Challenge</b> — {s.challenge}</p><p><b>Ezewag support</b> — {s.support}</p><p><b>Outcome</b> — {s.outcome}</p>
 {s.video&&s.captions&&<video controls preload="none" src={s.video}><track default kind="captions" src={s.captions}/></video>}
 </article>)}</Slides></div>:null
}
const shownQuestions=2
export function FAQ(){
 const [more,setMore]=useState(false)
 const questions=[
 ['Is this a training program or a sales pitch?','This is a dedicated three-hour practical agri-export training program. No upselling, no hidden charges and no pressure to purchase additional courses or services. Your ₹299 covers the entire live training session.'],
 ['Do I need prior export experience?','No. Beginners and existing exporters can both follow the session.'],
 ['Do I need to own a farm or manufacturing unit?','No. You can source products from reliable suppliers.'],
 ['Can I start exporting without my own product?','Yes. Start by comparing demand across markets, then check whether suppliers can meet buyer specifications.'],
 [session.targetEvidence?'Will I learn how to identify 50+ international buyers?':'Will I learn how to find international buyers?','Yes. You’ll learn to identify importers, check their credibility and plan your first approach.'],
 ['Will Ezewag provide buyers or teach me how to find them?','You’ll learn the research process. The workshop does not include a buyer list or guarantee orders.'],
 ['What does the 30-day buyer discovery plan cover?','Choose a market, shortlist importers and check their fit. Schedule outreach and follow-ups over 30 days.'],
 ['Will I learn how to calculate export profit margins?','Yes. You’ll learn to account for sourcing, testing, packing and freight before quoting a price.'],
 ['Can I ask about my specific agricultural product?','Keep your product in mind as you work through market and pricing decisions. Individual product reviews are not guaranteed.'],
 ['What resources will I receive after the workshop?',resources.length?'Your confirmation email includes '+resources.map(r=>r.name).join(', ')+'.':'Your registration includes the Top Importing Countries List with Trade Values, the Export Documentation & Compliance Blueprint and the Export Action Roadmap.'],
 ['How will I receive the joining link?','After payment is verified, we’ll email your joining link. A registration request alone does not confirm a seat.'],
 ['Which languages will the workshop use?','The live workshop is in Tamil and English.'],
 ['Will I receive a recording?','No. Please attend the live session.']]
 return <section id="faq" className="faqs" aria-labelledby="faq-title" tabIndex={-1}><div className="wrap">
 <h2 id="faq-title">Frequently Asked Questions</h2>
 {questions.slice(0,shownQuestions).map(([q,a])=><details name="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
 {/* The rest stay in the HTML, so search engines and AI tools can still read them. */}
 <div id="faq-more" hidden={!more}>
  {questions.slice(shownQuestions).map(([q,a])=><details name="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
 </div>
 <button type="button" className="faq-toggle" aria-expanded={more} aria-controls="faq-more" onClick={()=>setMore(m=>!m)}>
  {more?'Show fewer questions':`Show ${questions.length-shownQuestions} more questions`}{more?<ChevronUp size={18} aria-hidden="true"/>:<ChevronDown size={18} aria-hidden="true"/>}
 </button>
 </div></section>
}
