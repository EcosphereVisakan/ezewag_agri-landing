import RegistrationCTA from './RegistrationCTA'
import React from 'react'
import {CircleCheck,ArrowRight} from 'lucide-react'
import {session} from './workshop'

// Promotional banners for resources included in the ₹299 registration.
// Mockups are drawn with CSS and SVG and deliberately contain no figures or official marks.
function Banner({id,kind,title,text,note,art,children}){
 return <aside className={'benefit benefit-'+kind} aria-labelledby={id}>
  <div className="wrap">
   <div className="benefit-copy">
    <p className="benefit-label"><i/>Exclusive Workshop Benefit</p>
    <h2 id={id}>{title}</h2>
    <p className="benefit-text">{text}</p>
    <p className="benefit-note"><CircleCheck aria-hidden="true"/>{note}</p>
    {children}
   </div>
   <div className="benefit-art" aria-hidden="true">{art}</div>
  </div>
 </aside>
}

const BookButton=({book})=><RegistrationCTA onClick={book}>Book Your Seat — ₹299 <ArrowRight size={20}/></RegistrationCTA>

const lines=n=>Array.from({length:n},(_,i)=><span key={i}/>)

export function MarketBenefit({book}){
 return <Banner id="benefit-market" kind="market"
  title="Discover Which Countries Are Buying Your Agri Products."
  text="Get the Top Importing Countries List with Trade Values."
  note="Included with Your ₹299 Workshop Registration."
  art={<div className="book">
   <div className="cover">
    <small>Market Intelligence</small>
    <strong>Top Importing Countries</strong>
    <svg viewBox="0 0 100 70">
     <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".55">
      <circle cx="24" cy="30" r="19"/>
      <ellipse cx="24" cy="30" rx="8" ry="19"/>
      <path d="M5 30h38M8 20h32M8 40h32M24 11v38"/>
     </g>
     <g fill="#ff6a1f">
      <path d="M17 19c4-3 9-2 10 2s-4 4-3 8-5 4-7 1-4-8 0-11zM29 32c3 0 5 3 4 6s-4 6-6 4 0-10 2-10z"/>
     </g>
     {[0,1,2,3,4].map(i=><g key={i} transform={`translate(52 ${13+i*9})`}>
      <circle r="2" cx="2" cy="2" fill="currentColor" opacity=".6"/>
      <rect x="7" y=".6" height="2.8" rx="1.4" width={38-i*6} fill={i?'currentColor':'#ff6a1f'} opacity={i?.75:1}/>
     </g>)}
     <path d="M6 62h88" stroke="currentColor" strokeWidth=".6" opacity=".4"/>
    </svg>
    <div className="cover-rows">{lines(3)}</div>
   </div>
  </div>}>
  <BookButton book={book}/>
 </Banner>
}

export function DocsBenefit({book}){
 return <Banner id="benefit-docs" kind="docs"
  title="Know What Documents You Need Before You Ship."
  text="Get the Export Documentation & Compliance Blueprint."
  note="Included with Your ₹299 Workshop Registration."
  art={<div className="docs">
   <div className="sheet sheet-back"><b/>{lines(6)}</div>
   <div className="sheet sheet-mid"><b/>{lines(6)}</div>
   <div className="book">
    <div className="cover">
     <small>Blueprint</small>
     <strong>Export Documentation &amp; Compliance</strong>
     <ul>{[1,2,3,4].map(i=><li key={i}><svg viewBox="0 0 12 12"><rect x=".75" y=".75" width="10.5" height="10.5" rx="2.5"/><path d="M3.4 6.2l1.8 1.8 3.6-4"/></svg><span/></li>)}</ul>
    </div>
   </div>
  </div>}>
  <BookButton book={book}/>
 </Banner>
}

export function RoadmapBenefit({book}){
 const valued=!!session.roadmapValueEvidence
 return <Banner id="benefit-roadmap" kind="roadmap"
  title={valued?<>Get an Export Action Roadmap <span className="benefit-worth">Worth <em>₹25,000</em></span></>:'Get Your Export Action Roadmap.'}
  text="Plan your next steps, from identifying profitable markets to securing international buyers and executing export orders."
  note="Included with Your ₹299 Workshop Registration at No Additional Cost."
  art={<div className="book">
   <div className="cover">
    <small>Strategy Guide</small>
    <strong>Export Action Roadmap</strong>
    <svg viewBox="0 0 100 82">
     <path d="M8 74C30 74 20 52 42 52S56 30 74 30 82 10 92 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" opacity=".7"/>
     {[[8,74],[30,62],[50,46],[72,30],[92,10]].map(([x,y],i)=><g key={i}>
      <circle cx={x} cy={y} r="5.2" fill={i===4?'#ff6a1f':'#013230'}/>
      <text x={x} y={y+2.3} textAnchor="middle" fontSize="6.4" fontWeight="800" fill={i===4?'#013230':'#f3ebdd'}>{i+1}</text>
     </g>)}
     <path d="M8 18h30M8 25h22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity=".25"/>
    </svg>
   </div>
  </div>}>
  <BookButton book={book}/>
 </Banner>
}
