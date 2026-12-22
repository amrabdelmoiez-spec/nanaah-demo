/* Nanaah demo — seed data (Doha, QAR) */
const CATS=[
 {id:'perfume',n:'عطور',img:'perfume.jpg'},
 {id:'rehaa',n:'ريحة وبخور جاهز',img:'bakhoor.jpg'},
 {id:'dukhan',n:'مستلزمات دخان',img:'smoke.jpg'},
 {id:'jirtig',n:'جرتق',img:'henna.jpg'},
 {id:'toub',n:'تياب',img:'toub.jpg'},
 {id:'dress',n:'فساتين',img:'dresses.jpg'},
 {id:'acc',n:'اكسسوارات',img:'gold.jpg'},
 {id:'korean',n:'منتجات كورية',img:'korean.jpg'},
 {id:'makeup',n:'أساسيات مكياج',img:'makeup.jpg'},
 {id:'fabric',n:'خامات',img:'fabric.jpg'},
 {id:'kulfa',n:'كلفة',img:'oil.jpg'},
];
const catOf=id=>CATS.find(c=>c.id===id)||CATS[0];
function seed(){
 const now=Date.now(),H=3600e3,D=86400e3;
 const pr=(id,name,cat,price,old,img,pos,stock,sold,rating,desc,opts)=>({id,name,cat,price,old:old||0,img,pos:pos||'50% 50%',stock,sold,rating,desc,opts:opts||null,on:true});
 S={
 v:1,
 user:null,
 products:[
  pr('P01','عطر عود ملكي 100 مل','perfume',320,380,'perfume.jpg','50% 45%',14,212,4.9,'عطر شرقي فاخر بقاعدة عود وعنبر، ثبات طويل يناسب المناسبات والسهرات.',{n:'الحجم',v:['50 مل','100 مل']}),
  pr('P02','دهن عود سوداني أصلي','perfume',240,0,'oil.jpg','40% 60%',9,148,4.8,'دهن عود مركّز بخلطة سودانية، قطرة واحدة تكفي يوم كامل.',{n:'الحجم',v:['3 تولة','6 تولة','12 تولة']}),
  pr('P03','بخور جاهز «ليلة العمر»','rehaa',85,110,'bakhoor.jpg','50% 40%',40,390,4.9,'بخور معمول بالبيت بخلطة الصندل والمسك والظفرة، جاهز للاستخدام.',{n:'الكمية',v:['ربع كيلو','نص كيلو']}),
  pr('P04','ريحة خُمرة فاخرة','rehaa',120,0,'oil.jpg','60% 35%',22,265,4.8,'خمرة سودانية معتّقة بالمحلبية والصندل والعطور الزيتية.',{n:'الحجم',v:['صغير','وسط','كبير']}),
  pr('P05','طقم دخان كامل (حفرة + شاف + طلح)','dukhan',260,300,'smoke.jpg','50% 70%',8,96,4.7,'كل مستلزمات الدخان في طقم واحد: خشب الطلح والشاف، المبخر، والزيوت.',null),
  pr('P06','خشب طلح وشاف ممتاز','dukhan',65,0,'smoke.jpg','45% 85%',35,180,4.6,'خشب طلح وشاف منتقى ونظيف، ريحة قوية وثابتة.',{n:'الكمية',v:['كيلو','2 كيلو']}),
  pr('P07','طقم جرتق العروس الذهبي','jirtig',890,990,'henna.jpg','50% 40%',4,41,5.0,'طقم جرتق كامل: الحريرة والهلال والسعفة والضريرة والبخور، تجهيز كامل ليوم الجرتق.',null),
  pr('P08','حنة سودانية + تجهيز','jirtig',140,0,'henna.jpg','50% 75%',18,133,4.8,'حنة سودانية مركّزة لون غامق، مع خلطة التجهيز.',null),
  pr('P09','توب سويسري مطرّز','toub',650,780,'toub.jpg','50% 30%',6,77,4.9,'توب سويسري قماش ناعم بتطريز يدوي، لكل المناسبات.',{n:'اللون',v:['ذهبي','عنابي','أخضر نعناعي']}),
  pr('P10','توب قطني يومي','toub',260,0,'toub.jpg','30% 60%',15,141,4.7,'توب قطن خفيف ومريح للاستخدام اليومي.',{n:'اللون',v:['ذهبي','بيج','زيتي']}),
  pr('P11','فستان سهرة طويل','dress',540,620,'dresses.jpg','30% 40%',7,58,4.8,'فستان سهرة قصة واسعة بخامة فاخرة.',{n:'المقاس',v:['S','M','L','XL']}),
  pr('P12','فستان كاجوال مشجّر','dress',290,0,'dresses.jpg','75% 45%',11,84,4.6,'فستان خفيف بنقشة مشجّرة للخروجات.',{n:'المقاس',v:['S','M','L']}),
  pr('P13','طقم اكسسوار ذهبي','acc',180,220,'gold.jpg','50% 55%',20,120,4.8,'غويشة وخاتم وسلسلة بطلاء ذهبي ثابت.',null),
  pr('P14','طرحة وحلق نحاسي','acc',95,0,'turban.jpg','50% 30%',16,66,4.7,'حلق دائري كبير مع إيشارب ناعم للف.',null),
  pr('P15','روتين كوري للبشرة (تونر + سيروم)','korean',210,250,'korean.jpg','50% 70%',25,203,4.9,'تونر مرطب وسيروم خفيف لبشرة ناعمة ومشرقة.',null),
  pr('P16','ماسكات كورية (10 قطع)','korean',75,0,'korean.jpg','30% 80%',50,310,4.7,'ماسكات ورقية بالكولاجين والصبار.',null),
  pr('P17','باليت مكياج + فرش','makeup',165,199,'makeup.jpg','50% 50%',19,170,4.8,'باليت ظلال 12 لون مع بلاشر وفرش أساسية.',null),
  pr('P18','أساسيات المكياج اليومي','makeup',230,0,'glow.jpg','50% 55%',12,92,4.7,'كريم أساس وكونسيلر وماسكرا وروج بلون طبيعي.',null),
  pr('P19','قماش توب سويسري (4 ياردة)','fabric',190,0,'fabric.jpg','30% 30%',30,74,4.6,'خامة توب سويسري بألوان متعددة بالياردة.',{n:'اللون',v:['وردي','سماوي','عنابي','أصفر']}),
  pr('P20','قماش فساتين ساتان','fabric',120,0,'fabric.jpg','80% 75%',28,52,4.5,'ساتان لامع للفساتين والتفصيل.',null),
  pr('P21','كلفة العروس الكاملة','kulfa',1200,1350,'oil.jpg','50% 50%',5,23,5.0,'تجهيز كلفة العروس كاملة من العطور والريحة والبخور والدخان.',null),
 ],
 rentals:[
  {id:'R1',name:'تأجير توب عروس فاخر',img:'toub.jpg',pos:'50% 35%',day:180,deposit:500,qty:3,desc:'توب عروس مطرز يدوي، يتسلم مكوي ومعطّر.'},
  {id:'R2',name:'تأجير دلوكة',img:'drum.jpg',pos:'50% 45%',day:120,deposit:300,qty:2,desc:'دلوكة أصلية بصوت عالي، تجي معاها العصاية والتجهيز.'},
  {id:'R3',name:'تأجير طقم جرتق كامل',img:'henna.jpg',pos:'50% 30%',day:350,deposit:800,qty:2,desc:'طقم جرتق للعرس: الحريرة والسعفة والهلال والمفرش.'},
  {id:'R4',name:'تأجير فستان سهرة',img:'dresses.jpg',pos:'30% 40%',day:150,deposit:400,qty:4,desc:'فساتين سهرة بمقاسات مختلفة، تتسلم نظيفة ومكوية.'},
 ],
 bookings:[],
 orders:[],
 cart:[],favs:['P03','P09'],
 notifs:[],
 coupons:[{code:'NANAAH10',pct:10,on:true,uses:37},{code:'ARUS15',pct:15,on:true,uses:12}],
 zones:[{n:'فريج كليب',fee:0},{n:'السد',fee:15},{n:'المنصورة',fee:15},{n:'بن محمود',fee:15},{n:'الريان',fee:20},{n:'الدفنة',fee:20},{n:'لوسيل',fee:25},{n:'الوكرة',fee:25},{n:'الخور',fee:35}],
 banners:[
  {t:'تجهيز العروس كامل',s:'جرتق وكلفة وبخور في طلب واحد',img:'henna.jpg',pos:'50% 40%',go:'cat',p:{c:'jirtig'}},
  {t:'احجزي الدلوكة لعرسك',s:'تأجير بالأيام وتوصيل لحد الباب',img:'drum.jpg',pos:'50% 40%',go:'rentals',p:{}},
  {t:'بخور جاهز بخلطة البيت',s:'خصم 20% الأسبوع ده بس',img:'bakhoor.jpg',pos:'50% 35%',go:'cat',p:{c:'rehaa'}},
 ],
 settings:{name:'نعناعة للتجارة',short:'نعناعة',hours:'10:00 – 23:00',wa:'+974 6664 4359',area:'فريج كليب، الدوحة',cod:true,card:true,apple:true,minFree:300},
 customers:[
  {n:'سارة عثمان',ph:'+974 5512 3344',z:'السد',orders:6,spent:2140},
  {n:'منى الطيب',ph:'+974 3345 1188',z:'الوكرة',orders:4,spent:1680},
  {n:'هبة محمد',ph:'+974 6678 2201',z:'فريج كليب',orders:9,spent:3920},
  {n:'آمنة إبراهيم',ph:'+974 7701 5566',z:'الريان',orders:2,spent:610},
  {n:'رشا الأمين',ph:'+974 5590 7712',z:'لوسيل',orders:3,spent:1290},
 ],
 };
 // seeded orders from other customers
 const mk=(cust,z,items,st,t,pay)=>{const sub=items.reduce((a,i)=>a+i.price*i.q,0);const fee=(S.zones.find(x=>x.n===z)||{fee:15}).fee;
  return {id:'NA-'+(1040+S.orders.length),cust,ph:(S.customers.find(c=>c.n===cust)||{}).ph||'',zone:z,addr:z+'، الدوحة',items,sub,disc:0,fee,total:sub+fee,pay,status:st,t,log:[{s:0,t}],mine:false}};
 const it=(id,q,opt)=>{const p=S.products.find(x=>x.id===id);return {id,name:p.name,img:p.img,pos:p.pos,price:p.price,q,opt:opt||''}};
 S.orders.push(mk('هبة محمد','فريج كليب',[it('P07',1),it('P03',2,'نص كيلو')],1,now-3*H,'cod'));
 S.orders.push(mk('سارة عثمان','السد',[it('P09',1,'ذهبي'),it('P02',1,'6 تولة')],2,now-5*H,'card'));
 S.orders.push(mk('منى الطيب','الوكرة',[it('P15',2),it('P16',1)],3,now-D-2*H,'apple'));
 S.orders.push(mk('رشا الأمين','لوسيل',[it('P11',1,'M'),it('P13',1)],0,now-40*60e3,'cod'));
 S.orders.push(mk('آمنة إبراهيم','الريان',[it('P05',1),it('P06',2,'كيلو')],3,now-2*D,'cod'));
 S.orders.forEach(o=>{for(let s=1;s<=o.status;s++)o.log.push({s,t:o.t+s*50*60e3})});
 const today=new Date();today.setHours(12,0,0,0);
 const bk=(rid,cust,from,days,st)=>({id:'BK-'+(210+S.bookings.length),rid,cust,from:dkey(addD(today,from)),days,st,t:now-D,mine:false,deliver:true});
 S.bookings.push(bk('R2','هبة محمد',2,2,'confirmed'));
 S.bookings.push(bk('R2','سارة عثمان',6,1,'confirmed'));
 S.bookings.push(bk('R1','منى الطيب',-1,3,'out'));
 S.bookings.push(bk('R3','رشا الأمين',4,2,'confirmed'));
 S.bookings.push(bk('R4','آمنة إبراهيم',-2,2,'out'));
 S.sales=[3120,4580,3890,5210,6040,4720,7350];
 notify('a','طلب جديد NA-1043','رشا الأمين طلبت فستان سهرة + طقم اكسسوار','bag');
}
