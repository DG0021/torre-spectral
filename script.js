document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=()=>innerWidth<=760;

/* ---------- dados demonstrativos ---------- */
const PROJ=[
 {n:'Aurora Commerce',c:'Web Development',h:[190,260],d:'Loja virtual conceitual com vitrine animada e checkout em três passos.',
  long:'Demonstração de e-commerce para uma marca fictícia de acessórios luminosos. Foco em vitrine rápida, filtros claros e carrinho persistente.',
  t:['React','TypeScript','CSS Modules','Vite'],f:['Vitrine com filtros por cor e preço','Carrinho que guarda os itens','Checkout em três passos','Layout adaptável a celular']},
 {n:'Nimbus Dash',c:'Aplicações',h:[200,300],d:'Painel de métricas fictício para acompanhar tarefas e entregas de uma equipe.',
  long:'Aplicação demonstrativa de acompanhamento de equipe com quadros, gráficos e indicadores de entrega, usando dados locais.',
  t:['React','TypeScript','Zustand','SVG charts'],f:['Quadro de tarefas arrastável','Gráficos de progresso semanal','Modo escuro e claro','Atalhos de teclado']},
 {n:'Orbit Bank UI',c:'UI/UX Design',h:[270,330],d:'Conceito de interface para um app bancário fictício, com foco em clareza.',
  long:'Estudo de design de um aplicativo financeiro inventado: hierarquia de saldo, extrato legível e fluxo de transferência em poucos toques.',
  t:['Figma','Design tokens','Prototipação','Testes de usabilidade'],f:['Fluxo de transferência em 3 telas','Biblioteca de componentes','Contraste revisado (WCAG)','Protótipo clicável']},
 {n:'Lumen Docs',c:'Web Development',h:[175,215],d:'Site de documentação técnica fictício com busca instantânea e navegação lateral.',
  long:'Demonstração de portal de documentação com leitura confortável, busca local e navegação por teclado.',
  t:['HTML semântico','TypeScript','CSS','Lunr.js'],f:['Busca instantânea local','Índice lateral recolhível','Realce de sintaxe','Navegação por teclado']},
 {n:'Pulse Fit',c:'Aplicações',h:[330,20],d:'App de treinos conceitual com rotinas, contagem de séries e histórico.',
  long:'Aplicativo demonstrativo para registrar treinos, com cronômetro de descanso e evolução semanal. Todos os dados ficam no navegador.',
  t:['React','TypeScript','LocalStorage','PWA'],f:['Cronômetro de descanso','Histórico por semana','Rotinas personalizadas','Funciona offline']},
 {n:'Atlas Travel',c:'UI/UX Design',h:[210,170],d:'Conceito de roteiros de viagem com mapa estilizado e cartões de etapas.',
  long:'Estudo de interface para planejar viagens fictícias: linha do tempo por dia, cartões de lugares e mapa ilustrativo.',
  t:['Figma','Pesquisa de usuário','Wireframes','Motion'],f:['Linha do tempo por dia','Cartões de lugares','Mapa ilustrativo','Variações para tablet']}
];
function art(h,v){
  const [a,b]=h, s=v*47;
  let sh='';
  for(let i=0;i<5;i++){const x=(i*83+s)%380+10,y=(i*61+s*2)%190+10,r=18+((i*37+s)%46);
    sh+=i%2?`<rect x="${x}" y="${y}" width="${r*1.6}" height="${r}" rx="6" fill="hsla(${a},90%,70%,.${2+i%3})" stroke="hsla(${b},100%,75%,.7)"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="hsla(${b},90%,60%,.${2+i%3})" stroke="hsla(${a},100%,75%,.7)"/>`;}
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${h[0]}${v}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${a},80%,18%)"/><stop offset="1" stop-color="hsl(${b},80%,28%)"/></linearGradient></defs>
  <rect width="400" height="250" fill="url(#g${h[0]}${v})"/>
  <g fill="none" stroke="rgba(255,255,255,.08)">${Array.from({length:9},(_,i)=>`<path d="M0 ${i*30}H400M${i*50} 0V250"/>`).join('')}</g>
  ${sh}<rect x="24" y="${24+v*6}" width="150" height="10" rx="5" fill="rgba(255,255,255,.75)"/><rect x="24" y="${44+v*6}" width="96" height="7" rx="3.5" fill="rgba(255,255,255,.4)"/>
  <rect x="24" y="200" width="70" height="26" rx="13" fill="hsl(${a},100%,65%)"/></svg>`;
}

/* ---------- galeria ---------- */
const gal=$('#gallery'), chips=$('#chips');
const cats=['Todos','Web Development','UI/UX Design','Aplicações'];
function screen(h,v){
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="250" fill="#0b0818"/>
  <rect width="400" height="24" fill="#150f2b"/><circle cx="14" cy="12" r="4" fill="#ff6b4a"/><circle cx="28" cy="12" r="4" fill="#ffb347"/><circle cx="42" cy="12" r="4" fill="#3de0ff"/><rect x="70" y="6" width="220" height="12" rx="6" fill="rgba(255,255,255,.1)"/>
  ${art(h,v).replace('<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">','<svg x="0" y="24" width="400" height="226" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">')}</svg>`;
}
function draw(cat){
  gal.innerHTML=PROJ.map((p,i)=>({p,i})).filter(({p})=>cat==='Todos'||p.c===cat).map(({p,i},k)=>`
  <article class="scene rv${k%2?' flip':''}">
    <div class="bgscreen" aria-hidden="true">${screen(p.h,0)}</div>
    <div class="pcard"><div class="pnum" aria-hidden="true">${String(i+1).padStart(2,'0')}</div>
      <span class="pcat">${p.c}</span><h3>${p.n}</h3><p>${p.d}</p>
      <ul class="tags">${p.t.slice(0,3).map(t=>`<li>${t}</li>`).join('')}</ul>
      <button class="btn go" data-i="${i}">Atravessar portal <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
    <button class="pbox" data-i="${i}" aria-label="Abrir portal do projeto ${p.n}"><span class="pring"></span><span class="pwin">${screen(p.h,1)}<span class="plab">Acessando · ${p.n}</span></span></button>
    <div class="plate" aria-hidden="true"></div>
  </article>`).join('');
  $$('.rv',gal).forEach(el=>io.observe(el));
}
chips.innerHTML=cats.map((c,i)=>`<button class="chip" aria-pressed="${i===0}">${c}</button>`).join('');
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
  $$('.chip',chips).forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.textContent);});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
