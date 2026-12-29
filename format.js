function safe(t){return String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function mediaPath(t,preview=false){return /^media\/[a-z0-9-]+\.webp$/.test(t)||(preview&&/^data:image\/webp;base64,[a-zA-Z0-9+/=]+$/.test(t))}
function formatPost(lines,preview=false){
 let out='',list=false
 for(let line of lines){
  const item=line.startsWith('- ')
  if(item!==list){out+=item?'<ul>':'</ul>';list=item}
  if(!line.trim())continue
  if(line.startsWith('!')&&mediaPath(line.slice(1),preview)){out+='<img style="width:100%;border-radius:6px" alt="Скриншот" src="'+line.slice(1)+'">';continue}
  let tag=item?'li':line.startsWith('## ')?'h3':'p'
  let body=safe(line.replace(/^(## |- )/,'')).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a style="color:#ffaf58;text-decoration:underline" href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
  out+='<'+tag+'>'+body+'</'+tag+'>'
 }
 return out+(list?'</ul>':'')
}
