/* Nanaah demo — customer app */
const OST=['تم استلام الطلب','قيد التجهيز','مع المندوب','تم التوصيل'];
const OSTI=['check','box','truck','gift'];
const BST={confirmed:'محجوز',out:'عند العميلة',returned:'تم الإرجاع',cancel:'ملغي'};
const img=(f,pos,cls='')=>`<img class="${cls}" src="${String(f).startsWith('data:')?f:'img/'+f}" style="object-position:${pos||'50% 50%'}" alt="" loading="lazy" draggable="false">`;
const cartCount=()=>S.cart.reduce((a,i)=>a+i.q,0);
function cnav(act){const n=cartCount();const it=[['home','home','الرئيسية'],['cats','grid','الأقسام'],['rentals','drum','التأجير'],['cart','bag','السلة'],['profile','user','حسابي']];
 return `<nav class="bnav">${it.map(([v,ic,t])=>`<button class="navb ${act===v?'on':''}" data-tab="${v}" ${v==='cart'?'id="cartbtn"':''}>${I(ic)}<span>${t}</span>${v==='cart'&&n?`<b class="bdg">${n}</b>`:''}</button>`).join('')}<i class="nav-ind"></i></nav>`}
function placeInd(el){const on=$('.bnav .on',el),ind=$('.nav-ind',el);if(on&&ind){ind.style.width=on.offsetWidth+'px';ind.style.transform=`translateX(${on.offsetLeft}px)`}}
function pcard(p,i){const fav=S.favs.includes(p.id);const off=p.old?Math.round((1-p.price/p.old)*100):0;
 return `<div class="pc rv tilt" data-go="prod" data-p='{"id":"${p.id}"}'>
  <div class="pc-im">${img(p.img,p.pos)}${off?`<b class="off">-${off}%</b>`:''}<button class="fav ${fav?'on':''}" data-fav="${p.id}">${I('heart')}</button><i class="glare"></i></div>
  <div class="pc-b"><span class="pc-c">${esc(catOf(p.cat).n)}</span><h4>${esc(p.name)}</h4>
  <div class="pc-f"><span class="pr">${qr(p.price)}</span>${p.old?`<s>${nf(p.old)}</s>`:''}<button class="add" data-add="${p.id}">${I('plus')}</button></div></div></div>`}
function bindCards(el){
 $$('[data-fav]',el).forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.fav;const k=S.favs.indexOf(id);if(k>=0)S.favs.splice(k,1);else{S.favs.push(id);const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,12)}b.classList.toggle('on');save()});
 $$('[data-add]',el).forEach(b=>b.onclick=e=>{e.stopPropagation();const p=S.products.find(x=>x.id===b.dataset.add);addCart(p,1,p.opts?p.opts.v[0]:'');flyTo(b.closest('.pc').querySelector('img'),'#cartbtn');setTimeout(()=>{const n=$('#cartbtn .bdg');if(n)n.textContent=cartCount();else if($('#cartbtn'))$('#cartbtn').insertAdjacentHTML('beforeend',`<b class="bdg">${cartCount()}</b>`)},700);toast('اتضاف للسلة','bag')});
 tilt(el);
}
function addCart(p,q,opt){const ex=S.cart.find(i=>i.id===p.id&&i.opt===opt&&!i.rent);if(ex)ex.q+=q;else S.cart.push({id:p.id,q,opt});save()}

V.splash=()=>({html:`<div class="splash"><canvas class="smoke"></canvas><div class="sp-in"><div class="sp-logo"><img src="img/logo_round.png" alt=""><i class="ring"></i><i class="ring r2"></i></div><h1>نعناعة للتجارة</h1><p>كل مستلزمات السيدات في مكان واحد</p><div class="sp-bar"><i></i></div></div></div>`,
 after(el){smoke($('.smoke',el));setTimeout(()=>{if(cur().v==='splash')go(S.user?'home':'onb',{},{reset:true,dir:'t'})},2600)}});

V.onb=p=>{const sl=[
 {img:'toub.jpg',pos:'50% 30%',t:'تياب وفساتين وعطور',s:'كل احتياجاتك من مستلزمات السيدات السودانية في الدوحة، بين إيديكِ'},
 {img:'drum.jpg',pos:'50% 40%',t:'تأجير بالحجز',s:'احجزي التوب أو الدلوكة أو طقم الجرتق بتاريخ مناسبتك، وشوفي الأيام المتاحة'},
 {img:'bakhoor.jpg',pos:'50% 40%',t:'توصيل لكل الدوحة',s:'من فريج كليب لحد بابك، وتابعي طلبك خطوة بخطوة'}];
 const i=p.i||0,s=sl[i];
 return {html:`<div class="onb"><div class="onb-im">${sl.map((x,k)=>`<div class="ob-sl ${k===i?'on':''}">${img(x.img,x.pos)}</div>`).join('')}<i class="onb-fade"></i></div>
 <button class="skip" id="skip">تخطي</button>
 <div class="onb-c"><img class="onb-mk" src="img/n_white.png" alt=""><h2 class="kt">${s.t}</h2><p>${s.s}</p>
 <div class="dots">${sl.map((x,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
 <button class="btn pri big" id="nx">${i<2?'التالي':'ابدئي التسوق'} ${I('chev')}</button></div></div>`,
 after(el){$('#nx',el).onclick=()=>i<2?go('onb',{i:i+1},{replace:true}):go('login',{},{replace:true});$('#skip',el).onclick=()=>go('login',{},{replace:true})}}};

V.login=()=>({html:`<div class="login"><div class="lg-top">${img('glow.jpg','50% 40%')}<i class="lg-fade"></i><img class="lg-logo" src="img/logo_round.png" alt=""></div>
 <div class="lg-c"><h2 class="kt">أهلاً بيكِ في نعناعة</h2><p class="mut">سجّلي برقم جوالك القطري</p>
 <label class="fld ph"><span class="cc">🇶🇦 +974</span><input id="ph" inputmode="numeric" maxlength="9" placeholder="5512 3344" value=""></label>
 <button class="btn pri big" id="snd">إرسال كود التحقق</button>
 <div class="or"><span>أو</span></div>
 <button class="btn ghost big" id="guest">تصفّح كزائرة</button>
 <p class="tiny">بالمتابعة توافقين على الشروط وسياسة الخصوصية</p></div></div>`,
 after(el){const ph=$('#ph',el);ph.oninput=()=>{let v=ph.value.replace(/\D/g,'').slice(0,8);ph.value=v.length>4?v.slice(0,4)+' '+v.slice(4):v};
  $('#snd',el).onclick=()=>{if(ph.value.replace(/\D/g,'').length<8){ph.parentElement.classList.add('err');toast('اكتبي رقم من 8 أرقام','info');setTimeout(()=>ph.parentElement.classList.remove('err'),600);return}go('otp',{ph:'+974 '+ph.value})};
  $('#guest',el).onclick=()=>{S.user={n:'زائرة',ph:'',guest:true,addr:null};save();go('home',{},{reset:true,dir:'t'})}}});

