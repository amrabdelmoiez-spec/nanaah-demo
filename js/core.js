/* Nanaah demo — core */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const M=window.M={mode:'c',nav:{c:[],a:[]},tmp:{}};
const KEY='nanaah_demo_v1';
let S=null;
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const uid=p=>(p||'')+Math.random().toString(36).slice(2,8).toUpperCase();
const nf=n=>Math.round(n).toLocaleString('en-US');
const qr=n=>`${nf(n)} <small>ر.ق</small>`;
const qrt=n=>`${nf(n)} ر.ق`;
const AR_D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const AR_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const dkey=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addD=(d,n)=>{d=new Date(d);d.setDate(d.getDate()+n);return d};
const fdate=d=>{d=new Date(d);return `${AR_D[d.getDay()]} ${d.getDate()} ${AR_M[d.getMonth()]}`};
const fshort=d=>{d=new Date(d);return `${d.getDate()} ${AR_M[d.getMonth()]}`};
const ftime=d=>{d=new Date(d);let h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');return `${h%12||12}:${m} ${h<12?'ص':'م'}`};
const ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return 'الآن';if(s<3600)return `قبل ${Math.floor(s/60)} د`;if(s<86400)return `قبل ${Math.floor(s/3600)} س`;return fshort(t)};

/* ---------- icons ---------- */
const P={
back:'<path d="M9 5l7 7-7 7"/>',chev:'<path d="M15 5l-7 7 7 7"/>',
home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
bag:'<path d="M5 8h14l-1.2 11.5a2 2 0 01-2 1.5H8.2a2 2 0 01-2-1.5z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.4 3.4-5 6.5-5s5.6 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.3c2.6-.3 4.8 1.2 5.5 4.2"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
truck:'<path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5V16h-7z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
gift:'<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11"/><path d="M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9zM12 9c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9z"/>',
tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8.5" r="1.5"/>',
card:'<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v6M18 9v6"/>',
wa:'<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.6 4.8l1-1.2 1.8.8c-.2 1.2-1.2 1.8-2.3 1.7-3.3-.4-6-3.1-6.3-6.4 0-1.1.6-2 1.7-2.2l.8 1.8z" fill="currentColor" stroke="none"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6M2.5 12h3M18.5 12h3"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
logout:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
spark:'<path d="M12 3l1.8 5.6L19.5 10l-5.7 1.5L12 17l-1.8-5.5L4.5 10l5.7-1.4z"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
drum:'<ellipse cx="12" cy="6.5" rx="7" ry="2.8"/><path d="M5 6.5v8c0 1.6 3.1 3 7 3s7-1.4 7-3v-8"/><path d="M5 9.5l3.5 7.5M19 9.5l-3.5 7.5M12 9.3v8.2"/>',
dress:'<path d="M9 3h6l-1 4 4 13H6l4-13z"/><path d="M10 7h4"/>',
leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
send:'<path d="M20.5 3.5L3 11l7 2.5 2.5 7z"/><path d="M10 13.5l4-4"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
filter:'<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
apple:'<path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.8a4.9 4.9 0 00-4.1 2.5c-1.8 3-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.5a10 10 0 001.4-2.8 4.3 4.3 0 01-2.5-4.2zM14 5.1a4.3 4.3 0 001-3.1 4.4 4.4 0 00-2.9 1.5 4.1 4.1 0 00-1 3 3.6 3.6 0 002.9-1.4z" fill="currentColor" stroke="none"/>',
};
const I=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- router ---------- */
const V={};
function cur(){const n=M.nav[M.mode];return n[n.length-1]}
function go(v,p={},opt={}){const n=M.nav[M.mode];if(opt.replace)n.pop();if(opt.reset)n.length=0;n.push({v,p});render(opt.dir||'f')}
function back(){const n=M.nav[M.mode];if(n.length>1){n.pop();render('b')}}
function tab(v,p={}){const n=M.nav[M.mode];n.length=0;n.push({v,p});render('t')}
function render(dir){
 const c=cur();const fn=V[c.v];if(!fn)return;
 const app=$('#app');const olds=[...app.children];
 const el=document.createElement('div');el.className='view v-'+c.v+' m-'+M.mode;
 const r=fn(c.p)||{};el.innerHTML=typeof r==='string'?r:r.html;
 app.appendChild(el);
 olds.forEach(o=>{o.classList.add('out-'+dir);o.style.pointerEvents='none';setTimeout(()=>o.remove(),380)});
 el.classList.add('in-'+dir);
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
 bindCommon(el);
 if(r.after)try{r.after(el)}catch(e){console.error(e)}
 reveal(el);
}
function refresh(){const c=cur();const app=$('#app');const el=app.lastElementChild;const st=el&&el.querySelector('.scroll');const y=st?st.scrollTop:0;
 const fn=V[c.v];const r=fn(c.p)||{};el.innerHTML=typeof r==='string'?r:r.html;bindCommon(el);if(r.after)try{r.after(el)}catch(e){console.error(e)}
 const s2=el.querySelector('.scroll');if(s2)s2.scrollTop=y;$$('.rv',el).forEach(x=>x.classList.add('shown'))}