draw('Todos');

/* ---------- portal (modal) ---------- */
const dlg=$('#dlg'), pm=$('#pm'); let opener=null;
gal.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;
  const p=PROJ[+b.dataset.i];opener=b;
  pm.innerHTML=`<button class="x" aria-label="Fechar portal"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
   <span class="pcat">${p.c} · Projeto ${String(+b.dataset.i+1).padStart(2,'0')}</span><h2 id="dt">${p.n}</h2>
   <p style="color:var(--mut)">${p.long}</p><span class="demo-note">Projeto fictício de demonstração</span>
   <div class="shots" role="img" aria-label="Três telas ilustrativas do projeto ${p.n}"><div>${art(p.h,1)}</div><div>${art(p.h,2)}</div><div>${art(p.h,3)}</div></div>
   <div class="cols"><div><h4>Tecnologias</h4><ul class="tags">${p.t.map(t=>`<li>${t}</li>`).join('')}</ul></div>
   <div><h4>Funcionalidades</h4><ul class="feat">${p.f.map(t=>`<li>${t}</li>`).join('')}</ul></div></div>
   <div class="dl"><span class="btn" aria-disabled="true">Demo ao vivo</span><span class="btn ghost" aria-disabled="true">Código-fonte</span><small>Links demonstrativos, ainda sem endereço.</small></div>`;
  dlg.showModal?dlg.showModal():dlg.setAttribute('open','');
  $('.x',pm).focus();
});
const closeD=()=>{dlg.close?dlg.close():dlg.removeAttribute('open');opener&&opener.focus()};
pm.addEventListener('click',e=>{if(e.target.closest('.x'))closeD()});
dlg.addEventListener('click',e=>{if(e.target===dlg)closeD()});