V.otp=p=>({html:`<div class="otpv">${hdr('')}<div class="otp-c"><div class="otp-ic">${I('shield')}</div><h2 class="kt">كود التحقق</h2><p class="mut">بعتنا كود من 4 أرقام على<br><b dir="ltr">${esc(p.ph)}</b></p>
 <div class="otp">${[0,1,2,3].map(i=>`<input maxlength="1" inputmode="numeric" data-i="${i}">`).join('')}</div>
 <p class="hint">في النسخة التجريبية الكود هو <b>1234</b></p><button class="btn pri big" id="ok">تأكيد</button><button class="lnk" id="auto">املئي الكود تلقائياً</button></div></div>`,
 after(el){const ins=$$('.otp input',el);ins.forEach((n,i)=>{n.oninput=()=>{n.value=n.value.replace(/\D/g,'');if(n.value&&ins[i+1])ins[i+1].focus();n.classList.toggle('f',!!n.value)};n.onkeydown=e=>{if(e.key==='Backspace'&&!n.value&&ins[i-1])ins[i-1].focus()}});
  const done=()=>{const v=ins.map(x=>x.value).join('');if(v!=='1234'){$('.otp',el).classList.add('shake');setTimeout(()=>$('.otp',el).classList.remove('shake'),500);toast('الكود غلط، جربي 1234','info');return}
   S.user={n:'',ph:p.ph,addr:null};save();sheet(`<div class="pad"><h3 class="kt">اسمك إيه؟</h3><p class="mut">عشان نناديكِ بيه في الطلبات</p><label class="fld"><input id="nm" placeholder="مثلاً: نسرين" value="نسرين"></label><button class="btn pri big" id="sv">يلا نبدأ</button></div>`,{after:s=>$('#sv',s).onclick=()=>{S.user.n=$('#nm',s).value.trim()||'عميلة نعناعة';save();closeSheet();go('home',{},{reset:true,dir:'t'});setTimeout(()=>toast('أهلاً '+S.user.n+' 🌿','spark'),500)}})};
  $('#ok',el).onclick=done;$('#auto',el).onclick=async()=>{for(let i=0;i<4;i++){ins[i].value=String(i+1);ins[i].classList.add('f');await wait(140)}done()};setTimeout(()=>ins[0].focus(),400)}});

V.home=()=>{const u=S.user||{};const hr=new Date().getHours();const gr=hr<12?'صباح الخير':'مساء الخير';
 const best=[...S.products].sort((a,b)=>b.sold-a.sold).slice(0,6);const deals=S.products.filter(p=>p.old).slice(0,6);
 const nn=S.notifs.filter(n=>n.to==='c'&&!n.read).length;
 const stories=[['jirtig','جرتق'],['toub','تياب جديدة'],['rehaa','بخور'],['korean','كوري'],['acc','اكسسوار'],['makeup','مكياج']];
 return {html:`<div class="scroll">
 <section class="hero-top"><div class="aur"><i></i><i></i><i></i></div>
  <div class="ht-row"><div><span class="gr">${gr} ${u.n&&!u.guest?esc(u.n):''} 🌿</span><h1 class="kt">وش محتاجة النهارده؟</h1></div>
  <button class="ib glass" data-go="notifs">${I('bell')}${nn?`<b class="bdg">${nn}</b>`:''}</button></div>
  <button class="srch glass" data-go="search">${I('search')}<span>ابحثي عن عطر، توب، بخور…</span>${I('filter','mut')}</button>
  <div class="deliv">${I('pin')}<span>التوصيل إلى <b>${esc((u.addr&&u.addr.z)||'الدوحة')}</b></span><span class="open"><i></i>مفتوح الآن · ${S.settings.hours}</span></div>
 </section>
 <div class="stories">${stories.map(([c,t],i)=>`<button class="story rv" data-go="cat" data-p='{"c":"${c}"}'><span class="st-r">${img(catOf(c).img,'50% 50%')}</span><em>${t}</em></button>`).join('')}</div>
 <section class="banners"><div class="bn-track" id="bnt">${S.banners.map((b,i)=>`<div class="bn" data-go="${b.go}" data-p='${JSON.stringify(b.p)}'>${img(b.img,b.pos)}<i class="bn-sh"></i><div class="bn-t"><span class="bn-k">${I('spark')} عرض نعناعة</span><h3 class="kt">${b.t}</h3><p>${b.s}</p><b class="bn-cta">تسوقي الآن ${I('chev')}</b></div></div>`).join('')}</div><div class="bn-dots">${S.banners.map((b,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></section>
 <div class="sec-h rv"><h3 class="kt">الأقسام</h3><button class="lnk" data-tab="cats">عرض الكل</button></div>
 <div class="bento">${['perfume','rehaa','toub','jirtig','korean'].map((c,i)=>`<button class="bt bt${i} rv" data-go="cat" data-p='{"c":"${c}"}'>${img(catOf(c).img,'50% 45%')}<i class="bt-sh"></i><span>${catOf(c).n}</span></button>`).join('')}</div>
 <div class="rent-cta rv" data-tab="rentals">${img('drum.jpg','50% 45%')}<i class="rc-sh"></i><div><span class="tg">${I('cal')} جديد</span><h3 class="kt">تأجير للمناسبات</h3><p>توب العروس، الدلوكة، طقم الجرتق والفساتين، احجزي بتاريخك</p></div><b class="arrow">${I('chev')}</b></div>
 <div class="sec-h rv"><h3 class="kt">الأكثر طلباً 🔥</h3><button class="lnk" data-go="cat" data-p='{"c":"all"}'>عرض الكل</button></div>
 <div class="hs">${best.map(pcard).join('')}</div>
 <div class="sec-h rv"><h3 class="kt">عروض وخصومات</h3><span class="timer" id="tmr">${I('clock')}<b>--:--:--</b></span></div>
 <div class="grid2">${deals.map(pcard).join('')}</div>
 <div class="trust rv"><div>${I('truck')}<b>توصيل سريع</b><span>لكل مناطق الدوحة</span></div><div>${I('shield')}<b>منتجات أصلية</b><span>مضمونة 100%</span></div><div>${I('wa')}<b>تواصل مباشر</b><span>واتساب المحل</span></div></div>
 <div class="foot-sp"></div></div>${cnav('home')}`,
 after(el){bindCards(el);placeInd(el);
  const tr=$('#bnt',el);let k=0;const dots=$$('.bn-dots i',el);const goTo=i=>{k=(i+S.banners.length)%S.banners.length;tr.style.transform=`translateX(${k*100}%)`;dots.forEach((d,j)=>d.classList.toggle('on',j===k));$$('.bn',el).forEach((b,j)=>b.classList.toggle('act',j===k))};goTo(0);
  clearInterval(M.bnI);M.bnI=setInterval(()=>{if(!document.body.contains(tr)){clearInterval(M.bnI);return}goTo(k+1)},4200);
  let sx=null;tr.addEventListener('pointerdown',e=>sx=e.clientX);tr.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;if(Math.abs(d)>40){goTo(k+(d>0?1:-1));clearInterval(M.bnI)}sx=null});
  const end=new Date();end.setHours(23,59,59,0);const tm=$('#tmr b',el);clearInterval(M.tmI);M.tmI=setInterval(()=>{if(!document.body.contains(tm)){clearInterval(M.tmI);return}let s=Math.max(0,(end-Date.now())/1000|0);tm.textContent=[s/3600|0,(s%3600)/60|0,s%60].map(x=>String(x).padStart(2,'0')).join(':')},1000);
  const sc=$('.scroll',el),ht=$('.hero-top',el);sc.addEventListener('scroll',()=>{ht.style.setProperty('--y',Math.min(sc.scrollTop,200)+'px')},{passive:true})}}};

