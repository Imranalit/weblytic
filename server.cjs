const port=Number(process.env.WEBLYTIC_PORT||5317)
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'out')
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp',ico:'image/x-icon',txt:'text/plain',xml:'application/xml',json:'application/json'}
http.createServer((req,res)=>{
 let url
 try{url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{return res.writeHead(400).end()}
 if(req.method==='POST'&&url==='/api/chat'){
 let data=''
 req.on('data',chunk=>{if(data.length<12000)data+=chunk})
 req.on('end',()=>{
 let q;try{q=JSON.parse(data).messages.at(-1).content.toLowerCase()}catch{return res.writeHead(400).end()}
 const a=/stock|pos\b|inventory|billing/.test(q)?'Offline POS starts at $150. How many tills and which receipt printer do you use?':/bot|whatsapp|assistant/.test(q)?'An assistant starts at $150. Which channel should it use, web or WhatsApp?':/host|domain/.test(q)?'Managed hosting starts at $50 per year. Do you already own a domain?':/website|page|web /.test(q)?'A landing page starts at $100 and a multi-page site at $400. What should visitors do on your site?':'Choose a website, POS, AI assistant or hosting. Use the guided estimate below to build your brief.'
 res.setHeader('Content-Type','application/json');res.end(JSON.stringify({content:'Local guide - '+a}))});return}
 if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end()
 const base=path.resolve(root,'.'+url.replace(/\/$/,''))
 let f=[base,base+'.html',path.join(base,'index.html')].find(p=>p.startsWith(root+path.sep)&&fs.statSync(p,{throwIfNoEntry:false})?.isFile())
 if(!f){res.statusCode=404;f=path.join(root,'404.html')}
 res.setHeader('Content-Type',types[path.extname(f).slice(1)]||'application/octet-stream')
 fs.createReadStream(f).on('error',()=>res.end()).pipe(res)
}).listen(port,'127.0.0.1',()=>console.log('Weblytic http://127.0.0.1:'+port+''))