/* ---------- torre (unidades 400 x 900) ---------- */
const FY=[220,420,620,820];
const FC=[['#ff6b4a','#ffb347'],['#3d7bff','#3de0ff'],['#c9a5ff','#8a4dff'],['#ff4fa3','#e535c9']];
const NS='http://www.w3.org/2000/svg';
function buildTower(){
  const SW=[170,230,290,340];            /* largura do muro abaixo de cada ledge */
  const LW=SW.map(w=>w+40);              /* largura da ledge (ameias) */
  let s=`<defs>
   <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b4a"/><stop offset=".5" stop-color="#ff4fa3"/><stop offset="1" stop-color="#8a4dff"/></linearGradient>
   <linearGradient id="stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#120a2a"/><stop offset=".45" stop-color="#2a1a4e"/><stop offset="1" stop-color="#0c0720"/></linearGradient>
   <linearGradient id="roof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a0f40"/><stop offset=".5" stop-color="#5a2a7a"/><stop offset="1" stop-color="#1a0a30"/></linearGradient>
   <pattern id="brick" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M0 .5H26M0 7.5H26M13 .5V7.5M0 7.5V14M26 7.5V14" fill="none" stroke="#a98bff" stroke-opacity=".22" stroke-width="1"/></pattern>
   <filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
   <filter id="mist" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="12"/></filter>
   ${FC.map((c,i)=>`<radialGradient id="pt${i}"><stop offset="0" stop-color="${c[0]}" stop-opacity=".85"/><stop offset=".6" stop-color="${c[1]}" stop-opacity=".2"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient>`).join('')}
  </defs><g id="cam"><g class="tw-float">`;
  /* aura espectral e anel de selo */
  s+=`<circle cx="200" cy="120" r="170" fill="url(#pt0)" opacity=".4" class="pulse"/>
   <g class="spin" fill="none" stroke="#ff4fa3" stroke-opacity=".55"><circle cx="200" cy="130" r="112" stroke-dasharray="2 10"/><circle cx="200" cy="130" r="92"/><polygon points="200,30 287,180 113,180" stroke="#c9a5ff"/></g>`;
  /* fiapos de energia subindo pelos lados */
  [[-1,0],[1,.8],[-1,1.6],[1,2.4]].forEach(([d,dl],k)=>{const x=200+d*(190-k*8);
    s+=`<path d="M${x} 880C${x+d*50} 700 ${x-d*40} 560 ${x+d*30} 380S${x-d*10} 200 ${x+d*10} 120" fill="none" stroke="url(#brand)" stroke-width="2" opacity=".5" class="pulse" style="animation-delay:${dl}s"/>`;});
  /* ilha flutuante */
  s+=`<ellipse cx="200" cy="900" rx="210" ry="26" fill="url(#pt3)" class="pulse" opacity=".6"/>
   <path d="M30 862L70 880L96 910L130 928L170 966L200 990L232 962L270 930L306 906L336 880L372 862Z" fill="#150b2e" stroke="url(#brand)" stroke-width="2"/>
   <path d="M96 886L120 904M180 892L196 930M262 892L248 926M310 880L290 902" stroke="#ff4fa3" stroke-opacity=".5" fill="none"/>`;
  /* muros de pedra */
  const seg=[[220,420],[420,620],[620,820],[820,866]];
  seg.forEach(([y0,y1],k)=>{const w=SW[k]/2,b=w+8,c=FC[k];
    const poly=`${200-w},${y0} ${200+w},${y0} ${200+b},${y1} ${200-b},${y1}`;
    s+=`<polygon points="${poly}" fill="url(#stone)" stroke="${c[1]}" stroke-opacity=".5" stroke-width="1.5"/><polygon points="${poly}" fill="url(#brick)"/>`;
    if(k<3){[-1,1].forEach(d=>{[0,1].forEach(r=>{const x=200+d*w*.55,y=y0+46+r*74;
      s+=`<path d="M${x-5} ${y+30}V${y+10}Q${x} ${y-6} ${x+5} ${y+10}V${y+30}Z" fill="${c[1]}" opacity=".8" class="pulse" style="animation-delay:${(k+r)*.6}s"/>`;});});
      /* rachadura do Outro Lado */
      const cx=200+(k%2?-1:1)*w*.25;
      s+=`<path d="M${cx} ${y0+30}l10 28l-14 20l16 30l-12 24l10 34" fill="none" stroke="#ff4fa3" stroke-width="2.4" filter="url(#gl)" class="pulse"/><path d="M${cx} ${y0+30}l10 28l-14 20l16 30l-12 24l10 34" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1"/>`;}
  });
  /* pináculo: torre do olho */
  s+=`<g id="f0">
    <polygon points="155,150 245,150 249,220 151,220" fill="url(#stone)" stroke="#ffb347" stroke-opacity=".6" stroke-width="1.5"/><polygon points="155,150 245,150 249,220 151,220" fill="url(#brick)"/>
    <path d="M138 152Q186 124 200 8Q214 124 262 152Z" fill="url(#roof)" stroke="url(#brand)" stroke-width="2.5"/>
    <path d="M200 8V152M170 138Q196 96 200 40M230 138Q204 96 200 40" stroke="#ffb347" stroke-opacity=".4" fill="none"/>
    <circle cx="200" cy="8" r="14" fill="url(#pt0)" class="pulse"/><circle cx="200" cy="8" r="4" fill="#fff"/>
    <path d="M200 40Q246 34 262 52Q240 48 232 62Q226 50 200 52Z" fill="#ff4fa3" opacity=".75" class="pulse"/>
    <path d="M178 218V190Q200 164 222 190V218Z" fill="rgba(7,5,15,.8)" stroke="#ffb347" stroke-width="1.5"/>
    <ellipse cx="200" cy="198" rx="15" ry="8" fill="#ffb347" opacity=".25" filter="url(#gl)" class="pulse"/>
    <path d="M184 198Q200 184 216 198Q200 212 184 198Z" fill="#12082a" stroke="#ff6b4a" stroke-width="1.4"/><circle cx="200" cy="198" r="4" fill="#ff4fa3" class="pulse"/>
    <ellipse cx="200" cy="232" rx="130" ry="18" fill="#ffb347" opacity=".12" filter="url(#mist)"/>
    ${ledge(0,LW[0],0)}</g>`;
  /* andares 1-3 */
  for(let i=1;i<4;i++){const y=FY[i],c=FC[i],up=SW[i-1];
    let tur='';[-1,1].forEach(d=>{const x=200+d*(LW[i]/2-22);
      tur+=`<rect x="${x-14}" y="${y-76}" width="28" height="76" fill="url(#stone)" stroke="${c[1]}" stroke-opacity=".6"/><rect x="${x-14}" y="${y-76}" width="28" height="76" fill="url(#brick)"/>
      <path d="M${x-19} ${y-76}L${x} ${y-132}L${x+19} ${y-76}Z" fill="url(#roof)" stroke="url(#brand)" stroke-width="1.8"/>
      <path d="M${x-4} ${y-44}V${y-58}Q${x} ${y-66} ${x+4} ${y-58}V${y-44}Z" fill="${c[0]}" class="pulse"/><circle cx="${x}" cy="${y-132}" r="3" fill="${c[0]}" class="pulse"/>`;});
    s+=`<g id="f${i}"><ellipse cx="200" cy="${y-50}" rx="${up*.55}" ry="64" fill="url(#pt${i})" class="pulse"/>${tur}
     <ellipse cx="200" cy="${y+6}" rx="${LW[i]/2+30}" ry="14" fill="${c[1]}" opacity=".16" filter="url(#mist)"/>
     <path d="M174 ${y}V${y-56}Q200 ${y-108} 226 ${y-56}V${y}Z" fill="rgba(7,5,15,.8)" stroke="#fff" stroke-opacity=".85" stroke-width="2"/>
     <path d="M174 ${y}V${y-56}Q200 ${y-108} 226 ${y-56}V${y}Z" fill="none" stroke="${c[0]}" stroke-width="3.5" filter="url(#gl)" class="pulse"/>
     <g class="spin" fill="none" stroke="${c[1]}" stroke-opacity=".9"><polygon points="200,${y-78} 220,${y-40} 180,${y-40}" stroke-width="1.3"/></g><circle cx="200" cy="${y-52}" r="3.5" fill="#fff"/>
     ${ledge(i,LW[i],up)}</g>`;}
  /* correntes, pedras e fragmentos flutuando */
  [-1,1].forEach(d=>{FY.slice(1).forEach((y,k)=>{const x=200+d*(LW[k+1]/2-8);s+=`<path d="M${x} ${y+16}v34" stroke="#c9a5ff" stroke-opacity=".6" stroke-dasharray="3 4" stroke-width="2"/>`;});});
  [[52,300,9],[352,340,11],[22,560,12],[386,600,9],[40,760,12],[372,790,10],[112,120,7],[292,90,8]].forEach(([x,y,r],k)=>{
    s+=`<g class="pulse" style="animation-delay:${k*.5}s"><rect x="${x-r}" y="${y-r*.8}" width="${r*2}" height="${r*1.6}" transform="rotate(${k*23} ${x} ${y})" fill="#1a0f36" stroke="${FC[k%4][0]}" stroke-opacity=".8"/></g>`;});
  s+=`</g></g>`;
  return s;
}
/* ledge com ameias; as ameias só aparecem fora do muro superior */
function ledge(i,lw,up){
  let m='',x0=200-lw/2;
  for(let x=x0+2;x<x0+lw-12;x+=24){const cx=x+7;if(Math.abs(cx-200)>up/2+10)m+=`<rect x="${x}" y="${FY[i]-12}" width="14" height="12" fill="#25173f" stroke="url(#brand)" stroke-width="1.2"/>`;}
  return m+`<rect x="${x0}" y="${FY[i]}" width="${lw}" height="16" fill="#1c1136" stroke="url(#brand)" stroke-width="2.2"/>
   <path d="M${x0+8} ${FY[i]+16}l8 12l8 -12M${200-lw/2+lw-24} ${FY[i]+16}l8 12l8 -12" fill="#1c1136" stroke="${FC[i][1]}" stroke-opacity=".7"/>
   <path d="M${x0+4} ${FY[i]+5}H${x0+lw-4}" stroke="${FC[i][0]}" stroke-opacity=".8"/>`;
}
const tw=$('#tower'); tw.innerHTML=buildTower();
const cam=$('#cam'), floors=[0,1,2,3].map(i=>$('#f'+i)), halos=$$('.halo'), tfloat=$('.tw-float');