V.cats=()=>({html:`${hdr('الأقسام',{noback:true})}<div class="scroll"><div class="catg">${CATS.map(c=>{const n=S.products.filter(p=>p.cat===c.id&&p.on).length;return `<button class="cg rv tilt" data-go="cat" data-p='{"c":"${c.id}"}'>${img(c.img,'50% 50%')}<i class="cg-sh"></i><span><b>${c.n}</b><em>${n} منتج</em></span><i class="glare"></i></button>`}).join('')}
 <button class="cg rv tilt rent" data-tab="rentals">${img('drum.jpg','50% 45%')}<i class="cg-sh"></i><span><b>تأجير</b><em>${S.rentals.length} أصناف</em></span></button></div><div class="foot-sp"></div></div>${cnav('cats')}`,
 after(el){placeInd(el);tilt(el)}});

V.cat=p=>{const all=p.c==='all';const c=all?{n:'كل المنتجات',img:'glow.jpg'}:catOf(p.c);const sort=M.tmp.sort||'pop';
 let list=S.products.filter(x=>x.on&&(all||x.cat===p.c));list.sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:b.sold-a.sold);
 return {html:`<div class="scroll"><div class="cat-hero">${img(c.img,'50% 45%')}<i class="ch-sh"></i><button class="ib glass abs" data-back>${I('back')}</button><div><h1 class="kt">${c.n}</h1><p>${list.length} منتج · توصيل لكل الدوحة</p></div></div>
 <div class="chips">${[['pop','الأكثر طلباً'],['low','السعر: الأقل'],['high','السعر: الأعلى']].map(([k,t])=>`<button class="chip ${sort===k?'on':''}" data-s="${k}">${t}</button>`).join('')}</div>
 <div class="grid2">${list.map(pcard).join('')||'<p class="empty">لا توجد منتجات</p>'}</div><div class="foot-sp"></div></div>${cnav('cats')}`,
 after(el){bindCards(el);placeInd(el);$$('[data-s]',el).forEach(b=>b.onclick=()=>{M.tmp.sort=b.dataset.s;refresh()})}}};

V.search=p=>{const q=(M.tmp.q||'').trim();const res=q?S.products.filter(x=>x.on&&(x.name+catOf(x.cat).n+x.desc).includes(q)):[];
 return {html:`<header class="hd">${`<button class="ib" data-back>${I('back')}</button>`}<label class="fld srch-in">${I('search')}<input id="q" placeholder="ابحثي…" value="${esc(q)}"></label></header>
 <div class="scroll">${q?`<p class="mut pad-x">${res.length} نتيجة لـ «${esc(q)}»</p><div class="grid2">${res.map(pcard).join('')}</div>`:`<div class="pad-x"><h4 class="kt">عمليات بحث شائعة</h4><div class="chips wrap">${['بخور','توب','دهن عود','جرتق','كوري','دلوكة','فستان','حنة'].map(t=>`<button class="chip" data-q="${t}">${t}</button>`).join('')}</div></div>`}<div class="foot-sp"></div></div>`,
 after(el){bindCards(el);const i=$('#q',el);let t;i.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{M.tmp.q=i.value;refresh();const n=$('#q');n.focus();n.setSelectionRange(n.value.length,n.value.length)},350)};$$('[data-q]',el).forEach(b=>b.onclick=()=>{M.tmp.q=b.dataset.q;refresh()});if(!q)setTimeout(()=>i.focus(),350)}}};

