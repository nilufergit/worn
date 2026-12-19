(function(){
  var CFG={
    cur:'DA',
    brand:'WORN',
    contact:'@worn.printing',   /* shown in the footer and on the order screen */
    whatsapp:'',                /* your WhatsApp number with country code, digits only, e.g. '213555123456' */
    cod:true,                   /* cash on delivery: true or false */
    transfer:'',                /* bank or mobile transfer details; write them here to switch this option on */
    payLink:''                  /* an online payment link starting with https://; paste it here to switch it on */
  };
  var $=function(s){return document.querySelector(s)};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')+' '+CFG.cur};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  /* ---------- colours, shapes, patterns ---------- */
  var COLORS={
    sage:{label:'Sage',base:'#cfe0d2',ink:'#8fb39a',ink2:'#f4f8f4',edge:'rgba(60,70,62,.35)',sw:'#cfe0d2'},
    mist:{label:'Mist',base:'#d8e2ec',ink:'#8fa8c2',ink2:'#f4f7fa',edge:'rgba(60,70,62,.35)',sw:'#d8e2ec'},
    sand:{label:'Sand',base:'#f0e8d9',ink:'#d2bf9a',ink2:'#8fb39a',edge:'rgba(60,70,62,.35)',sw:'#f0e8d9'}
  };
  var SHAPES={
    tee:{d:'M60 28L85 20Q100 36 115 20L140 28L180 55L160 85L142 72L142 175L58 175L58 72L40 85L20 55Z',
      det:function(){return '<path d="M84 21Q100 40 116 21Q100 31 84 21Z" fill="rgba(60,70,62,0.19)"/><path d="M58 72Q59 48 62 30M142 72Q141 48 138 30M58 167H142" fill="none" stroke="rgba(60,70,62,0.17)" stroke-width="1"/>'}},
    sweater:{d:'M62 30L85 22Q100 38 115 22L138 30L178 120L156 130L142 80L142 174L58 174L58 80L44 130L22 120Z',
      det:function(){return '<path d="M83 23Q100 44 117 23L113 21Q100 35 87 21Z" fill="rgba(60,70,62,0.21)"/><rect x="58" y="163" width="84" height="11" fill="rgba(60,70,62,0.19)"/><path d="M178 120L156 130L152 121L174 111Z M22 120L44 130L48 121L26 111Z" fill="rgba(60,70,62,0.19)"/><path d="M66 163V174M74 163V174M82 163V174M90 163V174M98 163V174M106 163V174M114 163V174M122 163V174M130 163V174M138 163V174" stroke="rgba(60,70,62,0.15)" stroke-width="1"/>'}},
    jogger:{d:'M62 20L138 20L140 34L148 170L114 170L100 80L86 170L52 170L60 34Z',
      det:function(c){return '<path d="M60 20H140V34H60Z" fill="rgba(60,70,62,0.19)"/><path d="M96 34L93 54M104 34L107 54" stroke="'+c.ink2+'" stroke-width="1.6" stroke-linecap="round"/><path d="M52.6 160H86.6 M147.4 160H113.4" stroke="rgba(60,70,62,0.21)" stroke-width="1"/><path d="M52 170L86 170L87.6 160L52.6 160Z M148 170L114 170L112.4 160L147.4 160Z" fill="rgba(60,70,62,0.19)"/><path d="M100 80V36" stroke="rgba(60,70,62,0.15)" stroke-width="1"/>'}},
    tote:{d:'M50 70L150 70L158 182L42 182Z',
      back:function(c){return '<path d="M76 72V48Q76 24 100 24Q124 24 124 48V72" fill="none" stroke="'+c.edge+'" stroke-width="9" stroke-linecap="round"/><path d="M76 72V48Q76 24 100 24Q124 24 124 48V72" fill="none" stroke="'+c.base+'" stroke-width="6" stroke-linecap="round"/>'},
      det:function(){return '<rect x="50" y="70" width="100" height="9" fill="rgba(60,70,62,0.12)"/><path d="M52 82H148" stroke="rgba(60,70,62,0.15)" stroke-dasharray="3 3" stroke-width="1"/>'}}
  };
  function pat(name,id,c){
    var i=c.ink,j=c.ink2,h='<pattern id="'+id+'" patternUnits="userSpaceOnUse" ';
    switch(name){
      case 'stripes':return h+'width="14" height="14" patternTransform="rotate(35)"><rect width="6" height="14" fill="'+i+'"/></pattern>';
      case 'dots':return h+'width="12" height="12"><circle cx="3" cy="3" r="2.8" fill="'+i+'"/><circle cx="9" cy="9" r="2.8" fill="'+i+'"/></pattern>';
      case 'waves':return h+'width="24" height="12"><path d="M0 6Q6 0 12 6T24 6" fill="none" stroke="'+i+'" stroke-width="2.4"/></pattern>';
      case 'checks':return h+'width="20" height="20"><rect width="10" height="10" fill="'+i+'"/><rect x="10" y="10" width="10" height="10" fill="'+i+'"/></pattern>';
      case 'bolt':return h+'width="20" height="18"><polyline points="0,14 5,5 10,14 15,5 20,14" fill="none" stroke="'+i+'" stroke-width="2.6"/></pattern>';
      case 'rings':return h+'width="28" height="28"><circle cx="14" cy="14" r="10" fill="none" stroke="'+i+'" stroke-width="2.6"/><circle cx="14" cy="14" r="3.2" fill="'+j+'"/></pattern>';
      default:return h+'width="16" height="16"><path d="M16 0V16H0" fill="none" stroke="'+i+'" stroke-width="1.8"/><rect x="6.5" y="6.5" width="3" height="3" fill="'+j+'"/></pattern>';
    }
  }
  var uid=0;
  function art(type,color,p,label){
    var n=++uid,c=COLORS[color],s=SHAPES[type];
    var aria=label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"';
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" '+aria+'><defs><clipPath id="cl'+n+'"><path d="'+s.d+'"/></clipPath>'+pat(p,'pt'+n,c)+
      '<linearGradient id="sh'+n+'" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3c463e" stop-opacity=".12"/><stop offset=".3" stop-color="#3c463e" stop-opacity="0"/><stop offset=".72" stop-color="#3c463e" stop-opacity="0"/><stop offset="1" stop-color="#3c463e" stop-opacity=".12"/></linearGradient></defs>'+
      (s.back?s.back(c):'')+
      '<path d="'+s.d+'" fill="'+c.base+'"/><g clip-path="url(#cl'+n+')"><rect width="200" height="200" fill="url(#pt'+n+')"/><rect width="200" height="200" fill="url(#sh'+n+')"/></g>'+
      s.det(c)+
      '<path d="'+s.d+'" fill="none" stroke="'+c.edge+'" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  }

  /* ---------- catalogue ---------- */
  var TYPES={
    tee:{label:'T-shirt',plural:'T-shirts',sizes:['S','M','L','XL','XXL'],spec:'Cotton jersey, 200 g/m\u00b2. Relaxed fit, ribbed collar, all-over print.',chart:['Chest (cm)',['94','100','106','112','118']]},
    sweater:{label:'Sweater',plural:'Sweaters',sizes:['S','M','L','XL','XXL'],spec:'Brushed fleece, 320 g/m\u00b2. Boxy fit, ribbed cuffs and hem, all-over print.',chart:['Chest (cm)',['94','100','106','112','118']]},
    jogger:{label:'Joggers',plural:'Joggers',sizes:['S','M','L','XL','XXL'],spec:'Cotton fleece, 280 g/m\u00b2. Elastic waist with drawstring, ribbed ankles, all-over print.',chart:['Waist (cm)',['76','82','88','94','100']]},
    tote:{label:'Tote bag',plural:'Tote bags',sizes:['One size'],spec:'Heavy cotton canvas, 280 g/m\u00b2. Reinforced handles, all-over print.',chart:null}
  };
  var PRODUCTS=[
    {id:'ember-tee',type:'tee',name:'Ember Stripe Tee',pat:'stripes',price:3200,colors:['mist','sage','sand'],badge:'Best seller'},
    {id:'grid-crew',type:'sweater',name:'Grid Crew Sweater',pat:'grid',price:6800,colors:['sage','mist','sand'],badge:'Best seller'},
    {id:'bolt-joggers',type:'jogger',name:'Bolt Joggers',pat:'bolt',price:5600,colors:['mist','sage','sand'],badge:'Best seller'},
    {id:'dot-tote',type:'tote',name:'Dot Matrix Tote',pat:'dots',price:1900,colors:['sand','mist','sage'],badge:'Best seller'},
    {id:'tidal-tee',type:'tee',name:'Tidal Tee',pat:'waves',price:3200,colors:['sage','mist','sand'],badge:'New'},
    {id:'ring-road',type:'sweater',name:'Ring Road Sweater',pat:'rings',price:7200,colors:['mist','sage','sand'],badge:'New'},
    {id:'tidal-joggers',type:'jogger',name:'Tidal Joggers',pat:'waves',price:5500,colors:['mist','sage','sand'],badge:'New'},
    {id:'halftone-tee',type:'tee',name:'Halftone Tee',pat:'dots',price:3400,colors:['sand','mist','sage']},
    {id:'checkmate-tee',type:'tee',name:'Check Mate Tee',pat:'checks',price:3600,colors:['mist','sage','sand']},
    {id:'checker-joggers',type:'jogger',name:'Checker Joggers',pat:'checks',price:5800,colors:['sage','mist','sand']},
    {id:'wave-tote',type:'tote',name:'Wave Tote',pat:'waves',price:1900,colors:['mist','sage','sand']},
    {id:'ring-tote',type:'tote',name:'Ring Tote',pat:'rings',price:2100,colors:['sage','mist','sand']}
  ];
  var BY={};PRODUCTS.forEach(function(p,i){p.rank=i;BY[p.id]=p});

  /* ---------- static art ---------- */
  $('#heroTee').innerHTML=art('tee','mist','stripes','');
  $('#heroTote').innerHTML=art('tote','sand','rings','');
  var tk='<div class="ticker-set">'+['T-shirts','Sweaters','Joggers','Tote bags','Sage','Mist','Sand','All-over prints'].map(function(t){return '<span>'+t+'</span><i></i>'}).join('')+'</div>';
  $('#ticker').innerHTML=tk+tk;

  var catDemo={tee:['mist','stripes'],sweater:['sage','grid'],jogger:['mist','bolt'],tote:['sand','dots']};
  $('#cats').innerHTML=Object.keys(TYPES).map(function(k){
    var n=PRODUCTS.filter(function(p){return p.type===k}).length;
    return '<button class="cat" data-cat="'+k+'"><div class="stage">'+art(k,catDemo[k][0],catDemo[k][1],'')+'</div><div class="cat-label"><div><b>'+TYPES[k].plural+'</b><small>'+n+' prints</small></div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div></button>';
  }).join('');

  /* ---------- shop grid ---------- */
  var filter='all',sort='featured';
  var chipsEl=$('#chips'),gridEl=$('#grid');
  chipsEl.innerHTML=[['all','All']].concat(Object.keys(TYPES).map(function(k){return [k,TYPES[k].plural]})).map(function(c){
    return '<button class="chip" data-filter="'+c[0]+'" aria-pressed="false">'+c[1]+'</button>';
  }).join('');
  function renderGrid(){
    var list=PRODUCTS.filter(function(p){return filter==='all'||p.type===filter});
    list=list.slice().sort(function(a,b){return sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:a.rank-b.rank});
    gridEl.innerHTML=list.map(function(p){
      var c=p.colors[0];
      return '<article class="card"><div class="stage">'+art(p.type,c,p.pat,p.name+' in '+COLORS[c].label)+(p.badge?'<span class="badge">'+p.badge+'</span>':'')+'</div>'+
        '<div class="card-body"><div class="card-row"><h3><button class="card-hit" data-open="'+p.id+'">'+p.name+'</button></h3><p class="price">'+fmt(p.price)+'</p></div>'+
        '<p class="kind">'+TYPES[p.type].label+'</p><div class="swatches">'+p.colors.map(function(k){return '<span class="sw" title="'+COLORS[k].label+'" style="background:'+COLORS[k].sw+'"></span>'}).join('')+'</div></div></article>';
    }).join('');
    $('#count').textContent=list.length+(list.length===1?' design':' designs');
    chipsEl.querySelectorAll('.chip').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.filter===filter?'true':'false')});
  }
  chipsEl.addEventListener('click',function(e){var b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;renderGrid()});
  $('#sort').addEventListener('change',function(e){sort=e.target.value;renderGrid()});
  $('#cats').addEventListener('click',function(e){
    var b=e.target.closest('[data-cat]');if(!b)return;filter=b.dataset.cat;renderGrid();
    $('#shop').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  });
  gridEl.addEventListener('click',function(e){var b=e.target.closest('[data-open]');if(b)openProduct(b.dataset.open,b)});

  /* ---------- cart state ---------- */
  var cart=[];
  try{var raw=JSON.parse(localStorage.getItem('worn-bag')||'[]');if(Array.isArray(raw))cart=raw.filter(function(i){return BY[i.id]&&COLORS[i.color]&&i.qty>0})}catch(e){}
  function save(){try{localStorage.setItem('worn-bag',JSON.stringify(cart))}catch(e){}}
  function count(){return cart.reduce(function(s,i){return s+i.qty},0)}
  function subtotal(){return cart.reduce(function(s,i){return s+BY[i.id].price*i.qty},0)}
  function syncCount(){$('#bagCount').textContent=count()}

  /* ---------- overlays ---------- */
  var scrim=$('#scrim'),modal=$('#modal'),drawer=$('#drawer'),active=null,lastFocus=null;
  function lock(on){document.documentElement.style.overflow=on?'hidden':''}
  function openOverlay(el){
    lastFocus=document.activeElement;active=el;scrim.classList.add('on');el.classList.add('on');el.removeAttribute('inert');lock(true);
    setTimeout(function(){var f=el.querySelector('.x');(f||el).focus()},30);
  }
  function closeOverlay(){
    if(!active)return;
    active.classList.remove('on');if(active===drawer)active.setAttribute('inert','');
    scrim.classList.remove('on');lock(false);active=null;
    if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}
  }
  scrim.addEventListener('click',closeOverlay);
  $('#modalX').addEventListener('click',closeOverlay);
  $('#drawerX').addEventListener('click',closeOverlay);
  document.addEventListener('keydown',function(e){
    if(!active)return;
    if(e.key==='Escape'){closeOverlay();return}
    if(e.key==='Tab'){
      var f=[].slice.call(active.querySelectorAll('button,a[href],input,select,textarea,summary')).filter(function(x){return !x.disabled&&x.offsetParent!==null});
      if(!f.length)return;var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });

  /* ---------- product modal ---------- */
  var cur=null;
  function openProduct(id,trigger){
    var p=BY[id],t=TYPES[p.type];
    cur={p:p,color:p.colors[0],size:t.sizes.length===1?t.sizes[0]:null,qty:1};
    $('#mKind').textContent=t.label;
    $('#mName').textContent=p.name;
    $('#mPrice').textContent=fmt(p.price);
    $('#mDesc').textContent=t.spec;
    $('#mColors').innerHTML=p.colors.map(function(k){return '<button class="col-opt" type="button" data-color="'+k+'" aria-pressed="false"><span class="sw" style="background:'+COLORS[k].sw+'"></span>'+COLORS[k].label+'</button>'}).join('');
    $('#mSizes').innerHTML=t.sizes.map(function(s){return '<button class="opt" type="button" data-size="'+s+'" aria-pressed="false">'+s+'</button>'}).join('');
    var ch=t.chart;
    $('#mChart').innerHTML=ch?'<table class="size-table"><tr><th>Size</th>'+t.sizes.map(function(s){return '<th>'+s+'</th>'}).join('')+'</tr><tr><th>'+ch[0]+'</th>'+ch[1].map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr></table>':'<p style="margin-top:10px;color:var(--muted)">One size, about 38 \u00d7 42 cm with 60 cm handles.</p>';
    $('#mErr').textContent='';
    syncModal();
    lastFocus=trigger||document.activeElement;
    openOverlay(modal);lastFocus=trigger||lastFocus;
  }
  function syncModal(){
    var p=cur.p;
    $('#mStage').innerHTML=art(p.type,cur.color,p.pat,p.name+' in '+COLORS[cur.color].label)+(p.badge?'<span class="badge">'+p.badge+'</span>':'');
    $('#mColorName').textContent=COLORS[cur.color].label;
    $('#mColors').querySelectorAll('[data-color]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.color===cur.color?'true':'false')});
    $('#mSizes').querySelectorAll('[data-size]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.size===cur.size?'true':'false')});
    $('#mQty').textContent=cur.qty;
  }
  $('#mColors').addEventListener('click',function(e){var b=e.target.closest('[data-color]');if(!b)return;cur.color=b.dataset.color;syncModal()});
  $('#mSizes').addEventListener('click',function(e){var b=e.target.closest('[data-size]');if(!b)return;cur.size=b.dataset.size;$('#mErr').textContent='';syncModal()});
  $('#mMinus').addEventListener('click',function(){cur.qty=Math.max(1,cur.qty-1);syncModal()});
  $('#mPlus').addEventListener('click',function(){cur.qty=Math.min(20,cur.qty+1);syncModal()});
  $('#mAdd').addEventListener('click',function(){
    if(!cur.size){$('#mErr').textContent='Choose a size to add this piece to your bag.';var f=$('#mSizes button');if(f)f.focus();return}
    var hit=cart.filter(function(i){return i.id===cur.p.id&&i.color===cur.color&&i.size===cur.size})[0];
    if(hit)hit.qty=Math.min(20,hit.qty+cur.qty);else cart.push({id:cur.p.id,color:cur.color,size:cur.size,qty:cur.qty});
    save();syncCount();
    var name=cur.p.name;closeOverlay();toast(name+' added to your bag');
  });

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg){
    $('#toastText').textContent=msg;$('#toast').classList.add('on');
    clearTimeout(toastTimer);toastTimer=setTimeout(function(){$('#toast').classList.remove('on')},3600);
  }
  $('#toastBtn').addEventListener('click',function(){$('#toast').classList.remove('on');openBag()});

  /* ---------- bag drawer ---------- */
  var view='cart',orderText='';
  var dBody=$('#dBody'),dFoot=$('#dFoot'),dTitle=$('#dTitle');
  function openBag(){view='cart';renderDrawer();openOverlay(drawer)}
  $('#bagBtn').addEventListener('click',openBag);

  function renderDrawer(){
    if(view==='cart')renderCart();else if(view==='form')renderForm();else renderDone();
  }
  function renderCart(){
    dTitle.textContent='Your bag ('+count()+')';
    if(!cart.length){
      dBody.innerHTML='<div class="empty"><h3>Your bag is empty</h3><p>Add a tee, sweater, joggers or tote to get started.</p><button class="btn btn-primary" id="goShop" type="button">Browse the shop</button></div>';
      dFoot.innerHTML='';dFoot.hidden=true;
      $('#goShop').addEventListener('click',function(){closeOverlay();$('#shop').scrollIntoView({behavior:reduce?'auto':'smooth'})});
      return;
    }
    dFoot.hidden=false;
    dBody.innerHTML=cart.map(function(it,idx){
      var p=BY[it.id];
      return '<div class="item"><div class="stage">'+art(p.type,it.color,p.pat,'')+'</div><div><h3>'+p.name+'</h3><p class="variant">'+COLORS[it.color].label+' \u00b7 '+it.size+'</p>'+
        '<div class="item-row"><div class="qty"><button type="button" data-dec="'+idx+'" aria-label="Decrease quantity">&minus;</button><output>'+it.qty+'</output><button type="button" data-inc="'+idx+'" aria-label="Increase quantity">+</button></div><strong style="font-variant-numeric:tabular-nums">'+fmt(p.price*it.qty)+'</strong></div>'+
        '<button class="link-btn" type="button" data-rm="'+idx+'">Remove</button></div></div>';
    }).join('');
    dFoot.innerHTML='<div class="line-row"><span>Subtotal</span><span>'+fmt(subtotal())+'</span></div><p class="note">Delivery is confirmed with you before anything ships.</p><div class="foot-btns"><button class="btn btn-primary" id="toForm" type="button">Checkout</button><button class="btn btn-ghost" id="keep" type="button">Keep shopping</button></div>';
    $('#toForm').addEventListener('click',function(){view='form';renderDrawer();dBody.scrollTop=0});
    $('#keep').addEventListener('click',closeOverlay);
  }
  dBody.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||view!=='cart')return;
    var d=b.dataset;
    if(d.inc!==undefined){var i=cart[+d.inc];i.qty=Math.min(20,i.qty+1)}
    else if(d.dec!==undefined){var j=cart[+d.dec];j.qty=Math.max(1,j.qty-1)}
    else if(d.rm!==undefined){cart.splice(+d.rm,1)}
    else return;
    save();syncCount();renderCart();
  });

  var PAY={cod:'Cash on delivery',transfer:'Bank or mobile transfer',online:'Pay online'};
  function payMethods(){
    var m=[];
    if(CFG.cod!==false)m.push({id:'cod',hint:'Pay when your order arrives.'});
    if(CFG.transfer)m.push({id:'transfer',hint:'Account details appear after you review your order.'});
    if(/^https:\/\//.test(CFG.payLink||''))m.push({id:'online',hint:'A secure payment link appears after you review your order.'});
    if(!m.length)m.push({id:'cod',hint:'Pay when your order arrives.'});
    return m;
  }
  var payId='cod';
  function renderForm(){
    dTitle.textContent='Delivery details';
    var pm=payMethods();
    dBody.innerHTML='<button class="link-btn" type="button" id="back">&larr; Back to bag</button>'+
      '<form class="form" id="orderForm" novalidate>'+
      '<label for="fName">Full name<input id="fName" name="name" type="text" autocomplete="name" required></label>'+
      '<label for="fPhone">Phone number<input id="fPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>'+
      '<label for="fCity">City<input id="fCity" name="city" type="text" autocomplete="address-level2" required></label>'+
      '<label for="fAddr">Delivery address<textarea id="fAddr" name="addr" autocomplete="street-address" required></textarea></label>'+
      '<label for="fNote">Note (optional)<textarea id="fNote" name="note" placeholder="Anything we should know?"></textarea></label>'+
      '<fieldset class="pay-fs"><legend>How would you like to pay?</legend><div class="pay-opts">'+
      pm.map(function(m,i){return '<label class="pay-opt"><input type="radio" name="pay" value="'+m.id+'"'+((m.id===payId||(i===0&&!pm.some(function(x){return x.id===payId})))?' checked':'')+'><span>'+PAY[m.id]+'<small>'+m.hint+'</small></span></label>'}).join('')+
      '</div></fieldset><p class="err" id="fErr" role="alert"></p></form>';
    dFoot.hidden=false;
    dFoot.innerHTML='<div class="line-row"><span>Subtotal</span><span>'+fmt(subtotal())+'</span></div><p class="note">Delivery cost is confirmed with you before anything ships.</p><div class="foot-btns"><button class="btn btn-primary" id="review" type="button">Review order</button></div>';
    $('#back').addEventListener('click',function(){view='cart';renderDrawer()});
    $('#review').addEventListener('click',submitForm);
    $('#orderForm').addEventListener('submit',function(e){e.preventDefault();submitForm()});
  }
  function submitForm(){
    var ids=['fName','fPhone','fCity','fAddr'],bad=null;
    ids.forEach(function(id){var el=document.getElementById(id);var ok=el.value.trim().length>1;el.classList.toggle('bad',!ok);if(!ok&&!bad)bad=el});
    var ph=$('#fPhone').value.replace(/\D/g,'');
    if(!bad&&ph.length<8){$('#fPhone').classList.add('bad');bad=$('#fPhone')}
    if(bad){$('#fErr').textContent='Please complete the highlighted fields.';bad.focus();return}
    var chosen=document.querySelector('input[name=pay]:checked');payId=chosen?chosen.value:'cod';
    var lines=cart.map(function(it){var p=BY[it.id];return it.qty+' \u00d7 '+p.name+' ('+COLORS[it.color].label+', '+it.size+') \u2014 '+fmt(p.price*it.qty)});
    var note=$('#fNote').value.trim();
    orderText=[CFG.brand+' order','Name: '+$('#fName').value.trim(),'Phone: '+$('#fPhone').value.trim(),'City: '+$('#fCity').value.trim(),'Address: '+$('#fAddr').value.trim()].concat(note?['Note: '+note]:[]).concat(['','Items:'],lines,['','Subtotal: '+fmt(subtotal()),'Payment: '+PAY[payId]]).join('\n');
    view='done';renderDrawer();dBody.scrollTop=0;
  }
  function renderDone(){
    dTitle.textContent='Your order';
    var wa=(CFG.whatsapp||'').replace(/\D/g,'');
    var intro=wa?'Check your order below, then tap <strong>Send order on WhatsApp</strong>.':'Copy this summary and send it to <strong>'+esc(CFG.contact)+'</strong>.';
    var extra='';
    if(payId==='cod')extra='<p class="pay-note">You pay when your order arrives. Nothing to pay now.</p>';
    if(payId==='transfer')extra='<div class="pay-box"><strong>Transfer details</strong><p class="plain" id="trDetails"></p><button class="btn btn-soft" id="copyTr" type="button" style="margin-top:12px;padding:9px 18px">Copy details</button></div><p class="pay-note">Make the transfer, then send us the receipt with your order.</p>';
    if(payId==='online')extra='<p class="pay-note">Pay securely with the button below, then send us your order so we can match it.</p><a class="btn btn-soft" id="payNow" target="_blank" rel="noopener noreferrer" style="margin-top:12px">Pay now ('+fmt(subtotal())+')</a>';
    dBody.innerHTML='<p style="padding-top:12px">'+intro+'</p>'+extra+'<pre class="summary" id="sumText"></pre><p class="err" id="copyMsg" role="status" style="color:var(--ink)"></p>';
    $('#sumText').textContent=orderText;
    if(payId==='transfer'){$('#trDetails').textContent=CFG.transfer;$('#copyTr').addEventListener('click',function(){copyText(CFG.transfer,$('#trDetails'),$('#copyMsg'))})}
    if(payId==='online')$('#payNow').setAttribute('href',CFG.payLink);
    dFoot.hidden=false;
    var main=wa?'<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+wa+'?text='+encodeURIComponent(orderText)+'">Send order on WhatsApp</a><button class="btn btn-soft" id="copyOrder" type="button">Copy order summary</button>':'<button class="btn btn-primary" id="copyOrder" type="button">Copy order summary</button>';
    dFoot.innerHTML='<div class="foot-btns">'+main+'<button class="btn btn-ghost" id="editOrder" type="button">Edit details</button><button class="link-btn" id="newOrder" type="button">Order sent? Empty the bag</button></div>';
    $('#copyOrder').addEventListener('click',function(){copyText(orderText,$('#sumText'),$('#copyMsg'))});
    $('#editOrder').addEventListener('click',function(){view='form';renderDrawer()});
    $('#newOrder').addEventListener('click',function(){cart=[];save();syncCount();view='cart';renderDrawer()});
  }
  function copyText(text,node,msg){
    function fallback(){
      var r=document.createRange();r.selectNodeContents(node);var s=window.getSelection();s.removeAllRanges();s.addRange(r);
      msg.textContent='Select and copy the text above.';
    }
    try{navigator.clipboard.writeText(text).then(function(){msg.textContent='Copied. Now paste it in your message to us.'},fallback)}catch(e){fallback()}
  }
  $('#copyContact').addEventListener('click',function(){
    copyText(CFG.contact,$('#contactText'),{set textContent(v){$('#copyContact').textContent=/Copied/.test(v)?'Copied':'Copy'}});
  });
  $('#contactText').textContent=CFG.contact;

  renderGrid();syncCount();
})();
