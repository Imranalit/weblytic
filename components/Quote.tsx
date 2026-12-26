"use client"
import {useState,useEffect} from 'react'
import {plans} from '@/lib/catalog'
import {Download,ArrowRight} from 'lucide-react'
export default function Quote({guided=false}:{guided?:boolean}){
 const [index,set]=useState(0),[host,H]=useState(false),[pkr,P]=useState(false),[rate,R]=useState('280'),[team,T]=useState('1–5'),[mode,M]=useState('Unsure'),[date,D]=useState('')
 useEffect(()=>{const v=Number(new URLSearchParams(location.search).get('plan'));if(Number.isInteger(v)&&plans[v])set(v)},[])
 const [title,price,time,,pkg]=plans[index], annual=index===4||host?50:0, setup=index===4?0:price
 const money=(n:number)=>pkr&&Number(rate)>0?'PKR '+Math.round(n*Number(rate)).toLocaleString('en-US'):'$'+n
 const summary='Weblytic preliminary estimate — '+title+'\n'+(index===5?'Custom scope requires review':'First year from '+money(setup+annual)+' · setup '+money(setup)+' + yearly hosting '+money(annual))+'\nDelivery: '+time+(guided?'\nTeam: '+team+' · Deployment: '+mode+' · Preferred call (Pakistan time): '+(date||'Flexible'):'')+(pkr?'\nIllustrative PKR per USD: '+rate:'')+'\nSubject to scope, revisions, licensing, renewals and third-party fees. This is not a binding quotation.'
 const body=encodeURIComponent(summary)
 return <div className="quoteBlock"><pre className="printOnly">{summary}</pre>
 <div className="between"><h3>{guided?'Plan with Konain':'Estimate your project'}</h3><div className="switch">{['USD','PKR'].map((c,i)=><button key={c} aria-pressed={pkr===!!i} onClick={()=>P(!!i)}>{c}</button>)}</div></div>
 {pkr&&<label>Illustrative PKR per USD · edit to update<input type="number" min="1" value={rate} onChange={e=>R(e.target.value)}/></label>}
 <div className="compare">{plans.map(([name,n,t,slug],i)=><div key={name}><button aria-pressed={index===i} onClick={()=>{set(i);H(false)}}>{name}<b>{n?money(n)+(i===4?'/yr':'+'):'By scope'}</b><small>{t}</small></button><a href={i===1||i===5?'/'+slug:'/pricing/'+slug}>View scope ↗</a></div>)}</div>
 {guided&&<div className="cards"><label>How many users?<select value={team} onChange={e=>T(e.target.value)}>{['1–5','6–20','21–50','51+'].map(x=><option key={x}>{x}</option>)}</select></label><label>Where should it run?<select value={mode} onChange={e=>M(e.target.value)}>{['Unsure','Online','Offline','Both'].map(x=><option key={x}>{x}</option>)}</select></label><label>Preferred call · Pakistan time<input type="datetime-local" value={date} onChange={e=>D(e.target.value)}/></label></div>}
 {index!==4&&index!==5&&<label><input type="checkbox" checked={host} onChange={e=>H(e.target.checked)}/> Add managed hosting for {money(50)} per year</label>}
 <div className="between flex-wrap mt-6"><div><small>First year · {title}</small><h3 aria-live="polite">{index===5?'Let’s scope this together':'From '+money(setup+annual)}</h3></div><div className="actions"><a download="Weblytic-estimate.txt" href={'data:text/plain;charset=utf-8,'+body} className="outlineBtn"><Download size={16}/> Save estimate</a><button className="outlineBtn" onClick={()=>window.print()}>Print / PDF</button><a className="violetBtn" href={'/?package='+encodeURIComponent(pkg)+'&brief='+body+'#contact'}>Request quote <ArrowRight size={17}/></a></div></div>
 <p>Starting prices cover the selected package. Confirm revisions, payment milestones, domain renewal and usage fees in the written quote. Free hosting depends on provider limits.</p>
 {guided?<><p>{mode==='Offline'&&index!==2?'For offline use, ask about a desktop build. Web and messaging services need connectivity. ':''}A call is confirmed only after our reply.</p><a className="linkV" href={'https://wa.me/923131398796?text='+body}>Request a consultation on WhatsApp ↗</a></>:<a className="linkV" href="/consultation">Plan a consultation with Konain →</a>}
 </div>
}