V.prod=p=>{const x=S.products.find(y=>y.id===p.id);if(!x)return '';const fav=S.favs.includes(x.id);const sel=M.tmp.opt&&M.tmp.opt[x.id]||(x.opts?x.opts.v[0]:'');
 const rel=S.products.filter(y=>y.cat===x.cat&&y.id!==x.id).concat(S.products.filter(y=>y.cat!==x.cat)).slice(0,5);const off=x.old?Math.round((1-x.price/x.old)*100):0;
 return {html:`<div class="scroll pd"><div class="pd-im" id="pdim"><div class="zoom">${img(x.img,x.pos)}</div><i class="pd-sh"></i>
  <button class="ib glass abs" data-back>${I('back')}</button><button class="ib glass abs l fav2 ${fav?'on':''}" id="fv">${I('heart')}</button>
  <div class="thumbs">${[x.pos,'30% 30%','70% 70%'].map((q,i)=>`<button class="${i?'':'on'}" data-pos="${q}">${img(x.img,q)}</button>`).join('')}</div></div>
 <div class="pd-c"><div class="pd-top"><span class="pc-c">${esc(catOf(x.cat).n)}</span>${x.stock<8?`<span class="low">${I('info')} باقي ${x.stock} بس</span>`:'<span class="ok">متوفر</span>'}</div>
  <h1 class="kt">${esc(x.name)}</h1><div class="rat">${stars(x.rating)}<b>${x.rating}</b><span>· اتباع منه ${x.sold} قطعة</span></div>
  <div class="pd-pr"><span class="pr big">${qr(x.price)}</span>${x.old?`<s>${nf(x.old)} ر.ق</s><b class="off">وفّري ${off}%</b>`:''}</div>
  <p class="desc">${esc(x.desc)}</p>
  ${x.opts?`<h4 class="kt">${x.opts.n}</h4><div class="chips wrap">${x.opts.v.map(v=>`<button class="chip ${v===sel?'on':''}" data-o="${esc(v)}">${esc(v)}</button>`).join('')}</div>`:''}
  <div class="feat"><div>${I('truck')}<span>توصيل نفس اليوم داخل الدوحة للطلبات قبل 6 م</span></div><div>${I('gift')}<span>تغليف هدية مجاني عند الطلب</span></div><div>${I('wa')}<span>عندك سؤال؟ كلمينا واتساب ${esc(S.settings.wa)}</span></div></div>
  <h4 class="kt">ممكن يعجبك كمان</h4><div class="hs">${rel.map(pcard).join('')}</div><div class="foot-sp lg"></div></div></div>
 <div class="buybar"><div class="qty"><button id="qm">${I('minus')}</button><b id="qv">1</b><button id="qp">${I('plus')}</button></div><button class="btn pri big shine" id="buy">${I('bag')} أضيفي للسلة · <span id="tot">${qrt(x.price)}</span></button></div>
 <div class="mini-cart" id="cartbtn">${I('bag')}${cartCount()?`<b class="bdg">${cartCount()}</b>`:''}</div>`,
 after(el){let q=1;const up=()=>{$('#qv',el).textContent=q;$('#tot',el).textContent=qrt(x.price*q)};$('#qm',el).onclick=()=>{q=Math.max(1,q-1);up()};$('#qp',el).onclick=()=>{q=Math.min(x.stock,q+1);up()};
  $$('[data-o]',el).forEach(b=>b.onclick=()=>{M.tmp.opt=M.tmp.opt||{};M.tmp.opt[x.id]=b.dataset.o;$$('[data-o]',el).forEach(z=>z.classList.toggle('on',z===b))});
  $$('[data-pos]',el).forEach(b=>b.onclick=()=>{$('.zoom img',el).style.objectPosition=b.dataset.pos;$$('[data-pos]',el).forEach(z=>z.classList.toggle('on',z===b))});
  $('#fv',el).onclick=e=>{const k=S.favs.indexOf(x.id);if(k>=0)S.favs.splice(k,1);else{S.favs.push(x.id);burst(e.clientX,e.clientY,14)}e.currentTarget.classList.toggle('on');save()};
  $('#buy',el).onclick=()=>{const o=M.tmp.opt&&M.tmp.opt[x.id]||(x.opts?x.opts.v[0]:'');addCart(x,q,o);flyTo($('.zoom img',el),'#cartbtn');setTimeout(()=>{const c=$('#cartbtn',el);c.innerHTML=I('bag')+`<b class="bdg">${cartCount()}</b>`},700);toast('اتضاف '+q+' للسلة','bag');$('#cartbtn',el).onclick=()=>tab('cart')};
  $('#cartbtn',el).onclick=()=>tab('cart');
  const z=$('#pdim',el),zi=$('.zoom',el);z.addEventListener('pointermove',e=>{if(e.target.closest('button'))return;const r=z.getBoundingClientRect();zi.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;zi.classList.add('z')});z.addEventListener('pointerleave',()=>zi.classList.remove('z'));
  const sc=$('.scroll',el);sc.addEventListener('scroll',()=>{zi.style.translate=`0 ${sc.scrollTop*.35}px`},{passive:true});bindCards(el)}}};

/* ---------- rentals ---------- */
function bookedDays(rid,exceptId){const m={};S.bookings.filter(b=>b.rid===rid&&b.st!=='cancel'&&b.st!=='returned'&&b.id!==exceptId).forEach(b=>{for(let i=0;i<b.days;i++){const k=dkey(addD(b.from,i));m[k]=(m[k]||0)+1}});return m}
V.rentals=()=>({html:`${hdr('التأجير للمناسبات',{noback:true})}<div class="scroll"><p class="mut pad-x">اختاري الصنف، وحددي يوم مناسبتك، والباقي علينا. الإيجار باليوم ومبلغ تأمين بيرجع لك عند الإرجاع.</p>
 ${S.rentals.map(r=>`<div class="rcard rv tilt" data-go="rent" data-p='{"id":"${r.id}"}'>${img(r.img,r.pos)}<i class="rcd-sh"></i><div class="rcd-c"><h3 class="kt">${esc(r.name)}</h3><p>${esc(r.desc)}</p><div class="rcd-f"><span><b>${qr(r.day)}</b> / اليوم</span><span class="dep">تأمين ${nf(r.deposit)} ر.ق</span><button class="btn pri sm">احجزي ${I('cal')}</button></div></div><i class="glare"></i></div>`).join('')}
 <div class="foot-sp"></div></div>${cnav('rentals')}`,after(el){placeInd(el);tilt(el)}});