/* ---------- câmera guiada pela rolagem ---------- */
const sec=$$('main .floor'); let T=[],VH=innerHeight,VW=innerWidth;
const ss=t=>t*t*(3-2*t), lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function measure(){VH=innerHeight;VW=innerWidth;T=sec.map(s=>s.offsetTop);
  tw.setAttribute('viewBox',`0 0 ${VW} ${VH}`);sizeCanvases();}
function progress(y){
  for(let i=0;i<3;i++){
    const ramp=i===0?T[1]-VH*.15:VH*.9, start=Math.max(T[i],T[i+1]-ramp);
    if(y<start)return i;
    if(y<T[i+1])return i+(y-start)/(T[i+1]-start);
  }
  return 3;
}
const cur={p:0,tp:0};
function target(){cur.tp=progress(scrollY)}
function frame(){
  cur.p+= (cur.tp-cur.p)*(RM?1:.14);
  if(Math.abs(cur.tp-cur.p)<.0005)cur.p=cur.tp;
  const p=cur.p,i=Math.min(2,Math.floor(p)),f=ss(p-i);
  const mob=MOB(), zf=mob?1.15:1.45;
  const zoom=[1,zf,zf,zf], fy=[450,440,640,840], cxf=mob?[.5,.5,.5,.5]:[.66,.72,.72,.5];
  const z=lerp(zoom[i],zoom[i+1],f), y=lerp(fy[i],fy[i+1],f), cx=VW*lerp(cxf[i],cxf[i+1],f);
  const base=VH*.9/900*z;window.CAMV={cx,base,y};
  cam.setAttribute('transform',`translate(${cx} ${VH*.5}) scale(${base}) translate(-200 ${-y})`);
  floors.forEach((g,k)=>{const w=Math.max(0,1-Math.abs(p-k));g.style.opacity=.38+.62*w;halos[k].style.opacity=w;});
  const DM=mob?[1,.25,.25,.25]:[1,.42,1,.3], q=Math.min(2,Math.floor(p));
  const dim=lerp(DM[q],DM[q+1],p-q);
  tw.style.opacity=dim;
  return Math.abs(cur.tp-cur.p)>.0005;
}
let raf=0;
function tick(){raf=0;if(frame())raf=requestAnimationFrame(tick)}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}

