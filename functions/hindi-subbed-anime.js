// /hindi-subbed-anime : Google ke liye server-rendered list page ("Hindi Subbed Anime").
// Category ka naam (admin panel mein) mein "sub" hona chahiye, jaise "Hindi Subbed".
const API='https://rivo-api.aasifhusenaasifkhan.workers.dev',RX=/sub/i,H1='Hindi Subbed Anime',ME='/hindi-subbed-anime',OT=['/hindi-dubbed-anime','Hindi Dubbed Anime'];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const sl=(n,id)=>String(n).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+id;
const get=async p=>{const r=await fetch(API+p,{cf:{cacheTtl:600,cacheEverything:true}});if(!r.ok)throw 0;return r.json()};
export async function onRequest({request}){
 const o=new URL(request.url).origin,hd={'content-type':'text/html; charset=utf-8'};let posts=[];
 try{const m=await get('/api/meta');for(const c of(m.cats||[]).filter(c=>RX.test(c)))posts.push(...(await get('/api/list?cat='+encodeURIComponent(c))).posts)}
 catch(e){return new Response('Thodi der baad try karo',{status:503,headers:{'retry-after':'300'}})}
 const seen=new Set;posts=posts.filter(p=>!seen.has(p.id)&&seen.add(p.id));
 const title=H1+' Download | Rivo Anime',desc=H1+' ke saare episodes Rivo Anime par download karo. FHD, HD aur SD quality mein '+posts.length+'+ anime.',can=o+ME;
 const ld=JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:H1,url:can,mainEntity:{'@type':'ItemList',itemListElement:posts.map((p,i)=>({'@type':'ListItem',position:i+1,url:o+'/anime/'+sl(p.name,p.id),name:p.name}))}}).replace(/</g,'\\u003c');
 const html=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(can)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Rivo Anime"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(can)}"><script type="application/ld+json">${ld}</script>
<style>body{margin:0;background:#05080f;color:#f1f5f9;font:15px Roboto,system-ui,sans-serif}a{color:inherit;text-decoration:none}header{text-align:center;padding:14px}header a{font-size:26px;font-weight:700;color:#00ff88}main{max-width:900px;margin:auto;padding:14px}h1{color:#00ff88;font-size:26px;margin:6px 0}p.i{color:#94a3b8;line-height:1.5}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px;margin:16px 0}.c{background:#0d111b;border:1px solid #16312d;border-radius:16px;overflow:hidden}.c img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}.c h2{font-size:14px;margin:10px 12px}nav{text-align:center;padding:16px;color:#94a3b8}nav a{color:#00ff88}</style></head><body>
<header><a href="/">Rivo Anime</a></header><main><h1>${esc(H1)}</h1><p class="i">Rivo Anime par ${esc(H1)} ke saare episodes download karo. Neeche se apna favourite anime chuno.</p>
<div class="g">${posts.map(p=>`<a class="c" href="/anime/${sl(p.name,p.id)}"><img src="${esc(p.image)}" alt="${esc(p.name)} ${esc(H1)}" loading="lazy"><h2>${esc(p.name)}</h2></a>`).join('')}</div>
<nav><a href="/">Home</a> &bull; <a href="${OT[0]}">${OT[1]}</a></nav></main></body></html>`;
 return new Response(html,{status:posts.length?200:404,headers:{...hd,'cache-control':'public, max-age=300'}})}