V.rent=p=>{const r=S.rentals.find(x=>x.id===p.id);const st=M.tmp.rent||(M.tmp.rent={id:r.id,from:null,days:1,mo:0,deliver:true});if(st.id!==r.id){Object.assign(st,{id:r.id,from:null,days:1,mo:0})}
 const bd=bookedDays(r.id);const base=new Date();base.setDate(1);base.setMonth(base.getMonth()+st.mo);const y=base.getFullYear(),m=base.getMonth();const first=new Date(y,m,1).getDay();const nd=new Date(y,m+1,0).getDate();const today=dkey(new Date());
 const selSet=new Set();if(st.from)for(let i=0;i<st.days;i++)selSet.add(dkey(addD(st.from,i)));
 let conflict=false;selSet.forEach(k=>{if((bd[k]||0)>=r.qty)conflict=true});
 let cells='';for(let i=0;i<first;i++)cells+='<i></i>';for(let d=1;d<=nd;d++){const k=dkey(new Date(y,m,d));const full=(bd[k]||0)>=r.qty;const past=k<today;const few=!full&&bd[k]>0;cells+=`<button class="dy ${past?'past':''} ${full?'full':''} ${few?'few':''} ${selSet.has(k)?'sel':''} ${k===today?'tdy':''}" data-d="${k}" ${past||full?'disabled':''}>${d}</button>`}
 const fee=st.deliver?20:0;const rent=r.day*st.days;
 return {html:`<div class="scroll"><div class="cat-hero sm">${img(r.img,r.pos)}<i class="ch-sh"></i><button class="ib glass abs" data-back>${I('back')}</button><div><h1 class="kt">${esc(r.name)}</h1><p>${qrt(r.day)} لليوم · متاح ${r.qty} قطع</p></div></div>
 <div class="pad-x"><div class="calc rv"><div class="cal-h"><button class="ib" id="pm">${I('back')}</button><b class="kt">${AR_M[m]} ${y}</b><button class="ib" id="nm">${I('chev')}</button></div>
 <div class="wk">${['ح','ن','ث','ر','خ','ج','س'].map(x=>`<span>${x}</span>`).join('')}</div><div class="days">${cells}</div>
 <div class="lgd"><span><i class="a"></i>متاح</span><span><i class="f"></i>قرب يخلص</span><span><i class="x"></i>محجوز بالكامل</span></div></div>
 <h4 class="kt">مدة الإيجار</h4><div class="chips">${[1,2,3,5,7].map(d=>`<button class="chip ${st.days===d?'on':''}" data-days="${d}">${d===1?'يوم':d===2?'يومين':d+' أيام'}</button>`).join('')}</div>
 <h4 class="kt">الاستلام</h4><div class="seg"><button class="${st.deliver?'on':''}" data-dl="1">${I('truck')} توصيل (20 ر.ق)</button><button class="${st.deliver?'':'on'}" data-dl="0">${I('pin')} من المحل، فريج كليب</button></div>
 <div class="sum rv">${st.from?`<div><span>من</span><b>${fdate(st.from)}</b></div><div><span>الإرجاع</span><b>${fdate(addD(st.from,st.days))}</b></div>`:'<p class="mut">اختاري يوم البداية من التقويم</p>'}
  <div><span>الإيجار (${st.days} × ${nf(r.day)})</span><b>${qrt(rent)}</b></div><div><span>التوصيل</span><b>${fee?qrt(fee):'مجاناً'}</b></div><div><span>تأمين مسترد</span><b>${qrt(r.deposit)}</b></div><div class="tt"><span>الإجمالي الآن</span><b>${qrt(rent+fee+r.deposit)}</b></div></div>
 ${conflict?`<p class="warn">${I('info')} في يوم من الأيام اللي اخترتيها محجوز بالكامل، غيّري التاريخ أو المدة</p>`:''}
 <div class="foot-sp lg"></div></div></div>
 <div class="buybar"><button class="btn pri big shine" id="bk" ${!st.from||conflict?'disabled':''}>${I('cal')} تأكيد الحجز</button></div>`,
 after(el){$$('.dy[data-d]',el).forEach(b=>b.onclick=()=>{st.from=b.dataset.d;refresh()});$('#pm',el).onclick=()=>{if(st.mo>0){st.mo--;refresh()}};$('#nm',el).onclick=()=>{if(st.mo<3){st.mo++;refresh()}};
  $$('[data-days]',el).forEach(b=>b.onclick=()=>{st.days=+b.dataset.days;refresh()});$$('[data-dl]',el).forEach(b=>b.onclick=()=>{st.deliver=b.dataset.dl==='1';refresh()});
  $('#bk',el).onclick=()=>{if(!st.from)return;payRent(r,st,rent+fee+r.deposit)}}}};
function payRent(r,st,total){sheet(`<div class="pad"><h3 class="kt">الدفع</h3><p class="mut">${esc(r.name)} · ${fdate(st.from)}</p>${payOpts('cod')}<button class="btn pri big shine" id="pay">ادفعي ${qrt(total)}</button></div>`,{after:s=>{bindPay(s);$('#pay',s).onclick=async()=>{const b=$('#pay',s);b.innerHTML='<i class="spin"></i>';await wait(1100);
 const bk={id:'BK-'+(210+S.bookings.length),rid:r.id,cust:(S.user&&S.user.n)||'عميلة',from:st.from,days:st.days,st:'confirmed',t:Date.now(),mine:true,deliver:st.deliver,total,pay:M.tmp.pay||'cod'};S.bookings.unshift(bk);
 notify('a','حجز جديد '+bk.id,`${bk.cust} حجزت ${r.name} يوم ${fshort(st.from)}`,'cal');notify('c','تم تأكيد حجزك ✨',`${r.name} محجوز لكِ يوم ${fdate(st.from)}`,'cal');save();closeSheet();M.tmp.rent=null;go('done',{kind:'bk',id:bk.id},{replace:true})}}})}
function payOpts(def){M.tmp.pay=def;const o=[['cod','cash','الدفع عند الاستلام','كاش أو بطاقة مع المندوب'],['card','card','بطاقة بنكية','فيزا، ماستركارد، NAPS'],['apple','apple','Apple Pay','دفع سريع وآمن']].filter(x=>S.settings[x[0]]!==false);
 return `<div class="pays">${o.map(([k,ic,t,s])=>`<button class="pay ${k===def?'on':''}" data-pay="${k}">${I(ic)}<span><b>${t}</b><em>${s}</em></span><i class="rad"></i></button>`).join('')}</div>`}
function bindPay(s){$$('[data-pay]',s).forEach(b=>b.onclick=()=>{M.tmp.pay=b.dataset.pay;$$('[data-pay]',s).forEach(z=>z.classList.toggle('on',z===b))})}

/* ---------- cart / checkout ---------- */
function cartCalc(){const items=S.cart.map(i=>({...i,p:S.products.find(x=>x.id===i.id)})).filter(i=>i.p);const sub=items.reduce((a,i)=>a+i.p.price*i.q,0);
 const cp=S.coupons.find(c=>c.on&&c.code===(M.tmp.coupon||''));const disc=cp?Math.round(sub*cp.pct/100):0;const z=S.zones.find(x=>x.n===(M.tmp.zone||(S.user&&S.user.addr&&S.user.addr.z)||'السد'))||S.zones[1];
 const fee=sub-disc>=S.settings.minFree?0:z.fee;return {items,sub,disc,cp,z,fee,total:sub-disc+fee}}
