import React from 'react'
import {Check} from 'lucide-react'

export default function RegistrationCTA({children,className='cta',...props}){
 return <div className="registration-action">
   <button className={className} {...props}>{children}</button>
   <div className="training-trust">
     {['No Upselling','No Hidden Charges','100% Practical Training'].map((label,index)=>
       <span key={label}>{index>0&&<span aria-hidden="true"> · </span>}<Check size={13} strokeWidth={2.6} aria-hidden="true"/> {label}</span>
     )}
   </div>
 </div>
}