function bindCommon(el){
 $$('[data-back]',el).forEach(b=>b.onclick=back);
 $$('[data-go]',el).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=b.dataset.p?JSON.parse(b.dataset.p):{};go(b.dataset.go,p)}));
 $$('[data-tab]',el).forEach(b=>b.onclick=()=>tab(b.dataset.tab));
 $$('.ripple,.btn,.chip,.navb',el).forEach(b=>b.addEventListener('pointerdown',ripple));
}
function ripple(e){const b=e.currentTarget;const r=b.getBoundingClientRect();const s=document.createElement('span');s.className='rp';const d=Math.max(r.width,r.height)*1.6;s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)}
function reveal(el){
 const items=$$('.rv',el);if(!('IntersectionObserver' in window)){items.forEach(x=>x.classList.add('shown'));return}
 const root=el.querySelector('.scroll')||null;
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('shown');io.unobserve(en.target)}}),{root,threshold:.08});
 items.forEach((x,i)=>{x.style.transitionDelay=Math.min(i%6*55,300)+'ms';io.observe(x)});
}

/* ---------- ui pieces ---------- */
function toast(t,ic='check'){const el=$('#toast');el.innerHTML=`${I(ic)}<span>${esc(t)}</span>`;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(M.tt);M.tt=setTimeout(()=>el.classList.remove('show'),2300)}
let sheetT=null;
function sheet(html,opt={}){
 clearTimeout(sheetT);const r=$('#sheet-root');
 r.innerHTML=`<div class="sh-bg"></div><div class="sheet ${opt.cls||''}"><div class="sh-grab"></div>${html}</div>`;
 r.classList.add('open');requestAnimationFrame(()=>r.classList.add('on'));
 $('.sh-bg',r).onclick=closeSheet;$$('[data-close]',r).forEach(b=>b.onclick=closeSheet);
 $$('.btn,.chip',r).forEach(b=>b.addEventListener('pointerdown',ripple));
 if(opt.after)opt.after($('.sheet',r));
}
function closeSheet(){const r=$('#sheet-root');r.classList.remove('on');clearTimeout(sheetT);sheetT=setTimeout(()=>{r.classList.remove('open');r.innerHTML=''},320)}
function confirmBox(t,sub,ok,cb,danger){sheet(`<div class="cf"><div class="cf-ic ${danger?'dg':''}">${I(danger?'trash':'info')}</div><h3>${esc(t)}</h3><p>${esc(sub||'')}</p><div class="row2"><button class="btn ghost" data-close>رجوع</button><button class="btn ${danger?'danger':'pri'}" id="cfok">${esc(ok)}</button></div></div>`,{after:s=>$('#cfok',s).onclick=()=>{closeSheet();cb()}})}
function hdr(title,opt={}){return `<header class="hd ${opt.cls||''}">${opt.noback?'<span class="hd-sp"></span>':`<button class="ib" data-back>${I('back')}</button>`}<h2>${esc(title)}</h2>${opt.right||'<span class="hd-sp"></span>'}</header>`}
function stars(r){let s='';for(let i=1;i<=5;i++)s+=`<i class="st ${i<=Math.round(r)?'on':''}">${I('star')}</i>`;return `<span class="stars">${s}</span>`}
function countUp(el){$$('[data-count]',el).forEach(n=>{const to=+n.dataset.count;const t0=performance.now();const d=900;const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d));const e=1-Math.pow(1-k,3);n.textContent=nf(to*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
function burst(x,y,n=26){const cv=$('#fx');if(!cv)return;const ph=$('#phone').getBoundingClientRect();cv.width=ph.width;cv.height=ph.height;const ctx=cv.getContext('2d');
 const cols=['#3fa66b','#9fe2bf','#c9a25b','#f2c6b4','#ffffff','#0e3b26'];
 const ps=[...Array(n)].map(()=>({x:x-ph.left,y:y-ph.top,vx:(Math.random()-.5)*9,vy:-Math.random()*9-3,r:Math.random()*4+2.5,c:cols[Math.random()*cols.length|0],a:1,rot:Math.random()*6,leaf:Math.random()<.5}));
 let fr=0;const step=()=>{ctx.clearRect(0,0,cv.width,cv.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.32;p.a-=.013;p.rot+=.15;ctx.save();ctx.globalAlpha=Math.max(0,p.a);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;if(p.leaf){ctx.beginPath();ctx.ellipse(0,0,p.r*1.6,p.r*.7,0,0,7);ctx.fill()}else ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.4);ctx.restore()});if(++fr<110)requestAnimationFrame(step);else ctx.clearRect(0,0,cv.width,cv.height)};step()}
