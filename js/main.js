// ContentIQ Website — main.js

// ── CURSOR ────────────────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
let mx=0,my=0,tx=0,ty=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  if(cursor) { cursor.style.left=mx+'px'; cursor.style.top=my+'px'; }
});
function animCursor(){
  tx+=(mx-tx)*0.12; ty+=(my-ty)*0.12;
  if(trail){ trail.style.left=tx+'px'; trail.style.top=ty+'px'; }
  requestAnimationFrame(animCursor);
}
animCursor();

// ── NAV SCROLL ────────────────────────────────────────────────────────────────
const nav = document.getElementById('nav');
if(nav) {
  window.addEventListener('scroll',()=>{
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ── HAMBURGER ─────────────────────────────────────────────────────────────────
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if(ham && navLinks){
  ham.addEventListener('click',()=>{
    navLinks.classList.toggle('open');
  });
}

// ── HERO CANVAS (particle field) ──────────────────────────────────────────────
const canvas = document.getElementById('heroCanvas');
if(canvas){
  const ctx = canvas.getContext('2d');
  let W, H, particles=[];

  function resize(){
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor(){
      this.x = Math.random()*W;
      this.y = Math.random()*H;
      this.vx = (Math.random()-.5)*.4;
      this.vy = (Math.random()-.5)*.4;
      this.r  = Math.random()*1.5+.5;
      this.alpha = Math.random()*.5+.1;
      this.color = Math.random()>.5 ? '124,92,252' : '252,92,156';
    }
    update(){ this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>W)this.vx*=-1; if(this.y<0||this.y>H)this.vy*=-1; }
    draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=`rgba(${this.color},${this.alpha})`; ctx.fill(); }
  }

  for(let i=0;i<80;i++) particles.push(new Particle());

  function drawConnections(){
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<120){
          ctx.beginPath();
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(124,92,252,${(1-dist/120)*0.15})`;
          ctx.lineWidth=.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate(){
    ctx.clearRect(0,0,W,H);
    drawConnections();
    particles.forEach(p=>{ p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

// ── COUNTER ANIMATION ─────────────────────────────────────────────────────────
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target = parseInt(el.getAttribute('data-count'));
    if(isNaN(target)) return;
    let current=0;
    const increment = target/60;
    const timer = setInterval(()=>{
      current = Math.min(current+increment, target);
      el.textContent = Math.round(current);
      if(current>=target) clearInterval(timer);
    },16);
  });
}

// ── SCROLL ANIMATIONS ─────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      if(e.target.closest('.hero-stats')) animateCounters();
    }
  });
},{threshold:0.1});

document.querySelectorAll('.feat-card,.step-card,.price-card,.testi-card,.blog-card,.fade-up').forEach(el=>{
  el.classList.add('fade-up');
  observer.observe(el);
});
document.querySelectorAll('.hero-stats').forEach(el=>observer.observe(el));

// ── 3D TILT EFFECT ────────────────────────────────────────────────────────────
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const rect=card.getBoundingClientRect();
    const cx=rect.left+rect.width/2, cy=rect.top+rect.height/2;
    const rx=((e.clientY-cy)/(rect.height/2))*-6;
    const ry=((e.clientX-cx)/(rect.width/2))*6;
    card.style.transform=`perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='';
    card.style.transition='transform 0.5s ease';
    setTimeout(()=>card.style.transition='',500);
  });
});

// ── ACTIVE NAV LINK ───────────────────────────────────────────────────────────
const path = window.location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-link').forEach(link=>{
  const href = link.getAttribute('href')||'';
  if(href===path || (path===''&&href==='index.html')) link.classList.add('active');
  else link.classList.remove('active');
});

// ── SMOOTH ANCHOR SCROLL ──────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href').slice(1);
    const el=document.getElementById(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});
