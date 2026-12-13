(()=>{
 const cache=new Map();
 const choice=new Map();
 const players=[];
 function selectTrack(player,lang){
   player.menu.value=lang;
   for(const [code,track] of player.tracks) track.mode=code===lang?'showing':'disabled';
 }
 async function setup(video){
   const url=new URL(video.dataset.captionJson,document.baseURI).href;
   if(!cache.has(url)) cache.set(url,fetch(url,{cache:'no-cache'}).then(r=>{
     if(!r.ok) throw Error('Captions HTTP '+r.status);
     return r.json();
   }));
   const data=await cache.get(url);
   const menu=document.createElement('select');
   menu.className='c5-captions';
   menu.setAttribute('aria-label','Captions / 字幕');
   menu.add(new Option('No subtitles / 无字幕','none',true,true));
   const tracks=new Map();
   for(const [code,rows] of Object.entries(data.subtitles)){
     const label=data.meta.languages[code];
     const track=video.addTextTrack('subtitles',label,code==='LAO'?'lo':code.toLowerCase());
     track.mode='disabled';
     for(const row of rows){
       const cue=new VTTCue(row.start,row.end,(code==='UR'?'‏':'')+row.text.replaceAll('&','&amp;').replaceAll('<','&lt;'));
       cue.snapToLines=false;
       cue.line=6;
       cue.size=94;
       cue.align='center';
       track.addCue(cue);
     }
     tracks.set(code,track);
     menu.add(new Option(label,code));
   }
   const player={menu,tracks,url};
   players.push(player);
   selectTrack(player,choice.get(url)||'none');
   menu.onchange=()=>{
     choice.set(url,menu.value);
     for(const other of players) if(other.url===url) selectTrack(other,menu.value);
   };
   video.before(menu);
 }
 document.querySelectorAll('video[data-caption-json]').forEach(v=>setup(v).catch(e=>console.warn('Chapter 5 captions',e)));
})();
