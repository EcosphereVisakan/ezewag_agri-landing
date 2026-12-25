import React from 'react'
import {Gift,ArrowRight} from 'lucide-react'
import RegistrationCTA from './RegistrationCTA'

const bonuses=[
 ['Top Importing Countries List with Trade Values','See which countries buy your agri products.'],
 ['Export Documentation & Compliance Blueprint','Check which documents you need before shipping.'],
 ['Export Action Roadmap','Plan how to select markets, find buyers and fulfil export orders.']
]

export default function WorkshopBonuses({book,children}){
 return <section id="bonuses" className="bonuses" aria-labelledby="bonus-title">
  <div className="wrap">
   <h2 id="bonus-title">Register Now &amp; Get<br/><em>3 Workshop Bonuses</em></h2>
   <ol>
    {bonuses.map(([name,description],index)=>
     <li key={name}>
      <Gift size={22} strokeWidth={1.6} aria-hidden="true"/>
      <div><h3>Bonus {index+1} · <strong>{name}</strong></h3><p>{description}</p></div>
     </li>
    )}
   </ol>
   <p className="bonus-total">Total value of all 3 bonuses <s>₹18,000</s></p>
   <p className="bonus-price">Workshop + Bonuses <b>₹299</b></p>
   <RegistrationCTA onClick={book}>Book Your Seat — ₹299 <ArrowRight size={20}/></RegistrationCTA>
  </div>
  {children}
 </section>
}
