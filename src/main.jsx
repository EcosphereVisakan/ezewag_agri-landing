import RegistrationCTA from './RegistrationCTA'
import React, {useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {CalendarDays,Clock3,Languages,VideoOff,ArrowUpRight,ArrowRight,Sprout,Globe2,ContactRound,Calculator,Users} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import './style.css'
import {session,time,resources,end} from './workshop'
import {Price,Timer,TakeHome,Gallery,Stories,FAQ} from './Sections'
import {Registration,Sticky} from './Registration'
import {Consent,track} from './tracking'
import {MarketBenefit,DocsBenefit,RoadmapBenefit} from './Benefits'

const details=[[CalendarDays,'27 December 2026'],[Clock3,time+' · 2 Hours Live'],[Languages,'Tamil & English'],[VideoOff,'No Recordings']]
if(session.platform)details.splice(2,0,[Globe2,session.platform])
function Details(){
 return <ul>{details.map(([Icon,title])=><li key={title}><Icon size={21} aria-hidden="true"/>{title}</li>)}</ul>
}
function ClosingSection({book}){
 return <section className="closing" aria-labelledby="closing-title">
 <div className="wrap">
 <div className="closing-intro">
 <h2 id="closing-title">Start Your <em>30-Day Search</em> for International Buyers.</h2>
 <p>Learn how to identify genuine buyers, price competitively and protect your export margins.</p>
 {!!resources.length&&<p>Included · {resources.map(r=>r.name).join(' · ')}</p>}
 </div>
 <div className="closing-card"><Details/><Price/><Timer/>
 <RegistrationCTA onClick={book}>Book My Seat — ₹299 <ArrowRight/></RegistrationCTA>
 </div></div></section>
}
function CustomerTrust({className=''}){
 return <p className={'customer-trust '+className}><Users aria-hidden="true" size={20}/><span>Trusted by <b>500+ Customers</b> and Counting</span></p>
}
function TradeStats(){
 return <ul className="wrap">
   <li><strong>16+</strong> Years of Business &amp; Trade Experience</li>
   <li><strong>27+</strong> Countries with On-Ground Teams</li>
   <li><strong>52+</strong> Countries of Market &amp; Buyer Reach</li>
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
 <div className="scene" id="overview">
 <header><div className="wrap bar">
   <a className="workshop-name" href="#overview"><Sprout aria-hidden="true" size={25}/>Agri Export Workshop</a>
   <nav aria-label="Workshop">
     <a href="#audience">Who can attend</a>
     <a href="#curriculum">Curriculum</a>
     <a href="#trainer">Trainer</a>
     <a className="faq-button" href="#faq">FAQ</a>
   </nav>
   <RegistrationCTA className="reserve" onClick={book}>Reserve a Seat <ArrowUpRight size={19}/></RegistrationCTA>
 </div></header>
 <main className="wrap hero">
   <div className="intro">
     <div className="eyebrow"><i/> Live Workshop <span/> 27 December 2026</div>
     <h1>Don’t Follow the<br/>Export Crowd.<br/><em>Follow the Profit.</em></h1>
     <h2>{session.targetEvidence?<>Learn How to Find 50+ Verified International <em>Agri Product Buyers</em> in 30 Days.</>:<>Learn How to Find and Verify International <em>Agri Product Buyers</em> with a 30-Day Plan.</>}</h2>
     <p>Discover the practical strategies to select profitable agri products, identify the right markets, protect your margins and build repeat export orders.</p>
     <a className="byline" href="#trainer">
       <img src="/founder-120.webp" alt="" width="72" height="72"/>
       <span>
         <strong>Dr. A. S. Ramanan</strong>
         <span>International Trade Strategist &amp; Export Mentor</span>
         <span>16+ Years of Business &amp; Trade Experience</span>
         <span>Founder &amp; CEO — Ezewag Overseas Private Limited</span>
       </span>
     </a>
   </div>
   <aside className="offer">
     <h2>Session Details</h2>
     <Details/>
     <Price/>
     <RegistrationCTA onClick={book}>Book My Seat — ₹299 <ArrowRight size={21}/></RegistrationCTA>
   </aside>
 </main>
 <div className="reach">
   <TradeStats/>
   <CustomerTrust className="wrap"/>
 </div>
 </div>
 <section id="audience" className="wrap audience" aria-labelledby="audience-title">
   <h2 id="audience-title">Is This Agri-Export Workshop for You?</h2>
   <dl>
     <div><dt>Farmers &amp; FPOs</dt><dd>Reach international buyers directly and negotiate better prices for your harvest.</dd></div>
     <div><dt>Traders &amp; Wholesalers</dt><dd>Reach new markets and improve margins.</dd></div>
     <div><dt>Agri Product Manufacturers &amp; Food Processors</dt><dd>Expand into global markets and turn your value-added products into repeat export orders.</dd></div>
     <div><dt>Aspiring Exporters &amp; Entrepreneurs</dt><dd>Learn to source locally and sell globally without owning a farm or factory.</dd></div>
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
 <MarketBenefit book={book}/>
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
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299</RegistrationCTA>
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
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299</RegistrationCTA>
   </div>
 </section>
 <section id="curriculum" className="curriculum" aria-labelledby="curriculum-title">
   <div className="wrap">
     <h2 id="curriculum-title">From Finding the Right Market to Closing <em>Profitable Export Deals.</em></h2>
     <ol>
       <li><h3>Global Demand &amp; Market Selection</h3><p>Identify high-demand agri products and select the right international markets.</p></li>
       <li><h3>Buyer Discovery &amp; Verification</h3><p>Build a 30-day plan to shortlist importers, verify their credentials and schedule outreach and follow-ups.</p></li>
       <li><h3>Export Pricing &amp; Profitability</h3><p>Calculate export costs, quote competitively and protect your profit margins.</p></li>
       <li><h3>Documentation, Compliance &amp; Lab Testing</h3><p>Understand country-specific requirements, quality standards and how to minimise shipment rejection risks.</p></li>
       <li><h3>Shipment, Payment &amp; Repeat Orders</h3><p>Understand shipment execution, secure payments and build long-term buyer relationships.</p></li>
     </ol>
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299</RegistrationCTA>
   </div>
 </section>
 <DocsBenefit book={book}/>
 <TakeHome/>
 <section id="trainer" className="wrap speaker" aria-labelledby="speaker-title">
   <div className="speaker-bio">
     <h2 id="speaker-title">Learn From Experience, Not Just Export Theory.</h2>
     <img className="founder" src="/founder-540.webp" srcSet="/founder-540.webp 540w, /founder-900.webp 900w" sizes="(max-width:600px) 88vw, 420px" alt="Dr. A. S. Ramanan" loading="lazy" width="900" height="900"/>
     <div className="identity">
       <h3>Dr. A. S. Ramanan</h3>
       <p>Founder &amp; CEO — Ezewag Overseas Private Limited</p>
     </div>
     <p>Bringing real-world trade experience, international buyer insights and practical export execution strategies to Indian businesses.</p>
   </div>
   <TradeStats/>
   <CustomerTrust className="speaker-trust"/>
   <Gallery/>
   <div className="speaker-footer">
     <p><strong>Ezewag Overseas Private Limited</strong>India’s Gateway to Global Trade.</p>
     <RegistrationCTA onClick={book}>Book Your Seat — ₹299</RegistrationCTA>
   </div>
 </section>
 <Stories/>
 <RoadmapBenefit book={book}/>
 <FAQ/>
 <ClosingSection book={book}/>
 <Sticky book={book} open={open}/>
 <Registration dialog={dialog} open={open} onClose={()=>setOpen(false)}/>
 </>
}
if(typeof document!=='undefined')createRoot(document.getElementById('root')).render(<App/>)

