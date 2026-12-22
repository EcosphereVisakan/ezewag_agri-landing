// Public settings only. Rebuild after changing.
export const session={
 start:'',deadline:'',platform:'',
 policies:{Privacy:'',Terms:'','Refund policy':''},
 targetEvidence:'',priceEvidence:'',
 // Link to the basis for the ₹25,000 roadmap value. Banner 03 shows the figure only when set.
 roadmapValueEvidence:'',
 photos:[],cases:[],downloads:[]
}
export const end=Date.parse(session.deadline)
export const time=session.start?new Date(session.start).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST':'Time to be confirmed'
export const resources=[
 ['30-Day Buyer Discovery Plan','Identify and approach potential international buyers.'],
 ['Buyer Verification Checklist','Check credibility before investing time or money.'],
 ['Export Pricing & Profit Calculator','Estimate costs, selling prices and margins.'],
 ['Agri-Export Documentation Checklist','Check documents and compliance requirements.'],
 ['International Buyer Approach Templates','Write introductory emails and follow-ups.']
].flatMap(([name,description],i)=>session.downloads[i]?.approved && session.downloads[i].preview?[{name,description,preview:session.downloads[i].preview,key:'RESOURCE_'+(i+1)}]:[])
