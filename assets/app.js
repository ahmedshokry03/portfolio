(function(){
  var page=document.body.dataset.page, C, lang=(localStorage.getItem('lang')||(navigator.language||'').slice(0,2)==='ar'&&'ar')||'en';
  if(new URLSearchParams(location.search).get('lang'))lang=new URLSearchParams(location.search).get('lang');
  var cat=new URLSearchParams(location.search).get('cat')||'all';
  var T={en:{work:'Work',services:'Services',contact:'Contact',home:'Portfolio',lang:'العربية',all:'All',samples:'Selected work',samplesSub:'Pieces I made and edited. Tap any card to play it.',comm:'Commercial samples',commSub:'Demo previews made in-house for the kinds of businesses I work with: cafes, restaurants and product brands.',proof:'Proof of language work',proofSub:'Download the real files.',watch:'Watch the 44 s showreel',hire:'Services',emailMe:'Email me',ready:'Have a video or a text to translate?',readySub:'Send it with a line about what you need. I reply by email.',what:'What I do',how:'How it works',close:'Close',more:'See the work behind this',seeAll:'See all work',pricing:'Pricing',about:'About the work',role:'Role',tools:'Tools',goal:'Goal'},
    ar:{work:'الأعمال',services:'الخدمات',contact:'تواصل',home:'معرض الأعمال',lang:'English',all:'الكل',samples:'أعمال مختارة',samplesSub:'أعمال أنجزتها وحرّرتها بنفسي. اضغط أي بطاقة للتشغيل.',comm:'نماذج تجارية',commSub:'عروض تجريبية من إنتاجي لنوع الأعمال التي أعمل معها: مقاهٍ ومطاعم وعلامات منتجات.',proof:'نماذج من عملي اللغوي',proofSub:'حمّل الملفات كاملة.',watch:'شاهد ريل الأعمال (٤٤ ثانية)',hire:'الخدمات',emailMe:'راسلني بالبريد',ready:'لديك فيديو أو نص تريد ترجمته؟',readySub:'أرسله مع سطر يشرح المطلوب، وسأرد عليك بالبريد.',what:'ما أقدمه',how:'كيف يسير العمل',close:'إغلاق',more:'شاهد العمل المرتبط',seeAll:'كل الأعمال',pricing:'الأسعار',about:'عن الأعمال',role:'الدور',tools:'الأدوات',goal:'الهدف'}};
  var ICON={subtitle:'CC',reel:'▶',explainer:'✎',"3d":'3D',mic:'♪',doc:'❑',thumb:'▦'};
  var L=function(o){return o&&typeof o==='object'?(o[lang]||o.en):o};
  var t=function(k){return T[lang][k]};
  var $=function(s,r){return (r||document).querySelector(s)};
  function el(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function head(){
    var s=C.site;
    return '<header class="top"><div class="wrap bar"><a class="brand" href="index.html">'+esc(L(s.name))+' <b>·</b></a><nav>'+
    '<a href="index.html#work" class="'+(page==='home'?'on':'')+'">'+t('work')+'</a>'+
    '<a href="services.html" class="'+(page==='services'?'on':'')+'">'+t('services')+'</a>'+
    '<a href="mailto:'+s.email+'">'+t('contact')+'</a>'+
    '<button class="lang" id="lang">'+t('lang')+'</button></nav></div></header>';
  }
  function foot(){var s=C.site;return '<footer><div class="wrap"><p><b>'+esc(L(s.name))+'</b> · '+esc(L(s.location))+' · <a href="mailto:'+s.email+'">'+s.email+'</a></p><p>'+esc(L(s.honesty))+'</p></div></footer>'}
  function card(it){
    var vert=it.aspect==='9/16', open=it.type==='video';
    var media = it.type==='gallery'
      ? '<div class="gal">'+it.images.map(function(i){return '<img loading="lazy" src="'+i+'" alt="">'}).join('')+'</div>'
      : '<button class="thumb'+(vert?' v':'')+'" style="'+(!vert&&it.aspect&&it.aspect!=='16/9'?'aspect-ratio:'+it.aspect:'')+'" data-v="'+it.id+'" aria-label="'+esc(L(it.title))+'"><img loading="lazy" src="'+it.poster+'" alt="'+esc(L(it.title))+'"><span class="play"><i></i></span></button>';
    var ex=(it.extras||[]).map(function(x){return '<button class="xt" data-v="'+x.id+'" aria-label="'+esc(L(x.label))+'"><img loading="lazy" src="'+x.poster+'" alt=""><span>'+esc(L(x.label))+'</span></button>'}).join('');
    var meta=['role','tools','goal'].filter(function(k){return it[k]}).map(function(k){return '<dt>'+t(k)+'</dt><dd>'+esc(L(it[k]))+'</dd>'}).join('');
    return '<article class="card">'+media+(ex?'<div class="extras">'+ex+'</div>':'')+'<div class="body"><h3>'+esc(L(it.title))+'</h3><p>'+esc(L(it.desc))+'</p><dl class="meta">'+meta+'</dl></div></article>';
  }
  function grid(){
    var list=C.items.filter(function(i){return cat==='all'||i.category.indexOf(cat)>-1});
    $('#grid').innerHTML=list.map(card).join('');
    document.querySelectorAll('#grid [data-v]').forEach(function(b){b.onclick=function(){play(b.dataset.v)}});
  }
  function find(id){var r=null;(C.items.concat(C.commercial||[])).forEach(function(i){if(i.id===id)r=i;(i.extras||[]).forEach(function(x){if(x.id===id)r=x.kind==='image'?{image:x.poster,title:x.label,poster:x.poster}:{video:x.video,poster:x.poster,title:{en:L(i.title)+' · '+L(x.label),ar:L(i.title)+' · '+L(x.label)}}})});return r}
  function play(id){
    var it=find(id),d=$('#dlg');
    d.innerHTML=(it.image?'<img draggable="false" style="width:100%;max-height:82vh;object-fit:contain" src="'+it.image+'" alt="">':'<video controls controlsList="nodownload" autoplay playsinline src="'+it.video+'" poster="'+it.poster+'"></video>')+'<div class="cap"><span>'+esc(L(it.title))+'</span><button id="x">'+t('close')+'</button></div>';
    d.showModal();$('#x').onclick=function(){d.close()};
    d.onclose=function(){d.innerHTML=''};
    d.onclick=function(e){if(e.target===d)d.close()};
  }
  function home(){
    var s=C.site,feat=C.items.filter(function(i){return i.lead})[0]||C.items[0];
    var h=head()+'<main class="wrap">'+
    '<div class="hero"><div><h1>'+esc(L(s.tagline))+'</h1><p class="lead">'+esc(L(s.role))+'</p><div class="btns"><a class="btn pri" href="#work">'+t('samples')+'</a><a class="btn" href="services.html">'+t('hire')+'</a><a class="btn" href="mailto:'+s.email+'">'+t('emailMe')+'</a></div></div>'+
    '<div class="reel"><video controls controlsList="nodownload" playsinline preload="metadata" poster="'+feat.poster+'" src="'+feat.video+'"></video></div></div>'+
    '<div class="note"><b>'+t('about')+':</b> '+esc(L(s.honesty))+'</div>'+
    '<section id="commercial"><h2>'+t('comm')+'</h2><p class="sub">'+t('commSub')+'</p><div class="grid" id="cgrid">'+(C.commercial||[]).map(card).join('')+'</div><p class="credit" style="font-size:13px;opacity:.75;margin-top:10px">Music: The Long Dark by Scott Buckley (CC BY 3.0)</p></section>'+
    '<section id="work"><h2>'+t('samples')+'</h2><p class="sub">'+t('samplesSub')+'</p><div class="filters" id="filters"></div><div class="grid" id="grid"></div></section>'+
    '<section id="proof"><h2>'+t('proof')+'</h2><p class="sub">'+t('proofSub')+'</p><div class="dl">'+C.downloads.map(function(d){return '<a href="'+d.file+'" download><strong>'+esc(L(d.title))+'</strong><small>'+esc(L(d.note))+'</small></a>'}).join('')+'</div></section>'+
    '<section><div class="cta"><h2>'+t('ready')+'</h2><p class="sub">'+t('readySub')+'</p><div class="btns" style="justify-content:center"><a class="btn pri" href="mailto:'+s.email+'">'+s.email+'</a><a class="btn" href="services.html">'+t('hire')+'</a></div></div></section></main>'+foot()+'<dialog id="dlg"></dialog>';
    document.body.innerHTML=h;
    $('#filters').innerHTML=C.categories.map(function(c){return '<button data-c="'+c.id+'" class="'+(c.id===cat?'on':'')+'">'+esc(L(c.label))+'</button>'}).join('');
    document.querySelectorAll('#filters button').forEach(function(b){b.onclick=function(){cat=b.dataset.c;document.querySelectorAll('#filters button').forEach(function(x){x.classList.toggle('on',x===b)});grid()}});
    grid();
    document.querySelectorAll('#cgrid [data-v]').forEach(function(b){b.onclick=function(){play(b.dataset.v)}});
  }
  function services(){
    var S=C.site,V=C.services,p=V.pricing;
    var h=head()+'<main class="wrap"><section style="padding-top:48px"><h2 style="font-size:clamp(30px,5vw,48px)">'+t('what')+'</h2><p class="sub" style="max-width:62ch">'+esc(L(V.intro))+'</p>'+
    '<div class="svc">'+V.items.map(function(s){var pl=s.proof?(s.proof[0]==='#'?'index.html?lang='+lang+s.proof:'index.html?lang='+lang+'&cat='+s.proof+'#work'):null;return '<div class="s"><div class="ic">'+(ICON[s.icon]||'•')+'</div><h3>'+esc(L(s.title))+'</h3><p>'+esc(L(s.desc))+'</p>'+(pl?'<a href="'+pl+'">'+t('more')+' →</a>':'')+'</div>'}).join('')+'</div></section>'+
    (p&&p.show?'<section><h2>'+esc(L(p.title))+'</h2><div class="tiers">'+p.tiers.map(function(ti){return '<div class="tier"><h3>'+esc(L(ti.name))+'</h3><small>'+esc(L(ti.currency))+'</small><div class="price">'+ti.rows.map(function(r){return '<div class="row"><span>'+esc(L(r.label))+'</span><b>'+esc(L(r.price))+'</b></div>'}).join('')+'</div></div>'}).join('')+'</div><p class="sub" style="margin-top:12px">'+esc(L(p.note))+'</p></section>':'')+
    '<section><h2>'+t('how')+'</h2><ol class="steps">'+V.process.map(function(x){return '<li>'+esc(L(x))+'</li>'}).join('')+'</ol><p class="sub" style="margin-top:14px">'+esc(L(V.limits))+'</p></section>'+
    '<section><div class="cta"><h2>'+t('ready')+'</h2><p class="sub">'+t('readySub')+'</p><div class="btns" style="justify-content:center"><a class="btn pri" href="mailto:'+S.email+'">'+S.email+'</a><a class="btn" href="index.html?lang='+lang+'#work">'+t('seeAll')+'</a></div></div></section>'+
    '<div class="note"><b>'+t('about')+':</b> '+esc(L(S.honesty))+'</div></main>'+foot();
    document.body.innerHTML=h;
  }
  document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('video,img,.thumb,.gal'))e.preventDefault()});
  document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('img,video'))e.preventDefault()});
  function render(){
    document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.title=L(C.site.name)+' — '+(page==='services'?t('services'):t('home'));
    (page==='services'?services:home)();
    $('#lang').onclick=function(){lang=lang==='ar'?'en':'ar';localStorage.setItem('lang',lang);render()};
  }
  fetch('content.json').then(function(r){return r.json()}).then(function(j){C=j;render()}).catch(function(e){document.body.innerHTML='<p style="padding:30px">Could not load content.json. If you opened the file directly, run a local server or use the hosted site.</p>'});
})();
