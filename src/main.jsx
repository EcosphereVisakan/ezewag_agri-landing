import React, {useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {CalendarDays,Clock3,Languages,VideoOff,ArrowUpRight,ArrowRight,X,Ticket,Globe2,ContactRound,Calculator} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import './style.css'
import WorkshopDate,{Digits,useWorkshopCountdown} from './WorkshopDate'


const details=[[CalendarDays,'27 December 2026'],[Clock3,'2-Hour Live Session'],[Languages,'Tamil & English'],[VideoOff,'No Recordings']]
function ClosingSection({book,seconds}){
 return <section className="closing" aria-labelledby="closing-title">
   <div className="wrap">
     <div className="closing-intro">
       <h2 id="closing-title">Start Your <em>30-Day Search</em> for International Buyers.</h2>
       <p>Learn how to identify genuine buyers, price competitively and protect your export margins.</p>
     </div>
     <div className="closing-card">
       <ul>
         <li><CalendarDays aria-hidden="true"/><time dateTime="2026-12-27">27 December 2026</time></li>
         <li><Clock3 aria-hidden="true"/>2 Hours Live</li>
         <li><Languages aria-hidden="true"/>Tamil &amp; English</li>
       </ul>
       <p className="session-note">Start time and registration deadline to be confirmed.</p>
       {seconds>0 && <><h4>Until workshop day</h4><Digits seconds={seconds}/></>}
       <button className="cta" onClick={book}>Book Your Seat &mdash; <s>&#8377;1,999</s> &#8377;299</button>
     </div>
   </div>
 </section>
}
function Registration({dialog}){
 const [status,set]=useState('')
 async function submit(event){
   event.preventDefault()
   const data=Object.fromEntries(new FormData(event.currentTarget))
   set('sending')
   try{
     const response=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
     if(!response.ok || !(await response.json()).saved) throw Error()
     set('saved')
   }catch{set('error')}
 }
 return <dialog ref={dialog} aria-labelledby="formTitle">
   <button aria-label="Close" className="close" onClick={()=>dialog.current.close()}><X/></button>
   <h2 id="formTitle">Reserve your seat</h2>
   <p>27 December 2026 · ₹299</p>
   {status==='saved'?<p role="status">Your request has been saved. Your seat is pending confirmation.</p>:
   <form onSubmit={submit}>
     <label>Full name<input name="name" autoComplete="name" required maxLength="100" pattern=".*\S.*"/></label>
     <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254"/></label>
     <p>This is a seat request. No payment will be taken here.</p>
     {status==='error'&&<p role="alert">Couldn’t save your request. Please check your details and try again.</p>}
     <button className="cta" disabled={status==='sending'}>{status==='sending'?'Saving…':'Request my seat'} <ArrowRight/></button>
   </form>}
 </dialog>
}
function TradeStats(){
 return <ul className="wrap">
   <li><strong>16+</strong> Years of Business &amp; Trade Experience</li>
   <li><strong>27+</strong> Countries with On-Ground Teams</li>
   <li><strong>52+</strong> Countries of Market &amp; Buyer Reach</li>
 </ul>
}
function FAQ(){
 return <section id="faq" className="faqs" aria-labelledby="faq-title" tabIndex={-1}>
   <div className="wrap">
     <h2 id="faq-title">Frequently Asked Questions</h2>
     <details>
       <summary>Do I need prior export experience?</summary>
       <p>No. This masterclass is suitable for beginners and existing exporters.</p>
     </details>
     <details>
       <summary>Do I need to own a farm or manufacturing unit?</summary>
       <p>No. You can start an agri-export business by sourcing products from reliable suppliers.</p>
     </details>
     <details>
       <summary>Will I learn how to find international buyers?</summary>
       <p>Yes. You will learn strategies to identify, verify and approach potential international buyers.</p>
     </details>
     <details>
       <summary>Will the session cover pricing and profit margins?</summary>
       <p>Yes. You will learn export costing, competitive pricing and margin protection strategies.</p>
     </details>
     <details>
       <summary>Which language will the masterclass be conducted in?</summary>
       <p>Tamil and English.</p>
     </details>
     <details>
       <summary>Will I receive a recording?</summary>
       <p>No. This is an exclusive live masterclass. Recordings will not be provided.</p>
     </details>
   </div>
 </section>
}
export function App(){
 const seconds=useWorkshopCountdown()
 const dialog=useRef(null)
 const book=()=>dialog.current.showModal()
 return <>
 <div className="scene" id="overview">
 <header><div className="wrap bar">
   <a href="#overview" aria-label="Ezewag home"><img src="/logo.webp" alt="Ezewag"/></a>
   <a className="faq-button" href="#faq">FAQ</a>
   <button className="reserve" onClick={book}>Reserve a Seat <ArrowUpRight size={19}/></button>
 </div></header>
 <main className="wrap hero">
   <div className="intro">
     <div className="eyebrow"><i/> Live Agri Export Workshop</div>
     <h1>Don’t Follow the<br/>Export Crowd.<br/><em>Follow the Profit.</em></h1>
     <h2>Learn How to Find 50+ Verified International <em>Agri Product Buyers</em> in 30 Days.</h2>
     <p>Discover the practical strategies to select profitable agri products, identify the right markets, protect your margins and build repeat export orders.</p>
   </div>
   <aside className="offer">
     <h2>Session Details <Ticket size={27} strokeWidth={1.6}/></h2>
     <ul>{details.map(([Icon,title])=><li key={title}><Icon size={21} strokeWidth={1.8}/>{Icon===CalendarDays?<WorkshopDate seconds={seconds} title={title} book={book}/>:title}</li>)}</ul>
     <div className="price"><s>₹1,999</s><strong>₹299</strong><span>85% OFF</span></div>
     <button className="cta" onClick={book}>Book My Seat <ArrowRight size={22}/></button>
   </aside>
 </main>
 <div className="reach"><TradeStats/></div>
 </div>
 <section className="wrap audience" aria-labelledby="audience-title">
   <h2 id="audience-title">Is This Agri-Export Workshop for You?</h2>
   <dl>
     <div><dt>Farmers &amp; FPOs</dt><dd>Sell directly to international buyers.</dd></div>
     <div><dt>Traders &amp; Wholesalers</dt><dd>Reach new markets and improve margins.</dd></div>
     <div><dt>Agri Product Manufacturers &amp; Food Processors</dt><dd>Take value-added products abroad.</dd></div>
     <div><dt>Aspiring Exporters &amp; Entrepreneurs</dt><dd>Start a profitable agri-export business.</dd></div>
     <div><dt>Existing Exporters</dt><dd>Find reliable buyers and secure profitable repeat orders.</dd></div>
   </dl>
 </section>
 <section className="opportunity" aria-labelledby="opportunity-title">
   <div className="wrap">
     <h2 id="opportunity-title">Your Agri Product May Already Have Buyers <em>Beyond India.</em></h2>
     <p>International buyers are sourcing Indian agricultural products every day — from grains and spices to fruits, vegetables and processed foods.</p>
     <dl aria-label="India’s exports in US dollars, FY 2025–26">
       <div className="agri-total"><dt>Indian Agricultural Exports</dt><dd>$52.55B</dd></div>
       <div className="agri-rice"><dt>Rice Exports</dt><dd>$11.5B</dd></div>
       <div className="agri-spices"><dt>Spice Exports</dt><dd>$4.3B</dd></div>
     </dl>
     <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2271100&amp;lang=15&amp;reg=24" target="_blank" rel="noopener noreferrer">Department of Commerce · FY 2025–26 · USD <ArrowUpRight size={15}/></a>
     <p className="market-question"><strong>The opportunity exists. Do you know which country needs your product, who buys it and what price they are willing to pay?</strong></p>
     <p>This masterclass teaches you how to identify those opportunities.</p>
   </div>
 </section>
 <section className="wrap first-step" aria-labelledby="first-step-title">
   <div>
     <h2 id="first-step-title">Having an Agri Product Is Not Enough to Win Export Orders.</h2>
     <p>International buyers look beyond your product. They evaluate your quality, pricing, compliance, supply reliability and delivery capability before placing an order.</p>
   </div>
   <dl>
     <div><dt>Right Market</dt><dd>Where your product has genuine demand.</dd></div>
     <div><dt>Right Buyer</dt><dd>Who has the potential to place repeat orders.</dd></div>
     <div><dt>Right Price</dt><dd>What makes your offer competitive and profitable.</dd></div>
     <div><dt>Export Readiness</dt><dd>What makes buyers confident in your business.</dd></div>
   </dl>
   <div className="first-step-action">
     <strong>Knowing what buyers expect is the first step towards becoming their preferred supplier.</strong>
     <button className="cta" onClick={book}>Book Your Seat — <s>₹1,999</s> ₹299</button>
   </div>
 </section>
 <section className="why" aria-labelledby="why-title">
   <div className="wrap">
     <h2 id="why-title">Before You Quote a Price or Send a Sample, Know What Matters.</h2>
     <p>In just two hours, learn how to make three critical export decisions.</p>
       <ol>
       <li>
           <span className="decision" aria-hidden="true"><Globe2/></span>
         <h3>Where Will My Product Sell?</h3>
         <p>Identify markets with genuine demand and better profit potential.</p>
       </li>
       <li>
           <span className="decision" aria-hidden="true"><ContactRound/></span>
         <h3>Is This Buyer Worth Pursuing?</h3>
         <p>Verify buyer credibility before investing your time and money.</p>
       </li>
       <li>
           <span className="decision" aria-hidden="true"><Calculator/></span>
         <h3>What Will I Actually Earn?</h3>
         <p>Calculate your real profit after sourcing, testing, packaging and shipping costs.</p>
       </li>
       </ol>
     <button className="cta" onClick={book}>Book Your Seat — <s>₹1,999</s> ₹299</button>
   </div>
 </section>
 <section className="curriculum" aria-labelledby="curriculum-title">
   <div className="wrap">
     <h2 id="curriculum-title">Strategic Blueprint for Identifying Global Demand to Securing <em>Profitable Export Orders</em></h2>
     <ol>
       <li><h3>Global Demand &amp; Market Selection</h3><p>Identify high-demand agri products and select the right international markets.</p></li>
       <li><h3>Buyer Discovery &amp; Verification</h3><p>Learn how to find, filter and approach genuine international buyers.</p></li>
       <li><h3>Export Pricing &amp; Profitability</h3><p>Calculate export costs, quote competitively and protect your profit margins.</p></li>
       <li><h3>Documentation, Compliance &amp; Lab Testing</h3><p>Understand country-specific requirements, quality standards and how to minimise shipment rejection risks.</p></li>
       <li><h3>Shipment, Payment &amp; Repeat Orders</h3><p>Understand shipment execution, secure payments and build long-term buyer relationships.</p></li>
     </ol>
     <button className="cta" onClick={book}>Book Your Seat — <s>₹1,999</s> ₹299</button>
   </div>
 </section>
 <section className="wrap speaker" aria-labelledby="speaker-title">
   <div className="speaker-bio">
     <h2 id="speaker-title">Learn from Someone Who Understands Global Trade Beyond Theory.</h2>
     <img className="founder" src="/founder.png" alt="Dr. A. S. Ramanan" loading="lazy" width="900" height="900"/>
     <div className="identity">
       <h3>Dr. A. S. Ramanan</h3>
       <p>Founder &amp; CEO — Ezewag Overseas Private Limited</p>
     </div>
     <p>Bringing real-world trade experience, international buyer insights and practical export strategies to Indian businesses.</p>
   </div>
   <TradeStats/>
   <div className="speaker-footer">
     <p><strong>Ezewag Overseas Private Limited</strong>India’s Gateway to Global Trade.</p>
     <button className="cta" onClick={book}>Book Your Seat — <s>₹1,999</s> ₹299</button>
   </div>
 </section>
 <FAQ/>
 <ClosingSection seconds={seconds} book={book}/>
 <Registration dialog={dialog}/>
 </>
}
if(typeof document!=='undefined')createRoot(document.getElementById('root')).render(<App/>)