V.cart=()=>{const c=cartCalc();const left=S.settings.minFree-(c.sub-c.disc);
 return {html:`${hdr('سلة التسوق',{noback:true,right:c.items.length?`<button class="ib" id="clr">${I('trash')}</button>`:''})}<div class="scroll">
 ${c.items.length?`<div class="free rv"><div><span>${left>0?`باقي <b>${qrt(left)}</b> وتاخدي التوصيل مجاناً 🎁`:'مبروك! التوصيل عليكِ مجاني 🎉'}</span></div><i><b style="width:${Math.min(100,(c.sub-c.disc)/S.settings.minFree*100)}%"></b></i></div>
 <div class="cl">${c.items.map((i,k)=>`<div class="ci rv" data-k="${k}"><div class="ci-im">${img(i.p.img,i.p.pos)}</div><div class="ci-b"><h4>${esc(i.p.name)}</h4>${i.opt?`<span class="opt">${esc(i.opt)}</span>`:''}<span class="pr">${qr(i.p.price*i.q)}</span></div>
  <div class="qty v"><button data-inc="${k}">${I('plus')}</button><b>${i.q}</b><button data-dec="${k}">${I(i.q>1?'minus':'trash')}</button></div></div>`).join('')}</div>
 <div class="pad-x"><div class="cpn ${c.cp?'ok':''}">${I('tag')}<input id="cp" placeholder="عندك كود خصم؟" value="${esc(M.tmp.coupon||'')}"><button class="btn sm ${c.cp?'ghost':'pri'}" id="ap">${c.cp?'تم ✓':'تطبيق'}</button></div><p class="tiny">جرّبي الكود NANAAH10</p>
 <div class="sum"><div><span>المنتجات</span><b>${qrt(c.sub)}</b></div>${c.disc?`<div class="gr"><span>خصم ${c.cp.code}</span><b>- ${qrt(c.disc)}</b></div>`:''}<div><span>التوصيل (${esc(c.z.n)})</span><b>${c.fee?qrt(c.fee):'مجاناً'}</b></div><div class="tt"><span>الإجمالي</span><b>${qrt(c.total)}</b></div></div></div>`
 :`<div class="emp"><div class="emp-ic">${I('bag')}</div><h3 class="kt">السلة فاضية</h3><p class="mut">ضيفي منتجاتك المفضلة وارجعي هنا</p><button class="btn pri" data-tab="home">ابدئي التسوق</button></div>`}
 <div class="foot-sp lg"></div></div>${c.items.length?`<div class="buybar up"><button class="btn pri big shine" id="co">متابعة الطلب · ${qrt(c.total)}</button></div>`:''}${cnav('cart')}`,
 after(el){placeInd(el);$$('[data-inc]',el).forEach(b=>b.onclick=()=>{S.cart[+b.dataset.inc].q++;save();refresh()});$$('[data-dec]',el).forEach(b=>b.onclick=()=>{const k=+b.dataset.dec;if(S.cart[k].q>1)S.cart[k].q--;else{S.cart.splice(k,1);toast('اتشال من السلة','trash')}save();refresh()});
  const ap=$('#ap',el);if(ap)ap.onclick=()=>{const v=$('#cp',el).value.trim().toUpperCase();if(S.coupons.find(x=>x.on&&x.code===v)){M.tmp.coupon=v;toast('اتطبق الخصم 🎉','tag');refresh();burst(innerWidth/2,innerHeight/2,20)}else{M.tmp.coupon='';toast('الكود مش صحيح','info');refresh()}};
  const clr=$('#clr',el);if(clr)clr.onclick=()=>confirmBox('تفضّي السلة؟','هتتشال كل المنتجات','فضّي',()=>{S.cart=[];save();refresh()},true);
  const co=$('#co',el);if(co)co.onclick=()=>go('checkout')}}};
V.checkout=()=>{const c=cartCalc();const u=S.user||{};const a=u.addr||{};
 return {html:`${hdr('إتمام الطلب')}<div class="scroll"><div class="pad-x">
 <div class="steps"><i class="on">1</i><b></b><i class="on">2</i><b class="h"></b><i>3</i></div>
 <h4 class="kt">${I('pin')} عنوان التوصيل</h4>
 <label class="fld lbl"><span>المنطقة</span><select id="z">${S.zones.map(z=>`<option ${z.n===c.z.n?'selected':''}>${z.n}</option>`).join('')}</select></label>
 <div class="row2"><label class="fld lbl"><span>رقم المبنى</span><input id="bl" inputmode="numeric" value="${esc(a.bl||'24')}"></label><label class="fld lbl"><span>الشارع</span><input id="sr" inputmode="numeric" value="${esc(a.sr||'870')}"></label></div>
 <label class="fld lbl"><span>ملاحظة للمندوب</span><input id="nt" value="${esc(a.nt||'')}" placeholder="مثلاً: جنب الجامع، اتصلي قبل ما توصلي"></label>
 <div class="map rv"><div class="mp-pin">${I('pin')}</div><span>${I('globe')} حددي موقعك على الخريطة</span></div>
 <h4 class="kt">${I('clock')} وقت التوصيل</h4><div class="chips">${['اليوم 4 – 7 م','اليوم 7 – 10 م','بكرة الصبح'].map((t,i)=>`<button class="chip ${i===(M.tmp.slot||0)?'on':''}" data-sl="${i}">${t}</button>`).join('')}</div>
 <h4 class="kt">${I('card')} طريقة الدفع</h4>${payOpts(M.tmp.pay||'cod')}
 <label class="chk"><input type="checkbox" id="gf"><i></i>تغليف هدية مجاني 🎁</label>
 <div class="sum"><div><span>المنتجات (${c.items.reduce((s,i)=>s+i.q,0)})</span><b>${qrt(c.sub)}</b></div>${c.disc?`<div class="gr"><span>الخصم</span><b>- ${qrt(c.disc)}</b></div>`:''}<div><span>التوصيل</span><b id="fee">${c.fee?qrt(c.fee):'مجاناً'}</b></div><div class="tt"><span>الإجمالي</span><b id="tt">${qrt(c.total)}</b></div></div>
 </div><div class="foot-sp lg"></div></div><div class="buybar"><button class="btn pri big shine" id="place">${I('check')} تأكيد الطلب · <span id="tt2">${qrt(c.total)}</span></button></div>`,
 after(el){bindPay(el);$('#z',el).onchange=e=>{M.tmp.zone=e.target.value;const c2=cartCalc();$('#fee',el).textContent=c2.fee?qrt(c2.fee):'مجاناً';$('#tt',el).textContent=$('#tt2',el).textContent=qrt(c2.total)};
  $$('[data-sl]',el).forEach(b=>b.onclick=()=>{M.tmp.slot=+b.dataset.sl;$$('[data-sl]',el).forEach(z=>z.classList.toggle('on',z===b))});
  $('#place',el).onclick=async()=>{const b=$('#place',el);b.style.pointerEvents='none';b.innerHTML='<i class="spin"></i> جاري تأكيد الطلب';
   if(M.tmp.pay!=='cod'){await wait(500);b.innerHTML=`<i class="spin"></i> ${M.tmp.pay==='apple'?'جاري الدفع بـ Apple Pay':'جاري الدفع بالبطاقة'}`}await wait(1100);
   const c2=cartCalc();const zone=$('#z',el).value;if(S.user){S.user.addr={z:zone,bl:$('#bl',el).value,sr:$('#sr',el).value,nt:$('#nt',el).value}}
   const o={id:'NA-'+(1040+S.orders.length),cust:(S.user&&S.user.n)||'عميلة',ph:(S.user&&S.user.ph)||'',zone,addr:`${zone}، مبنى ${$('#bl',el).value}، شارع ${$('#sr',el).value}`,note:$('#nt',el).value,gift:$('#gf',el).checked,
    items:c2.items.map(i=>({id:i.id,name:i.p.name,img:i.p.img,pos:i.p.pos,price:i.p.price,q:i.q,opt:i.opt})),sub:c2.sub,disc:c2.disc,fee:c2.fee,total:c2.total,pay:M.tmp.pay,status:0,t:Date.now(),log:[{s:0,t:Date.now()}],mine:true};
   S.orders.unshift(o);c2.items.forEach(i=>{i.p.stock=Math.max(0,i.p.stock-i.q);i.p.sold+=i.q});if(c2.cp)c2.cp.uses++;S.cart=[];M.tmp.coupon='';
   notify('a','طلب جديد '+o.id,`${o.cust} · ${qrt(o.total)} · ${zone}`,'bag');save();go('done',{kind:'o',id:o.id},{replace:true})}}}};
