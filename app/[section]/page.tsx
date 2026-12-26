import {catalog,extra} from '@/lib/catalog'
import Studio from '@/components/Studio'
import {notFound} from 'next/navigation'
const titles:Record<string,string>={
 'case-studies':'Case studies',consultation:'Project consultation',
 'project-tracker':'Project tracker','website-health':'Website health check'
}
export const dynamicParams=false
export function generateStaticParams(){return [...catalog.map(c=>c[0]),...extra].map(section=>({section}))}
type Props={params:{section:string}}
export function generateMetadata({params:{section}}:Props){
 const item=catalog.find(c=>c[0]===section), title=item?.[1]||titles[section]
 const description=item?.[3]||title+' from Weblytic. Explore business software, project requirements and next steps.'
 return {title,description,alternates:{canonical:'/'+section},openGraph:{title,description,url:'/'+section},...(section==='project-tracker'?{robots:{index:false}}:{})}
}
export default function Page({params:{section}}:Props){
 if(!extra.includes(section)&&!catalog.some(c=>c[0]===section))notFound()
 return <Studio route={section}/>
}
