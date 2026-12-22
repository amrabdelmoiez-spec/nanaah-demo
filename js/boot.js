/* Nanaah demo — boot */
(function(){
 S=load();if(!S||S.v!==1){seed();save()}
 const ph=$('#phone');
 ph.insertAdjacentHTML('beforeend',`<div id="switch"><span class="pill"></span><button data-m="c" class="on">📱 تطبيق العميلة</button><button data-m="a">🛠 لوحة المحل</button><span class="dot"></span></div><canvas id="fx"></canvas>`);
 $$('#switch button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:'aLogin',p:{}}];ph.dataset.mode='c';
 const q=new URLSearchParams(location.search);if(q.get('app')==='admin'){M.mode='a';ph.dataset.mode='a';$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m==='a'))}
 render('t');setTimeout(updSwitch,120);window.addEventListener('resize',updSwitch);
 $('#reset').onclick=()=>{localStorage.removeItem(KEY);location.reload()};
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
