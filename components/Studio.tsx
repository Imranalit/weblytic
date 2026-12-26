"use client"
import dynamic from 'next/dynamic'
import {useEffect,useState} from 'react'
import {LazyMotion,domAnimation,MotionConfig} from 'framer-motion'
import {packagesData} from '@/lib/pricingData'
const packageByService:Record<string,string>={
 'web-development':'starter-landing-page',
 'custom-software-development':'desktop-software',
 'pos-software-pakistan':'desktop-software',
 'inventory-management-software':'desktop-software',
 'managed-hosting':'managed-infrastructure',
 'whatsapp-ai-chatbot':'ai-assistant'
}
import Navbar from './Navbar'
import Footer from './Footer'
import Testimonials from './Testimonials'

import Quote from './Quote'
import {Tracker,Health} from './Tools'
import {catalog,details} from '@/lib/catalog'
const Chat=dynamic(()=>import('./Chatbot'),{ssr:false})
const examples=[
['PDFNestOr','Document processing','A web application for handling PDF workflows in the browser. The product team highlighted speed when processing large volumes of documents.','https://pdfnestor.com'],
['Al-Madina Wholesale & Retail','Offline checkout','The retailer needed billing across Sindh and Punjab without ongoing server costs. Its team reports that local software kept checkout independent of internet access.','/pos-software-pakistan'],
['Noor Tech & Apparel','WhatsApp support','Customers needed answers about products and quotations. The team reports faster responses after moving routine questions to a WhatsApp assistant.','/whatsapp-ai-chatbot']]
function Work(){return <><div className="cards">{examples.map(([name,type,text,url],i)=><article key={name}><small>0{i+1} / {type}</small><h3>{name}</h3><p>{text}</p><a className="linkV" href={url}>{i?'Explore this service':'Open product'} ↗</a><a href={'/consultation?plan='+[1,2,3][i]}>Request similar work →</a></article>)}</div><p>Project summaries are based on client testimonials.</p></>}
export default function Studio({route=''}:{route?:string}){
 const [ready,set]=useState(false)
 useEffect(()=>{const timer=setTimeout(()=>set(true),1800);return()=>clearTimeout(timer)},[])
 const item=catalog.find(c=>c[0]===route)
 const detail=details[catalog.findIndex(c=>c[0]===route)]
 const pkg=packagesData[packageByService[route]]
 const title=item?.[1]||({'case-studies':'Client stories','consultation':'Plan your project','project-tracker':'Project tracker','website-health':'Website health check'} as Record<string,string>)[route]
 return <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user"><Navbar/>
 <main><div className="studio">
<section className="innerPage"><div className="kicker"><a href="/">← Weblytic</a></div><h1>{title}</h1>
 {item&&<><h3>{item[2]}</h3><p>{item[3]}</p><div className="max-w-3xl mt-10"><h2 className="text-2xl font-semibold">{detail[0]}</h2><p>{detail[1]}</p></div><div className="cards my-10">{item.slice(4,7).map((s,i)=><article key={i}><small>0{i+1} / {['Prepare','Build','Verify'][i]}</small><p>{s}</p></article>)}</div>
 <div className="max-w-3xl mb-8"><h2 className="text-2xl font-semibold">Before we start</h2><p>{detail[2]}</p></div>
 <div className="flex flex-wrap items-center gap-5">
 {pkg ? <a className="violetBtn" href={'/pricing/'+pkg.slug}>{pkg.name} pricing &amp; details</a> : <a className="violetBtn" href="/custom-quote">Request a custom quote</a>}
 <a className="text-cyan-300 hover:underline" href={'/consultation?plan='+item[7]}>Estimate this project &rarr;</a>
 </div>
 <nav aria-label="Related services" className="mt-12 border-t border-white/10 pt-6"><h2 className="text-xl font-semibold">Related services</h2><div className="flex flex-wrap gap-4 mt-4">{detail[3].split(',').map(id=>{const related=catalog[Number(id)];return <a key={id} className="text-cyan-300 hover:underline" href={'/'+related[0]}>{related[1]} &rarr;</a>})}</div></nav></>}
 {route==='consultation'&&<Quote guided/>}{route==='project-tracker'&&<Tracker/>}{route==='website-health'&&<Health/>}
 {route==='case-studies'&&<Work/>}

 </section></div>{route==='case-studies'&&<Testimonials/>}</main><Footer/>{ready&&<Chat/>}</MotionConfig></LazyMotion>
}