V.done=p=>{const o=p.kind==='o'?S.orders.find(x=>x.id===p.id):S.bookings.find(x=>x.id===p.id);
 return {html:`<div class="done"><div class="aur"><i></i><i></i><i></i></div><div class="dn-ic"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-15"/></svg></div>
 <h1 class="kt">${p.kind==='o'?'طلبك وصلنا! 🌿':'حجزك اتأكد! ✨'}</h1><p>${p.kind==='o'?`رقم الطلب <b>${o.id}</b><br>هنبدأ نجهّزه حالاً ونبلغك أول ما يطلع مع المندوب`:`رقم الحجز <b>${o.id}</b><br>${fdate(o.from)} لمدة ${o.days} ${o.days>2?'أيام':o.days==2?'يومين':'يوم'}`}</p>
 <button class="btn pri big" id="tr">${p.kind==='o'?'تابعي الطلب':'حجوزاتي'}</button><button class="btn ghost big" data-tab="home">رجوع للرئيسية</button></div>`,
 after(el){setTimeout(()=>{const r=$('.dn-ic',el).getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,60)},500);$('#tr',el).onclick=()=>{tab('profile');setTimeout(()=>go(p.kind==='o'?'order':'orders',p.kind==='o'?{id:o.id}:{t:'bk'}),60)}}}};

/* ---------- orders / profile ---------- */
V.orders=p=>{const t=p.t||M.tmp.ot||'o';const mine=S.orders.filter(o=>o.mine);const bks=S.bookings.filter(b=>b.mine);
 return {html:`${hdr('طلباتي')}<div class="seg pad-x2"><button class="${t==='o'?'on':''}" data-t="o">الطلبات (${mine.length})</button><button class="${t==='bk'?'on':''}" data-t="bk">الحجوزات (${bks.length})</button></div><div class="scroll">
 ${t==='o'?(mine.map(o=>`<div class="oc rv" data-go="order" data-p='{"id":"${o.id}"}'><div class="oc-ims">${o.items.slice(0,3).map(i=>img(i.img,i.pos)).join('')}</div><div class="oc-b"><b>${o.id}</b><span>${fshort(o.t)} · ${o.items.length} منتج</span><span class="pr">${qr(o.total)}</span></div><span class="stt s${o.status}">${o.status<0?'ملغي':OST[o.status]}</span></div>`).join('')||`<div class="emp"><div class="emp-ic">${I('box')}</div><h3 class="kt">لسه ما طلبتيش</h3><button class="btn pri" data-tab="home">تسوقي الآن</button></div>`)
 :(bks.map(b=>{const r=S.rentals.find(x=>x.id===b.rid);return `<div class="oc rv"><div class="oc-ims">${img(r.img,r.pos)}</div><div class="oc-b"><b>${esc(r.name)}</b><span>${fdate(b.from)} · ${b.days} يوم</span><span>الإرجاع: ${fshort(addD(b.from,b.days))}</span></div><span class="stt b-${b.st}">${BST[b.st]}</span></div>`}).join('')||`<div class="emp"><div class="emp-ic">${I('cal')}</div><h3 class="kt">ما عندك حجوزات</h3><button class="btn pri" data-tab="rentals">احجزي الآن</button></div>`)}
 <div class="foot-sp"></div></div>`,after(el){$$('[data-t]',el).forEach(b=>b.onclick=()=>{M.tmp.ot=b.dataset.t;cur().p.t=b.dataset.t;refresh()})}}};
V.order=p=>{const o=S.orders.find(x=>x.id===p.id);if(!o)return '';
 return {html:`${hdr('طلب '+o.id)}<div class="scroll"><div class="pad-x">
 <div class="trk rv">${o.status<0?`<p class="warn">${I('x')} الطلب اتلغى</p>`:OST.map((s,i)=>{const lg=o.log.find(l=>l.s===i);return `<div class="tk ${i<=o.status?'on':''} ${i===o.status?'now':''}"><i>${I(OSTI[i])}</i><div><b>${s}</b><span>${lg?ftime(lg.t):i===o.status+1?'جاري…':''}</span></div></div>`}).join('')}</div>
 ${o.status===2?`<div class="drv rv"><div class="dv-av">${I('truck')}</div><div><b>المندوب: أحمد</b><span>في الطريق ليكِ، الوصول خلال 25 دقيقة تقريباً</span></div><button class="ib pri">${I('phone')}</button></div>`:''}
 <h4 class="kt">المنتجات</h4>${o.items.map(i=>`<div class="li"><div class="li-im">${img(i.img,i.pos)}</div><div><b>${esc(i.name)}</b><span>${i.opt?esc(i.opt)+' · ':''}× ${i.q}</span></div><span class="pr">${qr(i.price*i.q)}</span></div>`).join('')}
 <div class="sum"><div><span>العنوان</span><b>${esc(o.addr)}</b></div><div><span>الدفع</span><b>${{cod:'عند الاستلام',card:'بطاقة',apple:'Apple Pay'}[o.pay]}</b></div>${o.disc?`<div class="gr"><span>الخصم</span><b>- ${qrt(o.disc)}</b></div>`:''}<div><span>التوصيل</span><b>${o.fee?qrt(o.fee):'مجاناً'}</b></div><div class="tt"><span>الإجمالي</span><b>${qrt(o.total)}</b></div></div>
 <button class="btn ghost big" id="wa">${I('wa')} تواصلي مع المحل واتساب</button>${o.status===0?'<button class="btn danger-g big" id="cn">إلغاء الطلب</button>':''}
 ${o.status===3?'<button class="btn pri big" id="rt">قيّمي الطلب ⭐</button>':''}</div><div class="foot-sp"></div></div>`,
 after(el){$('#wa',el).onclick=()=>toast('في التطبيق الحقيقي بيفتح واتساب المحل مباشرة','wa');const cn=$('#cn',el);if(cn)cn.onclick=()=>confirmBox('تلغي الطلب؟','الطلب لسه ما اتجهزش، تقدري تلغيه','إلغاء الطلب',()=>{o.status=-1;notify('a','إلغاء طلب '+o.id,o.cust+' لغت الطلب','x');save();refresh();toast('اتلغى الطلب','x')},true);
  const rt=$('#rt',el);if(rt)rt.onclick=()=>sheet(`<div class="pad cen"><h3 class="kt">إيه رأيك في طلبك؟</h3><div class="rate">${[1,2,3,4,5].map(i=>`<button data-r="${i}">${I('star')}</button>`).join('')}</div><button class="btn pri big" data-close>إرسال</button></div>`,{after:s=>$$('[data-r]',s).forEach(b=>b.onclick=()=>$$('[data-r]',s).forEach(z=>z.classList.toggle('on',+z.dataset.r<=+b.dataset.r)))})}}};
