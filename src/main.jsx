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
       <h2 id="closing-title">Make 2027 the Year Your Agri Products <em>Go Global.</em></h2>
       <p>Take your next step towards finding genuine international buyers, entering the right markets and building a profitable agri-export business.</p>
     </div>
     <div className="closing-card">
       <h3>Live Agri-Export Strategy Masterclass</h3>
       <div className="price"><strong>₹299</strong></div>
       <ul>{details.map(([Icon,title])=><li key={title}><Icon size={19} aria-hidden="true"/>{Icon===Clock3?'2-Hour Live Masterclass':Icon===VideoOff?'Live Session Only — No Recordings':title}</li>)}</ul>
       {seconds>0 && <><h4>Until workshop day</h4><Digits seconds={seconds}/></>}
       <button className="cta" onClick={book}>Reserve Your Seat — ₹299</button>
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
 const panel=useRef(null)
 return <>
   <button className="faq-button" aria-haspopup="dialog" onClick={()=>panel.current.showModal()}>FAQ</button>
   <dialog className="faq-panel" ref={panel} aria-labelledby="faq-title">
     <div className="faq-heading">
       <h2 id="faq-title">Frequently Asked Questions</h2>
       <button aria-label="Close FAQ" onClick={()=>panel.current.close()}><X/></button>
     </div>
     <dl>
       <dt>Do I need prior export experience?</dt>
       <dd>No. This masterclass is suitable for beginners and existing exporters.</dd>
       <dt>Do I need to own a farm or manufacturing unit?</dt>
       <dd>No. You can start an agri-export business by sourcing products from reliable suppliers.</dd>
       <dt>Will I learn how to find international buyers?</dt>
       <dd>Yes. You will learn strategies to identify, verify and approach potential international buyers.</dd>
       <dt>Will the session cover pricing and profit margins?</dt>
       <dd>Yes. You will learn export costing, competitive pricing and margin protection strategies.</dd>
       <dt>Which language will the masterclass be conducted in?</dt>
       <dd>Tamil and English.</dd>
       <dt>Will I receive a recording?</dt>
       <dd>No. This is an exclusive live masterclass. Recordings will not be provided.</dd>
     </dl>
   </dialog>
 </>
}
export function App(){
 const seconds=useWorkshopCountdown()
 const dialog=useRef(null)
 const book=()=>dialog.current.showModal()
 return <>
 <div className="scene" id="overview">
 <header><div className="wrap bar">
   <a href="#overview" aria-label="Ezewag home"><img src="/logo.webp" alt="Ezewag"/></a>
   <FAQ/>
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
     <div>
       <h2 id="opportunity-title">The World Buys Indian Agri Products. <em>Where Does Yours Fit?</em></h2>
       <p>India exported <strong>US$52.55 billion</strong> in agricultural products in FY 2025–26, up 2.8% from the previous year.</p>
       <dl>
         <div><dt>Rice exports</dt><dd>US$11.5 billion</dd></div>
         <div><dt>Spice exports</dt><dd>US$4.3 billion</dd></div>
       </dl>
       <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2271100&amp;lang=15&amp;reg=24" target="_blank" rel="noopener noreferrer">Department of Commerce · FY 2025–26 <ArrowUpRight size={15}/></a>
     </div>
     <div>
       <h3>How India Helps Exporters Meet Buyers</h3>
       <p>APEDA, part of India’s Ministry of Commerce and Industry, brings producers and exporters together with international buyers.</p>
       <p>In January 2026, its Guwahati event brought 50 farmer producer companies, over 30 exporters and 9 importers together.</p>
       <a href="https://apeda.gov.in/sites/default/files/press_release/2216372.pdf" target="_blank" rel="noopener noreferrer">Read APEDA’s event report (PDF) <ArrowUpRight size={15}/></a>
       <p><strong>If a buyer asked for a quote tomorrow, would you know what to charge?</strong></p>
     </div>
   </div>
 </section>
 <section className="wrap first-step" aria-labelledby="first-step-title">
   <h2 id="first-step-title">What If Your Next Customer Is Sitting in Another Country?</h2>
   <p>The products you see every day in your local market could be exactly what international buyers are searching for.</p>
   <p>You don’t need to own a farm, manufacture a product or have an international business network to explore exporting.</p>
   <p className="starting-point">Start with one product. One&nbsp;market. One&nbsp;genuine&nbsp;buyer.</p>
   <p>Learn how to take that first step without committing to a shipment.</p>
   <button className="cta" onClick={book}>Explore My Export Opportunity for ₹299</button>
 </section>
 <section className="why" aria-labelledby="why-title">
   <div className="wrap">
     <h2 id="why-title">Why Attend This Workshop?</h2>
     <p>Learn to answer three questions before you spend money on samples or commit to a price.</p>
     <ul>
       <li>
         <Globe2 aria-hidden="true"/>
         <h3>Where will my product sell?</h3>
         <p>Compare demand, quality requirements and shipping costs to decide which market to approach first.</p>
       </li>
       <li>
         <ContactRound aria-hidden="true"/>
         <h3>Is this buyer serious?</h3>
         <p>Learn what to verify about a buyer and which questions to ask about quantity, samples and payment terms.</p>
       </li>
       <li>
         <Calculator aria-hidden="true"/>
         <h3>What will I actually earn?</h3>
         <p>Work out what’s left from your quote after sourcing, testing, packing and freight.</p>
       </li>
     </ul>
     <button className="cta" onClick={book}>Reserve My Seat — ₹299 <ArrowRight size={20}/></button>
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
 <ClosingSection seconds={seconds} book={book}/>
 <Registration dialog={dialog}/>
 </>
}
if(typeof document!=='undefined')createRoot(document.getElementById('root')).render(<App/>)

