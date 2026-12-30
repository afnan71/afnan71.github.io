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
  const lines=['whoami','penetration_tester --red-team','nmap -sV target.local','burp_suite --proxy intercept','cobalt_strike beacon check-in','access granted. report written.'];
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

// Aurora + particle network + mouse glow + card tilt (silky layer)
(function(){
  const aurora=document.createElement('div'); aurora.className='aurora'; document.body.prepend(aurora);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glow=document.createElement('div'); glow.id='glow'; document.body.appendChild(glow);
  addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
  const c=document.createElement('canvas'); c.id='particles'; document.body.prepend(c);
  const x=c.getContext('2d'); let W,H,pts=[];
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;
    const n=Math.min(90,Math.floor(W*H/22000));
    pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));}
  size(); addEventListener('resize',size);
  let mouse={x:-999,y:-999};
  addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});
  (function draw(){
    x.clearRect(0,0,W,H);
    for(const p of pts){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
      x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fillStyle='rgba(74,222,128,.8)';x.fill();
    }
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<130*130){x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);
        x.strokeStyle='rgba(200,30,43,'+(0.16*(1-d/(130*130)))+')';x.lineWidth=1;x.stroke();}
    }
    for(const p of pts){const dx=p.x-mouse.x,dy=p.y-mouse.y,d=dx*dx+dy*dy;
      if(d<180*180){x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mouse.x,mouse.y);
        x.strokeStyle='rgba(74,222,128,.25)';x.stroke();}}
    requestAnimationFrame(draw);
  })();
  // 3D tilt on cards
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r=card.getBoundingClientRect();
      const rx=((e.clientY-r.top)/r.height-.5)*-7, ry=((e.clientX-r.left)/r.width-.5)*7;
      card.style.transform=`perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave',()=>{card.style.transform='';});
  });
})();
