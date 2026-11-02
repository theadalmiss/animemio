'use strict';
const http=require('http');
const anime=require('./data/anime.json');
const episodes=require('./data/episodes.json');
const links=require('./data/links.json');
const verifiedStreams=require('./data/verified-streams.json');
const byId=new Map(anime.map(a=>[String(a.id),a]));
const manifest={id:'org.aniarsiv.stremio',version:'0.4.0',name:'AnimeMio - TürkAnime Arşivi',description:'TürkAnimeTV anime ve bölüm kataloğu; doğrulanmış doğrudan video akışları Stremio içinde oynatılır.',resources:['catalog','meta','stream'],types:['series'],idPrefixes:['turkanime:','aniarsiv:'],catalogs:[{type:'series',id:'turkanime-archive',name:'TürkAnime Arşivi',extra:[{name:'search',isRequired:false},{name:'skip',isRequired:false}]}]};
function send(res,data,status=200){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Cache-Control':'public, max-age=300'});res.end(JSON.stringify(data));}
function metaBase(a){return {id:'turkanime:'+a.id,type:'series',name:a.baslik,poster:a.poster_url||undefined,description:a.summary||undefined,releaseInfo:a.year?String(a.year):undefined,genres:a.genres||[]};}
function numberOfEpisode(slug,index){let m=slug.match(/-(\d+)-bolum(?:$|-)/i);return m?Number(m[1]):index+1;}
const server=http.createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost');let path=decodeURIComponent(url.pathname).replace(/\/$/,'');if(path==='/manifest.json')return send(res,manifest);if(path==='/')return send(res,{name:manifest.name,status:'ok',manifest:'/manifest.json'});
let m=path.match(/^\/catalog\/series\/turkanime-archive(?:\/([^/]+))?\.json$/);if(m){let search=url.searchParams.get('search')||'';let skip=Number(url.searchParams.get('skip')||0);if(m[1]){for(const p of m[1].split('&')){let [k,v='']=p.split('=');if(k==='search')search=decodeURIComponent(v);if(k==='skip')skip=Number(v);}}const norm=s=>String(s||'').toLocaleLowerCase('tr');const q=norm(search);const filtered=q?anime.filter(a=>norm(a.baslik).includes(q)):anime;skip=Number.isFinite(skip)?Math.max(0,Math.floor(skip)):0;return send(res,{metas:filtered.slice(skip,skip+100).map(metaBase)});}
m=path.match(/^\/meta\/series\/turkanime:(\d+)\.json$/);if(m){const a=byId.get(m[1]);if(!a)return send(res,{meta:null},404);const videos=(episodes[m[1]]||[]).map((e,i)=>({id:'turkanime:'+a.id+':'+i,title:e[1],season:1,episode:numberOfEpisode(e[0],i),released:undefined}));return send(res,{meta:{...metaBase(a),videos}});}
m=path.match(/^\/stream\/series\/turkanime:(\d+):(\d+)\.json$/);if(m){
 const [_,aid,indexRaw]=m;const index=Number(indexRaw);const episode=(episodes[aid]||[])[index];
 if(!episode)return send(res,{streams:[]});
 const sources=links[aid+'|'+episode[0]]||[];
 const streams=[];const seen=new Set();
 function addStream(name,link,verified=false){
  let parsed;try{parsed=new URL(link)}catch{return}
  if(parsed.protocol!=='https:'&&parsed.protocol!=='http:')return;
  if(seen.has(link))return;seen.add(link);
  const isMedia=/\.(mp4|m3u8|webm|mkv)(?:$|[?#])/i.test(parsed.pathname+parsed.search);
  if(!isMedia)return;
  streams.push({name:'AnimeMio • '+name,title:name+(verified?' • Doğrulanmış':' • Doğrudan medya (test edilmedi)'),url:link,behaviorHints:{notWebReady:!(/\.mp4$/i.test(parsed.pathname))}});
 }
 // Only URLs explicitly supplied as playable media are offered to the native player.
 // A web embed URL cannot be turned into a native video stream by renaming its field.
 for(const item of (verifiedStreams[aid+'|'+episode[0]]||[])){
  if(item && typeof item.url==='string')addStream(item.name||'Video',item.url,true);
 }
 for(const [player,link] of sources){addStream(player,link,false);if(streams.length>=40)break;}
 // Keep the original external player links as an optional fallback.
 if(process.env.SHOW_EXTERNAL_LINKS!=='false'){
  for(const [player,link] of sources){
   if(streams.length>=40)break;
   let parsed;try{parsed=new URL(link)}catch{continue}
   if(!['http:','https:'].includes(parsed.protocol)||seen.has(link))continue;
   seen.add(link);
   streams.push({name:'AnimeMio • '+player,title:player+' • Harici web oynatıcı',externalUrl:link});
  }
 }
 return send(res,{streams});
}return send(res,{error:'Not found'},404);
}catch(err){console.error(err);return send(res,{error:'Internal error'},500);}});
server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('AnimeMio ready'));