/* fade dos andares: o que chega surge, o que sai se dissolve */
function fades(){
  const hc=$('.hero-copy');hc.style.opacity=clamp(1-(scrollY-VH*.15)/(VH*.45));
  hc.style.transform=`translateY(${-clamp(scrollY/VH)*40}px)`;
  sec.slice(1).forEach(s=>{
    const r=s.getBoundingClientRect(),wr=s.firstElementChild;
    const inn=clamp((VH*.9-r.top)/(VH*.5)), out=clamp((r.bottom-VH*.1)/(VH*.55));
    wr.style.opacity=Math.min(inn,out).toFixed(3);
  });
}
/* navegação ativa e voltar ao topo */
const links=$$('nav a, #dots a');
function nav(){
  let a=0;const mid=scrollY+VH*.5;T.forEach((t,i)=>{if(mid>=t)a=i});
  links.forEach(l=>l.classList.toggle('on',+l.dataset.i===a));
  $('#top').classList.toggle('show',scrollY>VH*.6);
}
let ticking=0;
addEventListener('scroll',()=>{target();kick();if(!ticking){ticking=1;requestAnimationFrame(()=>{fades();nav();ticking=0})}},{passive:true});
addEventListener('resize',()=>{measure();target();kick();fades();nav();});
$('#top').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
const burger=$('#burger'),menu=$('#menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});

/* ---------- estrelas e partículas ---------- */
const stars=$('#stars'),fx=$('#fx'),sc=stars.getContext('2d'),fc=fx.getContext('2d');let P=[];
function sizeCanvases(){
  const d=Math.min(devicePixelRatio||1,2);
  [stars,fx].forEach(c=>{c.width=VW*d;c.height=VH*d});
  sc.setTransform(d,0,0,d,0,0);fc.setTransform(d,0,0,d,0,0);
  sc.clearRect(0,0,VW,VH);
  const n=MOB()?60:140;
  for(let i=0;i<n;i++){sc.globalAlpha=.25+Math.random()*.6;sc.fillStyle=['#fff','#ffd6c9','#d9c4ff'][i%3];
    sc.beginPath();sc.arc(Math.random()*VW,Math.random()*VH,Math.random()*1.3+.2,0,7);sc.fill();}
  const m=RM?0:(MOB()?16:44);
  P=Array.from({length:m},()=>({x:Math.random()*VW,y:Math.random()*VH,r:Math.random()*2+.6,v:.15+Math.random()*.35,c:['#ff6b4a','#ff4fa3','#8a4dff','#3de0ff'][Math.random()*4|0],a:Math.random()*6}));
}
function parts(){
  fc.clearRect(0,0,VW,VH);
  for(const q of P){q.y-=q.v;q.a+=.01;q.x+=Math.sin(q.a)*.25;if(q.y<-5){q.y=VH+5;q.x=Math.random()*VW}
    fc.globalAlpha=.5+.4*Math.sin(q.a*2);fc.fillStyle=q.c;fc.shadowColor=q.c;fc.shadowBlur=8;
    fc.beginPath();fc.arc(q.x,q.y,q.r,0,7);fc.fill();}
  if(!document.hidden)requestAnimationFrame(parts);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&P.length)requestAnimationFrame(parts)});

