(()=>{
  const labels={EN:'English',ZH:'中文',TH:'ไทย',FR:'Français',ID:'Bahasa Indonesia',LAO:'ລາວ',UR:'اردو'};
  const time=n=>{const ms=Math.round(n*1000),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000),f=ms%1000;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(f).padStart(3,'0')}`};
  const vtt=(rows,code)=>`WEBVTT\n\n${rows.map(c=>`${time(c.start)} --> ${time(c.end)} line:8% position:50% align:center\n${code==='UR'?'\u200f':''}${String(c.text).replace(/-->/g,'→')}${code==='UR'?'\u200f':''}`).join('\n\n')}\n`;
  document.querySelectorAll('video[data-caption-json]').forEach(async video=>{
    if(video.dataset.ch4CaptionReady)return;video.dataset.ch4CaptionReady='loading';
    try{
      const res=await fetch(new URL(video.dataset.captionJson,document.baseURI),{cache:'no-cache'});if(!res.ok)throw Error(`HTTP ${res.status}`);
      const data=await res.json();const parent=video.parentElement;
      if(getComputedStyle(parent).position==='static')parent.style.position='relative';
      const wrap=document.createElement('div');wrap.className='chapter4-caption-toolbar';
      const label=document.createElement('label');label.textContent='Captions / 字幕';const select=document.createElement('select');select.setAttribute('aria-label','Captions / 字幕');
      select.add(new Option('No subtitles / 无字幕','none',true,true));const tracks=new Map();
      for(const [code,rows] of Object.entries(data.subtitles||{})){if(!Array.isArray(rows)||!rows.length)continue;
        const track=document.createElement('track');track.kind='subtitles';track.label=labels[code]||code;track.srclang=code==='LAO'?'lo':code.toLowerCase();track.default=false;track.src=URL.createObjectURL(new Blob([vtt(rows,code)],{type:'text/vtt;charset=utf-8'}));video.appendChild(track);tracks.set(code,track);select.add(new Option(labels[code]||code,code));
      }
      select.addEventListener('change',()=>{for(const t of tracks.values())t.track.mode='disabled';const t=tracks.get(select.value);if(t)t.track.mode='showing'});
      label.appendChild(select);wrap.appendChild(label);parent.insertBefore(wrap,video);video.dataset.ch4CaptionReady='ready';
    }catch(e){video.dataset.ch4CaptionReady='error';console.warn('Chapter 4 captions failed to load',e)}
  });
})();
