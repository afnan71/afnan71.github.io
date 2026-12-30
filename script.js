document.getElementById('year').textContent = new Date().getFullYear();

// Matrix rain background
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c=document.createElement('canvas'); c.id='matrix'; document.body.prepend(c);
  const x=c.getContext('2d'); let W,H,cols,drops;
  const chars='01アイウエオカキクケコサシスセソ<>/\\{}[]#$@%&*+=';
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;cols=Math.floor(W/18);drops=Array(cols).fill(0).map(()=>Math.random()*H/18);}
  size(); addEventListener('resize',size);
  setInterval(()=>{
    x.fillStyle='rgba(18,6,8,0.08)'; x.fillRect(0,0,W,H);
    x.font='16px monospace';
    for(let i=0;i<cols;i++){
      const ch=chars[Math.floor(Math.random()*chars.length)];
      x.fillStyle=Math.random()>0.97?'#f87171':'#22c55e';
      x.fillText(ch,i*18,drops[i]*18);
      if(drops[i]*18>H&&Math.random()>0.976)drops[i]=0;
      drops[i]++;
    }
  },50);
})();

// Terminal typing
(function(){
  const el=document.getElementById('typed'); if(!el) return;
  const lines=['whoami','penetration_tester --crto --crta','nmap -sV target.local','burp_suite --proxy intercept','cobalt_strike beacon check-in','access granted. report written.'];
  let li=0,ci=0,del=false;
  function tick(){
    const line=lines[li];
    el.textContent=line.slice(0,ci);
    if(!del){ ci++; if(ci>line.length){del=true; return setTimeout(tick,1600);} }
    else{ ci--; if(ci===0){del=false; li=(li+1)%lines.length;} }
    setTimeout(tick,del?28:62);
  }
  tick();
})();

// Scroll reveal
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
  document.querySelectorAll('.section,.card,.job').forEach(el=>{el.classList.add('reveal');io.observe(el);});
})();