measure();target();cur.p=cur.tp;frame();fades();nav();
if(P.length)requestAnimationFrame(parts);
addEventListener('load',()=>{measure();target();kick();fades();nav()});

const SPRITE="assets/fantasma-spritesheet.webp", LOGO="assets/logo.png";
$$('.logo-img,.hero-logo').forEach(i=>i.src=LOGO);
const gh=$('#ghost'), gsp=$('#gsp'), gsay=$('#gsay'); gsp.style.backgroundImage=`url(${SPRITE})`;
const POSES={repouso:[0,6],salto:[1,4],aceno:[2,4],esquerda:[3,5],direita:[4,5],espera:[5,5],trabalhando:[6,4],revisao:[7,4]};
const IDLE=['repouso','trabalhando','revisao','espera'];
const SAY=['Desce comigo pela torre!','Andar 01: projetos de demonstração','Andar 02: quem constrói a torre','Andar 03: bora conversar?'];
let pose='repouso',fi=0,hold=0,lastMove=0,dir=1,lastY=scrollY,floor=0,sayT=0;
const setPose=n=>{if(pose!==n){pose=n;fi=0}};
function say(t){gsay.textContent=t;gsay.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>gsay.classList.remove('on'),2800)}
function drawSprite(){const [r,c]=POSES[pose];gsp.style.backgroundPosition=`${(fi%c)/5*100}% ${r/7*100}%`}
drawSprite();
if(!RM){
  setInterval(()=>{const [,c]=POSES[pose];fi=(fi+1)%c;drawSprite()},130);
  setInterval(()=>{const now=performance.now();if(now<hold)return;
    if(now-lastMove<600)setPose(dir>0?'salto':'esquerda'); else setPose(IDLE[floor]);},150);
}
function floorNow(){let a=0;const mid=scrollY+VH*.5;T.forEach((t,i)=>{if(mid>=t)a=i});return a}
addEventListener('scroll',()=>{const d=scrollY-lastY;if(Math.abs(d)>0){dir=d>0?1:-1;lastMove=performance.now()}lastY=scrollY;
  const f=floorNow();if(f!==floor){floor=f;say(SAY[f]);if(!RM){setPose('aceno');hold=performance.now()+1400}}},{passive:true});
