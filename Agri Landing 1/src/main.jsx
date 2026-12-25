import RegistrationCTA from './RegistrationCTA'
import React, {useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {CalendarDays,Clock3,Languages,VideoOff,ArrowUpRight,ArrowRight,Sprout,Globe2,Calculator,ShieldCheck,Check,X,CircleCheck,CircleX,Ship,MapPin,UserCheck,BadgeIndianRupee,ClipboardCheck,Video,FileCheck2,SearchCheck,Handshake} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import './style.css'
import {session,time,resources,end} from './workshop'
import {Price,Timer,TakeHome,Gallery,Stories,FAQ} from './Sections'
import {Registration,Sticky} from './Registration'
import {Consent,track} from './tracking'
import WorkshopBonuses from './Benefits'

const details=[
 [CalendarDays,'Date','27 December 2026'],
 [Clock3,'Duration','3 Hours Live'],
 [Languages,'Languages','Tamil & English'],
 [VideoOff,'Access','No Recordings']
]
if(session.start)details.splice(1,0,[Clock3,'Time',time])
if(session.platform)details.push([Video,'Platform',session.platform])
function Details(){
 return <ul aria-label="Session details">{details.map(([Icon,label,title])=>
   <li key={label}><Icon size={22} aria-hidden="true"/><span><small>{label}</small>{title}</span></li>
 )}</ul>
}
function ClosingSection({book}){
 return <section id="registration" className="closing" aria-labelledby="closing-title">
 <div className="wrap">
 <div className="closing-intro">
 <h2 id="closing-title">Start Your <em>30-Day Search</em> for <em>International Buyers.</em></h2>
 <p>Learn how to identify genuine buyers, price competitively and protect your export margins.</p>
 {!!resources.length&&<p>Included · {resources.map(r=>r.name).join(' · ')}</p>}
 <Guarantee/>
 </div>
 <div className="closing-card"><Details/>{!session.start&&<div className="time-note">{time}</div>}<Price/><Timer/>
 <RegistrationCTA onClick={book}>Book My Seat — ₹299 <ArrowRight/></RegistrationCTA>
 </div></div></section>
}
function ExportChallenges(){
 return <section id="export-questions" className="export-questions" aria-labelledby="questions-title">
   <div className="wrap">
     <h2 id="questions-title">What’s Standing Between You and <em>Profitable Agri Exports?</em></h2>
     <div className="challenge-grid">
       <div className="market-snapshot">
         <h3>Market Opportunity</h3>
         <p>India exported <strong>$52.55 billion</strong> in agricultural products in 2025–26, including $11.5 billion in rice and $4.3 billion in spices.</p>
         <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2271100&amp;lang=15&amp;reg=24" target="_blank" rel="noopener noreferrer">Department of Commerce · FY 2025–26 · USD <ArrowUpRight size={15} aria-hidden="true"/></a>
       </div>
       <ul>
         <li id="export-reality"><ClipboardCheck aria-hidden="true"/><div><h3>Export Reality</h3>
           <p>A good product alone won’t win orders. Buyers need consistent quality, reliable supply and on-time delivery.</p></div></li>
         <li><UserCheck aria-hidden="true"/><div><h3>Common Challenges</h3>
           <p>How do you <em>verify a buyer</em>, meet the destination’s compliance rules and quote a competitive price that still <em>leaves a profit</em>?</p></div></li>
         <li><BadgeIndianRupee aria-hidden="true"/><div><h3><em>Financial Risks</em></h3>
           <p>Before sending samples, confirm the buyer’s requirements and <em>payment terms</em>. Before quoting, include testing, packaging and freight costs.</p></div></li>
       </ul>
     </div>
   </div>
 </section>
}

function Guarantee(){
 return <div className="guarantee">
   <h3><ShieldCheck size={28} aria-hidden="true"/>100% Money-Back Guarantee</h3>
   <p>If you’re not satisfied with our 3-hour live masterclass, we’ll refund your entire ₹299. You can keep all the bonuses.</p>
   <p>Simply send your payment receipt to the WhatsApp group admin or {session.refundEmail?<a href={'mailto:'+session.refundEmail}>email it to us</a>:'email it to us'}.</p>
   <strong>No questions asked.</strong>
 </div>
}
function TradeStats(){
 return <ul className="wrap trade-stats">
   <li><strong>16+</strong> Years of Business &amp; Trade Experience</li>
   <li><strong>27+</strong> Countries with On-Ground Teams</li>
   <li><strong>52+</strong> Countries of Market &amp; Buyer Reach</li>
   <li><strong>500+</strong> B2B Global Clients Served through Indian MSMEs and Traders</li>
 </ul>
}
export function App(){
 const dialog=useRef(null)
 const [open,setOpen]=useState(false)
 const book=e=>{
   if(end&&Date.now()>=end){document.querySelector('.closing').scrollIntoView();return}
   track('RegistrationCTAClick',{placement:e.currentTarget.closest('section,aside,header,footer')?.className||'header'})
   setOpen(true)
   dialog.current.showModal()
   track('RegistrationFormOpen')
 }
 return <>
 <Consent/>

 <header><div className="wrap bar">
   <a className="workshop-name" href="#overview"><Sprout aria-hidden="true" size={25}/>Agri Export Workshop</a>
   <nav aria-label="Workshop">
     <a href="#audience">Who can attend</a>
     <a href="#curriculum">Curriculum</a>
     <a href="#trainer">Trainer</a>
     <a className="faq-button" href="#faq">FAQ</a>
   </nav>
   <RegistrationCTA className="reserve" onClick={book}>Reserve a Seat <ArrowRight size={19}/></RegistrationCTA>
 </div></header>
 <main>
 <section id="overview" className="scene" aria-labelledby="hero-title">
 <div className="wrap hero">
   <div className="intro">
     <div className="eyebrow"><i/> Live Workshop <span/> 27 December 2026</div>
     <h1 id="hero-title">Don’t Follow the Export Crowd.<br/><em>Follow the Profit.</em></h1>
     <h2>{session.targetEvidence?<>Learn How to Find 50+ Verified International <em>Agri Product</em> Buyers in 30 Days.</>:<>Learn How to <em>Find and Verify</em> International <em>Agri Product</em> Buyers with a <em>30-Day Plan</em>.</>}</h2>
     <p>Discover the practical strategies to select profitable agri products, identify the right markets, protect your margins and build repeat export orders.</p>
   </div>
   <a className="byline" href="#trainer">
       <img src="/ramanan-navy-540.webp" srcSet="/ramanan-navy-200.webp 200w, /ramanan-navy-540.webp 540w, /ramanan-navy-900.webp 900w" sizes="(max-width:849px) 18vw, 470px" alt="" width="540" height="686"/>
       <span>
         <span className="mentor-label">Meet your mentor <ArrowUpRight size={16}/></span>
         <strong>Dr. A. S. Ramanan</strong>
         <span>International Trade Strategist &amp; Export Mentor</span>
         <span>16+ Years of Business &amp; Trade Experience</span>
       </span>
   </a>
   <aside className="offer" aria-label="Workshop booking">
     <Details/>
     {!session.start&&<div className="time-note">{time}</div>}
     {session.priceEvidence&&<Price/>}
     <RegistrationCTA onClick={book}>Book My Seat — ₹299 <ArrowRight size={21}/></RegistrationCTA>
   </aside>
 </div>
 <div className="reach">
   <TradeStats/>
 </div>
 </section>
 <section id="takeaways" className="takeaways" aria-labelledby="takeaways-title">
   <div className="wrap">
     <h2 id="takeaways-title">What You'll Take Away &amp; <em>Your First 3 Actions</em></h2>
     <div className="outcome-grid">
     <ul>
       {[
         <>A practical way to assess the <em>export potential of agri products</em>.</>,
         <>A method to identify <em>profitable export markets</em>.</>,
         <>A framework for <em>finding and verifying buyers</em>.</>,
         <>A practical <em>export pricing</em> approach.</>,
         <>A clearer understanding of <em>compliance requirements</em>.</>,
         <>A strategy for reducing <em>shipment and payment risks</em>.</>,
         <>A step-by-step <em>export action roadmap</em>.</>
       ].map((item,index)=><li key={index}><CircleCheck size={19} aria-hidden="true"/><span>{item}</span></li>)}
     </ul>
     <ol id="first-actions">
       <li>
         <span className="decision" aria-hidden="true"><Sprout/></span>
         <h3>Shortlist Your Export Product</h3>
         <p>Identify a product based on demand, supply and profitability.</p>
       </li>
       <li>
         <span className="decision" aria-hidden="true"><MapPin/></span>
         <h3>Identify Your Target Market</h3>
         <p>Compare countries based on trade value, competition and margins.</p>
       </li>
       <li>
         <span className="decision" aria-hidden="true"><Handshake/></span>
         <h3>Approach Your First International Buyer</h3>
         <p>Prepare your commercial offer and initiate buyer conversations.</p>
       </li>
     </ol>
     </div>
   </div>
 </section>
 <section id="audience" className="wrap audience" aria-labelledby="audience-title">
   <h2 id="audience-title">Is This Masterclass <em>Right for You?</em></h2>
   <div className="fit-grid">
     <div className="fit-list">
       <h3><CircleCheck aria-hidden="true"/>This Masterclass Is for You If…</h3>
       <ul>
         <li><Check size={17} aria-hidden="true"/><span>You have an agri product but don’t know where to export it.</span></li>
         <li><Check size={17} aria-hidden="true"/><span>You want to find <em>genuine international buyers</em>.</span></li>
         <li><Check size={17} aria-hidden="true"/><span>You want to start exporting without owning a farm or factory.</span></li>
         <li><Check size={17} aria-hidden="true"/><span>You want to secure <em>better prices</em> and <em>higher profit margins</em>.</span></li>
         <li><Check size={17} aria-hidden="true"/><span>You want <em>consistent orders</em> and <em>timely payments</em>.</span></li>
         <li><Check size={17} aria-hidden="true"/><span>You’re already exporting but struggling to <em>scale profitably</em>.</span></li>
       </ul>
     </div>
     <div className="fit-list fit-exclusions">
       <h3><CircleX aria-hidden="true"/>This Masterclass Is NOT for You If…</h3>
       <ul>
         <li><X size={17} aria-hidden="true"/><span>You only want ready-made buyer contacts.</span></li>
         <li><X size={17} aria-hidden="true"/><span>You expect overnight profits or risk-free exports.</span></li>
         <li><X size={17} aria-hidden="true"/><span>You’re looking for shortcuts to international success.</span></li>
       </ul>
     </div>
     <RegistrationCTA onClick={book}>Reserve My Seat — ₹299 <ArrowRight size={20}/></RegistrationCTA>
   </div>
 </section>
 <ExportChallenges/>
 <section id="curriculum" className="curriculum" aria-labelledby="curriculum-title">
   <div className="wrap">
     <p className="curriculum-subtitle">What You'll Learn for Just <em>₹299</em></p>
     <h2 id="curriculum-title"><em>7 Steps</em> to Export Agri Products <em>Profitably in 2027</em></h2>
     <ol>
       <li><Sprout aria-hidden="true"/><h3>Agri Product Export Potential</h3><p>Evaluate global demand, competition and profitability for the agri products you grow, source or sell.</p></li>
       <li><Globe2 aria-hidden="true"/><h3>Profitable Market Selection</h3><p>Identify countries offering better prices, stronger demand and lower competition.</p></li>
       <li><ClipboardCheck aria-hidden="true"/><h3>Sourcing &amp; Export Readiness</h3><p>Build a reliable supply chain and ensure consistent quality, quantity and availability.</p></li>
       <li><FileCheck2 aria-hidden="true"/><h3>Quality &amp; Compliance</h3><p>Understand country-specific certifications, testing, packaging and shipment rejection risks.</p></li>
       <li><Calculator aria-hidden="true"/><h3>Export Pricing &amp; Profitability</h3><p>Calculate your total export costs and actual profit before quoting a buyer.</p></li>
       <li><SearchCheck aria-hidden="true"/><h3>International Buyer Development</h3><p>Find, verify and approach genuine international buyers and build repeat business.</p></li>
       <li><Ship aria-hidden="true"/><h3>Shipment &amp; Payment Security</h3><p>Understand export documentation, customs, logistics and payment terms to minimise financial risks.</p></li>
     </ol>
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299 <ArrowRight size={20}/></RegistrationCTA>
   </div>
 </section>
 <WorkshopBonuses book={book}><TakeHome/></WorkshopBonuses>
 <section id="trainer" className="wrap speaker" aria-labelledby="speaker-title">
   <div className="speaker-bio">
     <h2 id="speaker-title">Learn From Experience, Not Just Export Theory.</h2>
     <img className="founder" src="/ramanan-navy-540.webp" srcSet="/ramanan-navy-540.webp 540w, /ramanan-navy-900.webp 900w" sizes="(max-width:600px) 88vw, 420px" alt="Dr. A. S. Ramanan" loading="lazy" width="900" height="1143"/>
     <div className="identity">
       <h3>Dr. A. S. Ramanan</h3>
       <p>Founder &amp; CEO — Ezewag Overseas Private Limited</p>
     </div>
     <p>Bringing real-world trade experience, international buyer insights and practical export execution strategies to Indian businesses.</p>
   </div>
   <TradeStats/>
   <Gallery/>
   <div className="speaker-footer">
     <p><strong>Ezewag Overseas Private Limited</strong>India’s Gateway to Global Trade.</p>
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299 <ArrowRight size={20}/></RegistrationCTA>
   </div>
   <Stories/>
 </section>
 <FAQ/>
 <ClosingSection book={book}/>
 </main>
 <Sticky book={book} open={open}/>
 <Registration dialog={dialog} open={open} onClose={()=>setOpen(false)}/>
 </>
}
if(typeof document!=='undefined')createRoot(document.getElementById('root')).render(<App/>)