V.profile=()=>{const u=S.user||{};const n=S.orders.filter(o=>o.mine).length;
 return {html:`<div class="scroll"><div class="prof-top"><div class="aur"><i></i><i></i><i></i></div><div class="av">${esc((u.n||'ن').slice(0,1))}</div><h2 class="kt">${esc(u.n||'زائرة')}</h2><span dir="ltr">${esc(u.ph||'')}</span>
 <div class="pts glass"><div><b>${n}</b><span>طلبات</span></div><div><b>${S.favs.length}</b><span>مفضلة</span></div><div><b>${nf(n*120+340)}</b><span>نقاط نعناعة</span></div></div></div>
 <div class="menu">${[['orders','box','طلباتي وحجوزاتي'],['favs','heart','المفضلة'],['notifs','bell','الإشعارات'],['addr','pin','عناويني'],['wa','wa','تواصلي معانا واتساب'],['about','info','عن نعناعة']].map(([k,ic,t])=>`<button class="mi rv" data-m="${k}">${I(ic)}<span>${t}</span>${I('back','mut')}</button>`).join('')}
 <button class="mi rv dg" data-m="out">${I('logout')}<span>${u.guest?'تسجيل الدخول':'تسجيل الخروج'}</span></button></div><div class="foot-sp"></div></div>${cnav('profile')}`,
 after(el){placeInd(el);$$('[data-m]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.m;if(k==='orders')go('orders',{});else if(k==='favs')go('favs');else if(k==='notifs')go('notifs');
  else if(k==='wa')toast('في التطبيق الحقيقي بيفتح واتساب '+S.settings.wa,'wa');else if(k==='addr')sheet(`<div class="pad"><h3 class="kt">عناويني</h3>${u.addr?`<div class="li"><div class="li-im ic">${I('pin')}</div><div><b>البيت</b><span>${esc(u.addr.z)}، مبنى ${esc(u.addr.bl)}، شارع ${esc(u.addr.sr)}</span></div></div>`:'<p class="mut">العنوان بيتحفظ تلقائي مع أول طلب</p>'}<button class="btn ghost big" data-close>تمام</button></div>`);
  else if(k==='about')sheet(`<div class="pad cen"><img src="img/logo_round.png" class="ab-lg" alt=""><h3 class="kt">${S.settings.name}</h3><p class="mut">${S.settings.area}<br>مواعيد العمل ${S.settings.hours} يومياً<br><span dir="ltr">${S.settings.wa}</span></p><button class="btn ghost big" data-close>إغلاق</button></div>`);
  else if(k==='out')confirmBox(u.guest?'تسجيل الدخول':'تسجيل الخروج؟','','متابعة',()=>{S.user=null;save();go('login',{},{reset:true,dir:'t'})})})}}};
V.favs=()=>{const l=S.products.filter(p=>S.favs.includes(p.id));return {html:`${hdr('المفضلة')}<div class="scroll">${l.length?`<div class="grid2">${l.map(pcard).join('')}</div>`:`<div class="emp"><div class="emp-ic">${I('heart')}</div><h3 class="kt">مافي مفضلة لسه</h3></div>`}<div class="foot-sp"></div></div>`,after(el){bindCards(el)}}};
V.notifs=()=>{const l=S.notifs.filter(n=>n.to==='c');const h={html:`${hdr('الإشعارات')}<div class="scroll">${l.map(n=>`<div class="nt rv ${n.read?'':'new'}"><i>${I(n.ic)}</i><div><b>${esc(n.title)}</b><span>${esc(n.body)}</span><em>${ago(n.t)}</em></div></div>`).join('')||`<div class="emp"><div class="emp-ic">${I('bell')}</div><h3 class="kt">مافي إشعارات</h3><p class="mut">لما المحل يحدّث طلبك أو يبعت عرض بيظهر هنا</p></div>`}<div class="foot-sp"></div></div>`,after(){l.forEach(n=>n.read=true);save();updSwitch()}};return h};

/* ---------- smoke canvas ---------- */
function smoke(cv){if(!cv)return;const ctx=cv.getContext('2d');const fit=()=>{cv.width=cv.offsetWidth;cv.height=cv.offsetHeight};fit();
 const ps=[...Array(38)].map(()=>mk());function mk(){return {x:cv.width*(.3+Math.random()*.4),y:cv.height+Math.random()*cv.height*.5,r:20+Math.random()*50,vy:.4+Math.random()*.8,vx:(Math.random()-.5)*.4,a:0,ph:Math.random()*6}}
 const loop=()=>{if(!document.body.contains(cv))return;ctx.clearRect(0,0,cv.width,cv.height);ps.forEach((p,i)=>{p.y-=p.vy;p.ph+=.02;p.x+=p.vx+Math.sin(p.ph)*.5;p.r+=.15;p.a=Math.min(.16,p.a+.003);if(p.y<-p.r)ps[i]=mk();
  const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(214,245,226,${p.a*(p.y/cv.height)})`);g.addColorStop(1,'rgba(214,245,226,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()});requestAnimationFrame(loop)};loop()}
