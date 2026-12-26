"use client"
import {useState,useEffect} from 'react'
const steps=['Agree on goals and budget','Approve screen designs','Test the working build','Confirm launch and handover']
export function Tracker(){
 const [done,set]=useState<string[]>([])
 useEffect(()=>{try{set(JSON.parse(localStorage.getItem('weblytic-progress')||'[]'))}catch{}},[])
 return <div className="quoteBlock"><h3>Project checklist · {done.length}/4</h3><p>Personal demo stored on this device. Your development team does not see these updates.</p>{steps.map(x=><label key={x}><input type="checkbox" checked={done.includes(x)} onChange={()=>{const v=done.includes(x)?done.filter(y=>y!==x):[...done,x];set(v);localStorage.setItem('weblytic-progress',JSON.stringify(v))}}/> {x}</label>)}</div>
}
export function Health(){
 const [report,set]=useState<string[]>([])
 return <div className="quoteBlock"><h3>Check a saved HTML page</h3><p>Choose an HTML file to inspect it on this device. No upload or network scan.</p><input aria-label="Select HTML" type="file" accept=".html,.htm" onChange={async e=>{
 const f=e.target.files?.[0];if(!f)return
 if(f.size>3000000)return set(['Select a file under 3 MB.'])
 const doc=document.createElement('template');doc.innerHTML=await f.text()
 set(['title','meta[name=description]','meta[name=viewport]','h1','link[rel=canonical]'].map(s=>s+' — '+(doc.content.querySelector(s)?'found':'missing')).concat('Images without alt attributes: '+doc.content.querySelectorAll('img:not([alt])').length))
 }}/>{report.map(r=><p key={r}>{r}</p>)}<a className="linkV" href="/audit">Open the signed-in SEO scanner →</a></div>
}