function flyTo(img,target){const t=$(target);if(!img||!t)return;const a=img.getBoundingClientRect(),b=t.getBoundingClientRect(),ph=$('#phone').getBoundingClientRect();
 const c=img.cloneNode();c.className='fly';c.style.cssText=`left:${a.left-ph.left}px;top:${a.top-ph.top}px;width:${a.width}px;height:${a.height}px`;$('#phone').appendChild(c);
 requestAnimationFrame(()=>{c.style.transform=`translate(${b.left-a.left+b.width/2-a.width/2}px,${b.top-a.top+b.height/2-a.height/2}px) scale(.12) rotate(25deg)`;c.style.opacity='.6'});
 setTimeout(()=>{c.remove();t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump')},720)}
function tilt(el){$$('.tilt',el).forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(600px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(0)`;c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%')});c.addEventListener('pointerleave',()=>c.style.transform='')})}
function notify(to,title,body,ic){S.notifs.unshift({id:uid('N'),to,title,body,ic:ic||'bell',t:Date.now(),read:false});save();updSwitch()}

/* ---------- mode switch ---------- */
function setMode(m){if(M.mode===m)return;M.mode=m;$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));updSwitch();const ph=$('#phone');ph.classList.remove('swa');void ph.offsetWidth;ph.classList.add('swa');ph.dataset.mode=m;render('t')}
function updSwitch(){const sw=$('#switch');if(!sw)return;const on=$('button.on',sw);const pill=$('.pill',sw);if(on&&pill){pill.style.width=on.offsetWidth+'px';pill.style.transform=`translateX(${on.offsetLeft}px)`}
 const dot=$('.dot',sw);const n=M.mode==='c'?S.notifs.filter(x=>x.to==='a'&&!x.read).length:S.notifs.filter(x=>x.to==='c'&&!x.read).length;if(dot){dot.textContent=n||'';dot.classList.toggle('show',n>0)}}
