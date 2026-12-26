function recordWeblyticEvent(action){
 try{const key='weblytic:'+action;sessionStorage.setItem(key,String(Number(sessionStorage.getItem(key))+1))}catch{}
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a');if(!link)return
 if(link.hostname==='wa.me')recordWeblyticEvent('whatsapp')
 else if(link.href.includes('brief=')||link.pathname==='/custom-quote')recordWeblyticEvent('quote')
})
window.addEventListener('inquiry-success',()=>recordWeblyticEvent('inquiry'))