gh.addEventListener('pointerenter',()=>{setPose('aceno');hold=performance.now()+1200});
let gx=null,gy=0;
function ghostLoop(){
  if(!document.hidden&&window.CAMV){
    const max=Math.max(1,document.documentElement.scrollHeight-VH), s=clamp(scrollY/max);
    const ty=lerp(60,850,s), hw=ty<220?62:ty<420?108:ty<620?138:ty<820?168:190;
    const {cx,base,y}=window.CAMV;
    let X,Y=VH*.5+(ty-y)*base;
    X=MOB()?VW-60+Math.sin(s*14)*10:cx+Math.sin(s*10)*(hw+40)*base;
    const w=gh.offsetWidth,h=gh.offsetHeight;
    X=clamp(X,w/2+8,VW-w/2-8);Y=clamp(Y,100+h/2,VH-h/2-24);
    if(gx===null){gx=X;gy=Y}else{const k=RM?1:.1;gx+=(X-gx)*k;gy+=(Y-gy)*k}
    gh.style.transform=`translate(${(gx-w/2).toFixed(1)}px,${(gy-h/2).toFixed(1)}px)`;
    gh.classList.toggle('l',gx>VW*.55);
  }
  requestAnimationFrame(ghostLoop);
}
ghostLoop();
setTimeout(()=>say(SAY[0]),900);
