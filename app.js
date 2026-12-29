(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hash(s){var h=5381;for(var i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0}return 'h'+(h>>>0).toString(36)}
function uid(){return 'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function safeUrl(u){return /^https?:\/\//.test(u)?u:'#'}

/* ---------- data store: everything stays on this device ---------- */
var COLS=['settings','appointments','questions','checks','custom','worklog','hospitals','private'];
var S={},LSK='tiflna.v1';
function lsLoad(){var o={};try{o=JSON.parse(localStorage.getItem(LSK)||'{}')||{}}catch(e){}COLS.forEach(function(c){S[c]=Array.isArray(o[c])?o[c]:[]})}
function dump(){var o={};COLS.forEach(function(c){o[c]=S[c]});return o}
function lsSave(){try{localStorage.setItem(LSK,JSON.stringify(dump()));banner('');return true}catch(e){banner('ما انحفظ التعديل. يمكن ذاكرة المتصفح مليانة أو التصفح خاص.');return false}}
function banner(t){var b=$('#banner');b.textContent=t;b.hidden=!t}
function get(c,id){return S[c].find(function(x){return x.id===id})}
function store(c,id,data){var cur=get(c,id),m=Object.assign({},cur||{},data);m.id=id;if(cur)S[c][S[c].indexOf(cur)]=m;else S[c].push(m)}
function put(c,id,data,quiet){store(c,id,data);lsSave();if(!quiet)render(true)}
function del(c,id){S[c]=S[c].filter(function(x){return x.id!==id});lsSave();render(true)}
var pendingRender=false;
function init(){
  lsLoad();render();
  window.addEventListener('storage',function(e){if(e.key===LSK){lsLoad();render()}});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
}

/* ---------- moving data between two phones ---------- */
function exportData(){
  var txt=JSON.stringify({app:'tiflna',v:1,data:dump()}),name='tiflna-'+iso(today())+'.txt',f=new File([txt],name,{type:'text/plain'});
  function save(){var u=URL.createObjectURL(f),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},5000)}
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(e){if(e.name!=='AbortError')save()});
  else save();
}
function okDoc(c,x){
  if(!x||typeof x!=='object'||typeof x.id!=='string'||!/^[\w-]{1,60}$/.test(x.id))return false;
  if(['date','et'].some(function(k){return x[k]&&!/^\d{4}-\d\d-\d\d$/.test(x[k])}))return false;
  if((c==='questions'||c==='custom'||c==='worklog')&&typeof x.text!=='string')return false;
  if(c==='checks'&&(!x.done||typeof x.done!=='object'))return false;
  if(c==='private'&&!(Array.isArray(x.rows)&&x.rows.every(Array.isArray)))return false;
  return !(x.favs&&!Array.isArray(x.favs));
}
function importData(file){
  file.text().then(function(t){
    var o=JSON.parse(t);if(o.app!=='tiflna'||!o.data)throw 0;var n=0;
    COLS.forEach(function(c){(Array.isArray(o.data[c])?o.data[c]:[]).forEach(function(x){
      if(!okDoc(c,x))return;var cur=get(c,x.id),y=Object.assign({},x);
      if(cur&&c==='checks')y.done=Object.assign({},cur.done,x.done);
      if(cur&&c==='settings')y.favs=(cur.favs||[]).concat((x.favs||[]).filter(function(f){return (cur.favs||[]).indexOf(f)<0}));
      store(c,x.id,y);n++;
    })});
    ui.week=null;var ok=lsSave();if(tab==='data')ui.msg=ok?(n?'تمام، وصلت البيانات.':'الملف فاضي.'):'';render(true);
  }).catch(function(){var m=$('#impMsg');if(m)m.textContent='هالملف مو نسخة من «طفلنا الصغير».'});
}
var IMPORT='<input type="file" id="impIn" hidden><button class="btn soft wide mt" data-act="import">استيراد ملف</button><div id="impMsg" class="err" role="status"></div>';
function vData(){var m=ui.msg||'';ui.msg='';return back()+head('link','نقل البيانات','بين موبايلين أو كنسخة احتياط')
  +'<section class="card"><h3>إرسال بياناتنا</h3><p>بيطلع ملف فيه المواعيد والأسئلة والقوائم والملاحظات. ابعتوه للموبايل التاني.</p><button class="btn wide mt" data-act="export">تصدير ملف</button></section>'
  +'<section class="card"><h3>استلام بيانات</h3><p>الملف بينضاف على الموجود. إذا نفس الشي متغيّر عند الاتنين، بيمشي اللي بالملف. واللي محذوف عند واحد ما بينحذف عند التاني.</p>'+IMPORT.replace('role="status">','role="status">'+esc(m))+'</section>'
  +'<p class="muted sm">كل شي محفوظ على هالجهاز بس. إذا مسحتوا بيانات المتصفح بتروح، فاعملوا نسخة كل فترة.</p>'}
function vWelcome(){return '<section class="hero"><h1>طفلنا الصغير</h1>'+ART.womb(12)+'<p>إمتى موعد الولادة المتوقع؟</p><label class="f" for="etIn">التاريخ</label><input id="etIn" type="date"><p class="muted sm mt">بتلاقوه بالـ Mutterpass تحت اسم Entbindungstermin. فيكم تغيّروه بعدين.</p><button class="btn wide mt" data-act="saveET">يلا نبلّش</button></section><section class="card mt"><h3>عندكم ملف بيانات؟</h3>'+IMPORT+'</section>'}

/* ---------- dates ---------- */
var DAY=86400000;
function pd(s){if(!s)return null;var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12)}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function addDays(d,n){return new Date(d.getTime()+n*DAY)}
var F1=new Intl.DateTimeFormat('ar-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
var F2=new Intl.DateTimeFormat('ar-u-nu-latn',{day:'numeric',month:'long'});
function fmt(d){return F1.format(d)}function fmtS(d){return F2.format(d)}
function settings(){return get('settings','main')||{}}
function ET(){var s=settings();return pd(s.et)||addDays(today(),200)}
function LMP(){return addDays(ET(),-280)}
function gest(d){var n=Math.floor((d.getTime()-LMP().getTime())/DAY);return {w:Math.floor(n/7),d:((n%7)+7)%7,n:n}}
function ssw(d){var g=gest(d);return g.n<0?'':g.w+'+'+g.d}
function weekDate(w){return addDays(LMP(),w*7)}

/* ---------- static data ---------- */
var D={weeks:[],vocab:[],lists:[],elt:[],hosp:[]};
function loadJSON(n){return fetch('data/'+n+'.json').then(function(r){return r.json()})}
var loaded=Promise.all([loadJSON('weeks'),loadJSON('vocab'),loadJSON('lists'),loadJSON('elterngeld'),loadJSON('hospitals')]).then(function(a){D.weeks=a[0].weeks;D.vocab=a[1];D.lists=a[2];D.elt=a[3];D.hosp=a[4];render()}).catch(function(){var m=$('#view');m.innerHTML='<div class="empty">ما قدرت أحمّل المحتوى. جرّب تحدّث الصفحة.</div>'});


/* ---------- words ---------- */
function weeksWord(n){return n===1?'أسبوع':n===2?'أسبوعين':n<=10?n+' أسابيع':n+' أسبوع'}
function daysWord(n){return n===1?'يوم':n===2?'يومين':n<=10?n+' أيام':n+' يوم'}
function age(g){return weeksWord(g.w)+(g.d?' و'+daysWord(g.d):'')}
function inDays(d){var n=Math.round((d-today())/DAY);return n===0?'اليوم':n===1?'بكرا':n===2?'بعد بكرا':'بعد '+daysWord(n)}
function tri(w){return w<13?'الثلث الأول':w<28?'الثلث التاني':'الثلث التالت'}

/* ---------- navigation ---------- */
var TABS=['home','appts','weeks','lists','more','dict','elt','hosp','work','links','data'];
var PARENT={dict:'more',elt:'more',hosp:'more',work:'more',links:'more',data:'more'};
var ui={week:null,group:null,cat:null,q:'',open:{},draft:{},ask:null};
function fromHash(){var t=(location.hash||'#home').slice(1);if(t==='docs')t='more';return TABS.indexOf(t)<0?'home':t}
var tab=fromHash();
function setTab(t){tab=t;ui.group=null;ui.cat=null;ui.q='';ui.ask=null;try{history.replaceState(null,'','#'+t)}catch(e){}render(true);window.scrollTo(0,0)}
function typing(){var a=document.activeElement;return a&&$('#view').contains(a)&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&!/checkbox|range/.test(a.type)))}
function render(force){
  if(!force&&typing()){pendingRender=true;return}
  pendingRender=false;
  $$('#tabs button').forEach(function(b){var on=b.dataset.tab===(PARENT[tab]||tab);b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  var v=$('#view');
  if(!D.weeks.length){v.innerHTML='<div class="empty">'+ART.pic('booties')+'لحظة…</div>';return}
  if(!settings().et&&(tab==='home'||tab==='weeks')){v.innerHTML=vWelcome();return}
  v.innerHTML=({home:vHome,appts:vAppts,weeks:vWeeks,lists:vLists,more:vMore,dict:vDict,elt:vElt,hosp:vHosp,work:vWork,links:vLinks,data:vData})[tab]();
}
document.addEventListener('focusout',function(){if(pendingRender)setTimeout(function(){if(pendingRender)render()},300)});

/* ---------- shared bits ---------- */
function weekInfo(w){var k=Math.max(4,Math.min(40,w));return D.weeks.find(function(x){return x.w===k})}
function itemsOf(l){return l.items.map(function(it){return {id:hash(l.id+it.de),de:it.de,ar:it.ar}}).concat(S.custom.filter(function(x){return x.list===l.id}).map(function(x){return {id:x.id,de:'',ar:x.text,custom:true}}))}
function doneMap(l){var c=get('checks',l.id);return (c&&c.done)||{}}
function count(ls){var t=0,d=0;ls.forEach(function(l){var m=doneMap(l);itemsOf(l).forEach(function(i){t++;if(m[i.id])d++})});return {t:t,d:d}}
function byDate(a,b){return ((a.date||'9999')+(a.time||'')).localeCompare((b.date||'9999')+(b.time||''))}
function nextAppt(){var t=iso(today());return S.appointments.filter(function(a){return a.date&&a.date>=t}).sort(byDate)[0]}
function fold(id,title,body,extra){return '<details class="card" data-open="'+id+'"'+(ui.open[id]?' open':'')+'><summary><span class="grow">'+title+'</span>'+(extra||'')+'</summary><div class="mt">'+body+'</div></details>'}
function check(l,i,m){return '<label class="chk'+(m[i.id]?' done':'')+'"><input type="checkbox" data-act="tog" data-l="'+esc(l.id)+'" data-i="'+esc(i.id)+'"'+(m[i.id]?' checked':'')+'><span class="grow t">'+esc(i.ar||i.de)+(i.ar&&i.de?'<span class="de">'+esc(i.de.replace(/\s*\(Vorlage[^)]*\)/g,''))+'</span>':'')+'</span>'+(i.custom?'<button class="x" data-act="delCustom" data-id="'+esc(i.id)+'" aria-label="حذف">×</button>':'')+'</label>'}
function tile(color,art,title,sub,attrs){return '<button class="tile c-'+color+'" '+attrs+'>'+ART.pic(art)+esc(title)+(sub?'<small>'+esc(sub)+'</small>':'')+'</button>'}
function head(art,t,s){return '<div class="head">'+ART.pic(art)+'<div><h1>'+esc(t)+'</h1>'+(s?'<p class="muted">'+esc(s)+'</p>':'')+'</div></div>'}
function back(){return '<button class="back" data-go="more">رجوع</button>'}

/* ---------- home ---------- */
function milestones(){
  var et=ET(),ms=addDays(et,-42),l=MILES.map(function(m){return {t:m.t,a:weekDate(m.a),b:addDays(weekDate(m.b),6)}});
  l.push({t:'بداية إجازة الأمومة (Mutterschutz)',a:ms,b:ms});l.push({t:'الموعد المتوقع للولادة',a:et,b:et});l.push({t:'تقديم طلب Elterngeld، خلال 3 أشهر من الولادة',a:et,b:addDays(et,90)});
  return l;
}
function mileRow(m,td){return '<div class="mile'+(td>m.b?' done':'')+'"><i></i><div><b>'+esc(m.t)+'</b><div class="muted sm">'+(+m.a===+m.b?fmtS(m.a):'من '+fmtS(m.a)+' لـ '+fmtS(m.b))+'</div></div></div>'}
function vHome(){
  var td=today(),g=gest(td),et=ET(),left=Math.round((et-td)/DAY),wi=weekInfo(g.w),pct=Math.max(2,Math.min(100,Math.round(g.n/280*100))),na=nextAppt(),h='';
  h+='<section class="hero"><h1 style="font-size:1.25rem">طفلنا الصغير</h1>'+ART.womb(g.w);
  h+='<div class="age">'+(g.n<0?'قريباً':age(g))+'</div>'+(g.n>=0?'<div class="muted">عند الدكتورة بتنكتب <bdi>'+g.w+'+'+g.d+'</bdi></div>':'');
  h+='<div class="bar" role="progressbar" aria-label="تقدّم الحمل" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div>';
  h+='<div>'+(left>0?'باقي <b>'+daysWord(left)+'</b> لنشوفو':'صار وقت نشوفو')+'</div>';
  h+='<button class="linkbtn" data-act="editET">'+(!settings().est?'موعد الولادة '+fmtS(et):'موعد الولادة تقديري، صحّحوه من هون')+'</button></section>';
  if(g.n>=0)h+='<button class="fruitrow c-butter" style="border:0;width:100%" data-go="weeks">'+ART.fruit(wi.w)+'<span class="grow"><span class="muted">هالأسبوع حجمو متل</span><span class="big" style="display:block">'+esc(wi.fruit)+'</span><span class="sm muted">شوفوا شو عم يصير معو</span></span></button>';
  h+='<div class="tiles">'+tile('rose','cal','موعد جديد','','data-act="newAppt"')+tile('lilac','ask','سؤال للدكتورة','','data-act="newQ"')+tile('peach','bag','القوائم','','data-go="lists"')+tile('sage','book','القاموس','','data-go="dict"')+'</div>';
  h+='<h2>الموعد الجاي</h2>';
  if(na)h+='<button class="card row" style="width:100%;text-align:start" data-act="openAppt" data-id="'+esc(na.id)+'"><span class="pic">'+ART.pic('cal')+'</span><span class="grow"><span class="big" style="display:block">'+inDays(pd(na.date))+'</span><span>'+fmt(pd(na.date))+(na.time?'، الساعة '+esc(na.time):'')+'</span>'+(na.place?'<span class="muted" style="display:block">'+esc(na.place)+'</span>':'')+'</span></button>';
  else h+='<div class="card"><p>لسا ما سجّلتوا موعد جاي.</p><button class="btn soft wide mt" data-act="newAppt">سجّلوا الموعد</button></div>';
  /* three open tasks of the current stage */
  var stage=D.lists.filter(function(l){return l.group==='Schwangerschaft'}).slice(0,g.w<13?1:g.w<27?2:3),todo=[];
  stage.forEach(function(l){var m=doneMap(l);itemsOf(l).forEach(function(i){if(!m[i.id])todo.push([l,i])})});
  h+='<h2>شو علينا هلق</h2><section class="card">'+(todo.length?todo.slice(0,3).map(function(x){return check(x[0],x[1],{})}).join('')+(todo.length>3?'<button class="linkbtn" data-act="group" data-g="Schwangerschaft">شوفوا الباقي ('+(todo.length-3)+')</button>':''):'<p>خلصتوا كل شي لهالمرحلة. ارتاحوا.</p>')+'</section>';
  var ml=milestones(),nx=ml.filter(function(m){return td<=m.b}).slice(0,1);
  h+='<h2>المحطة الجاية</h2>'+(nx.length?'<section class="card">'+mileRow(nx[0],td)+'</section>':'')+fold('miles','كل محطات الحمل',ml.map(function(m){return mileRow(m,td)}).join('')+'<p class="muted sm mt">التواريخ تقريبية، والدكتورة بتحددها.</p>');
  h+=fold('sos','إمتى نروح فوراً عالدكتورة أو المشفى؟','<p>نزيف، وجع بطن قوي، نزول المي، وجع راس قوي مع زغللة بالعيون، أو الطفل صار يتحرك أقل بكتير (من الشهر السادس تقريباً).</p><a class="btn wide mt" style="display:grid;place-items:center;text-decoration:none" href="tel:112">بالطوارئ اتصلوا 112</a>');
  return h;
}

/* ---------- appointments ---------- */
function vAppts(){
  var t=iso(today()),all=S.appointments.slice().sort(byDate),up=all.filter(function(a){return !a.date||a.date>=t}),past=all.filter(function(a){return a.date&&a.date<t}).reverse();
  var h=head('cal','المواعيد','كل مواعيد الدكتورة بمكان واحد')+'<button class="btn wide" data-act="newAppt">موعد جديد</button>';
  function card(a,old){var d=pd(a.date);return '<button class="card" style="width:100%;text-align:start;display:block" data-act="openAppt" data-id="'+esc(a.id)+'"><span class="row between"><span class="big">'+(d?fmt(d):'بدون تاريخ')+'</span>'+(d&&!old?'<span class="tag c-rose">'+inDays(d)+'</span>':'')+'</span><span class="muted" style="display:block">'+esc([a.time?'الساعة '+a.time:'',a.place].filter(Boolean).join('، '))+'</span>'+(old?(a.notes?'<span style="display:block;white-space:pre-wrap;margin-top:6px">'+esc(a.notes)+'</span>':'<span class="linkbtn" style="display:inline-block;padding:0">اكتبوا شو قالت الدكتورة</span>'):'')+'</button>'}
  h+='<h2>الجايين</h2>'+(up.length?up.map(function(a){return card(a)}).join(''):'<div class="card muted">ما في مواعيد جاية لسا.</div>');
  var qs=S.questions.slice().sort(function(a,b){return (a.ts||0)-(b.ts||0)});
  h+='<h2>أسئلتنا للدكتورة</h2><section class="card">'+(qs.length?qs.map(function(q){return '<label class="chk'+(q.done?' done':'')+'"><input type="checkbox" data-act="togQ" data-id="'+esc(q.id)+'"'+(q.done?' checked':'')+'><span class="grow t">'+esc(q.text)+'</span><button class="x" data-act="delQ" data-id="'+esc(q.id)+'" aria-label="حذف السؤال">×</button></label>'}).join(''):'<p class="muted">كل ما خطر ببالكم سؤال، حطّوه هون.</p>')+'<button class="btn soft wide mt" data-act="newQ">إضافة سؤال</button></section>';
  if(past.length)h+='<h2>اللي خلصوا</h2>'+past.map(function(a){return card(a,true)}).join('');
  return h;
}
function apptForm(id){
  var a=(id&&get('appointments',id))||{},old=a.date&&a.date<=iso(today());
  function inp(i,l,v,x){return '<div class="grow"><label class="f" for="'+i+'">'+l+'</label><input id="'+i+'" value="'+esc(v||'')+'" '+(x||'')+'></div>'}
  return '<div class="row between"><h2 style="margin:0">'+(id?'الموعد':'موعد جديد')+'</h2><button class="x" data-act="closeSheet" aria-label="إغلاق">×</button></div>'
  +inp('fDate','أي يوم؟',a.date,'type="date"')+'<div class="muted sm" id="fSsw"></div>'
  +'<div class="row">'+inp('fTime','أي ساعة؟',a.time,'type="time"')+inp('fPlace','وين؟',a.place,'placeholder="عند الدكتورة"')+'</div>'
  +'<details class="mt"'+(old?' open':'')+'><summary>بعد الموعد: شو قالت الدكتورة؟</summary><textarea id="fNotes" rows="4" aria-label="ملاحظات الدكتورة" placeholder="اكتبوا سطرين أو تلاتة">'+esc(a.notes||'')+'</textarea><div class="row">'+inp('fW','الوزن (كغ)',a.weight,'inputmode="decimal"')+inp('fBP','الضغط',a.bp,'placeholder="120/80"')+'</div>'+inp('fNext','إمتى الموعد اللي بعدو؟',a.next)+'</details>'
  +'<div id="fErr" class="err" role="alert"></div><button class="btn wide mt" data-act="saveAppt" data-id="'+esc(id||'')+'">حفظ</button><div id="gcal" class="mt" style="text-align:center"></div>'
  +(id?'<button class="linkbtn" style="width:100%" data-act="delAppt" data-id="'+esc(id)+'">حذف الموعد</button>':'');
}
function gcalLink(a){
  if(!a.date||!a.time)return '';
  var p=a.date.split('-'),t=a.time.split(':'),s=new Date(+p[0],+p[1]-1,+p[2],+t[0],+t[1]),e=new Date(+s+3600000);
  function f(d){return iso(d).replace(/-/g,'')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00'}
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('موعد الدكتورة')+'&dates='+f(s)+'/'+f(e)+'&ctz=Europe%2FBerlin&location='+encodeURIComponent(a.place||'');
}
function hints(){
  var v=$('#fDate');if(!v)return;var d=pd(v.value),g=d&&gest(d);
  $('#fSsw').textContent=settings().et&&g&&g.n>=0&&g.w<=43?'بهاليوم الحمل بيكون '+age(g):'';
  var l=gcalLink({date:v.value,time:$('#fTime').value,place:$('#fPlace').value});
  $('#gcal').innerHTML=l?'<a href="'+esc(l)+'" target="_blank" rel="noopener">أضيفوه كمان لتقويم Google</a>':'';
}
function qForm(){return '<div class="row between"><h2 style="margin:0">سؤال للدكتورة</h2><button class="x" data-act="closeSheet" aria-label="إغلاق">×</button></div><label class="f" for="qIn">شو بدكم تسألوا؟</label><textarea id="qIn" rows="2"></textarea><button class="btn wide mt" data-act="addQ">إضافة</button><h3 style="margin:20px 0 10px">أو اختاروا سؤال جاهز</h3><div class="chips">'+QSUG.map(function(q,i){var on=S.questions.some(function(x){return x.text===q});return on?'':'<button class="chip" data-act="sugQ" data-i="'+i+'">'+esc(q)+'</button>'}).join('')+'</div>'}

/* ---------- baby, week by week ---------- */
function vWeeks(){
  var g=gest(today()),cur=Math.max(4,Math.min(40,g.w));if(ui.week==null)ui.week=cur;
  return '<section class="hero"><div class="stepper"><button class="arrow" data-act="wk" data-d="-1" aria-label="الأسبوع اللي قبل">›</button><b id="wkT"></b><button class="arrow" data-act="wk" data-d="1" aria-label="الأسبوع اللي بعد">‹</button></div><div id="wkA"></div><input type="range" id="wkR" min="4" max="40" value="'+ui.week+'" aria-label="اختاروا الأسبوع"></section><div id="wkB">'+'</div>';
}
function fillWeek(){
  if(!$('#wkA'))return;var w=ui.week,wi=weekInfo(w),cur=Math.max(4,Math.min(40,gest(today()).w));
  $('#wkT').textContent='الأسبوع '+w;$('#wkR').value=w;$('#wkA').innerHTML=ART.womb(w)+'<p><b>'+(w===cur?'نحنا هون هلق':'من '+fmtS(weekDate(w)))+'</b> <span class="muted">· '+tri(w)+'</span></p>';
  $$('.arrow').forEach(function(b){b.disabled=w+(+b.dataset.d)<4||w+(+b.dataset.d)>40});
  $('#wkB').innerHTML='<div class="fruitrow c-butter">'+ART.fruit(w)+'<div class="grow"><span class="muted">حجمو متل</span><div class="big">'+esc(wi.fruit)+'</div></div></div><section class="card mt"><div class="facts"><div class="c-lilac"><span class="muted sm">الطول</span><b>'+esc(wi.len)+'</b></div><div class="c-sage"><span class="muted sm">الوزن</span><b>'+esc(wi.wt==='—'?'خفيف كتير':wi.wt)+'</b></div></div><p class="mt big" style="font-weight:600">'+esc(wi.note)+'</p></section>'
  +(wi.todo?'<section class="card c-peach"><h3>شو نعمل هالأسبوع</h3><p>'+esc(wi.todo)+'</p></section>':'')
  +(w!==cur?'<button class="btn soft wide" data-act="wkNow">رجوع لأسبوعنا</button>':'')
  +'<p class="muted sm mt">الأرقام تقريبية، وكل طفل غير. لحد الأسبوع 19 منقيس من الراس للمقعدة، ومن الأسبوع 20 من الراس للكعب، مشان هيك الطول بيقفز.</p>';
}

/* ---------- lists ---------- */
var GR={Schwangerschaft:['rose','sprig'],Kliniktasche:['peach','bag'],Einkauf:['lilac','onesie'],Klinik:['sage','hosp'],Elterngeld:['butter','paper']};
function vLists(){
  var gs=[];['Schwangerschaft','Kliniktasche','Einkauf','Klinik','Elterngeld'].forEach(function(k){var ls=D.lists.filter(function(l){return l.group===k});if(ls.length)gs.push([k,ls])});
  if(!ui.group){
    var c=count(D.lists);
    return head('bag','القوائم',c.d?'خلصتوا '+c.d+' من '+c.t:'اختاروا قائمة وابدؤوا')+'<div class="tiles">'+gs.map(function(g){var n=count(g[1]);return tile(GR[g[0]][0],GR[g[0]][1],g[1][0].groupAr,n.d===n.t?'خلصت كلها':n.d+' من '+n.t,'data-act="group" data-g="'+g[0]+'"')}).join('')+'</div>';
  }
  var ls=(gs.find(function(g){return g[0]===ui.group})||gs[0])[1],n=count(ls);
  var h='<button class="back" data-act="group" data-g="">كل القوائم</button>'+head(GR[ui.group][1],ls[0].groupAr,n.d+' من '+n.t+(n.d===n.t?'، خلصت كلها':''))+'<div class="bar" style="background:var(--line);margin-top:0"><i style="width:'+Math.round(n.d/n.t*100)+'%"></i></div>';
  ls.forEach(function(l){var m=doneMap(l);h+='<h2>'+esc((l.ar||l.de).replace(/\s*\(das Wichtigste!\)/,''))+'</h2><section class="card">'+itemsOf(l).map(function(i){return check(l,i,m)}).join('')+'<div class="row mt"><input placeholder="إضافة شي للقائمة" aria-label="إضافة شي للقائمة" data-addin="'+esc(l.id)+'" data-draft="add-'+esc(l.id)+'" value="'+esc(ui.draft['add-'+l.id]||'')+'"><button class="btn soft" data-act="addCustom" data-l="'+esc(l.id)+'">إضافة</button></div></section>'});
  return h;
}

/* ---------- more ---------- */
function phrases(){return (get('private','phrases')||{}).rows||PHRASES}
function vMore(){return head('sprig','المزيد','')+'<div class="tiles">'+tile('sage','book','القاموس','عربي وألماني','data-go="dict"')+tile('butter','paper','Elterngeld','الخطة والطلب','data-go="elt"')+tile('rose','hosp','المشافي','وين منولد؟','data-go="hosp"')+tile('peach','work','الشغل','سجلّ وجمل جاهزة','data-go="work"')+tile('lilac','link','روابط وأرقام','','data-go="links"')+tile('rose','booties','نقل البيانات','للموبايل التاني','data-go="data"')+'</div>'}
function vElt(){
  var plan=(get('private','plan')||{}).rows;
  return back()+head('paper','Elterngeld','مصاري الأهل بعد الولادة')+(plan?'<section class="card"><h3>خطتكم المقترحة</h3><div class="scroll-x"><table><tr><th>شهر الطفل</th><th>الماما</th><th>البابا</th></tr>'+plan.map(function(r){return '<tr><td><bdi>'+esc(r[0])+'</bdi></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>'}).join('')+'</table></div><p class="muted sm mt">المبالغ تقديرية، والدائرة هي اللي بتحسبها.</p></section>':'')+'<button class="btn soft wide" style="margin-bottom:12px" data-act="group" data-g="Elterngeld">قائمة الأوراق المطلوبة</button>'
  +D.elt.map(function(s,i){return fold('e'+i,esc(s.ar||s.de),s.items.map(function(it){return '<div class="li">'+esc(it.ar||it.de)+(it.ar?'<span class="de">'+esc(it.de)+'</span>':'')+'</div>'}).join(''))}).join('');
}
function vHosp(){
  var fav=settings().favs||[],l=D.hosp.map(function(x){return {x:x,id:hash(x.name),f:fav.indexOf(hash(x.name))>=0}}).sort(function(a,b){return b.f-a.f});
  return back()+head('hosp','المشافي','افتحوا أي مشفى، والمفضّل بيطلع فوق')+l.map(function(o){var x=o.x,hn=get('hospitals',o.id)||{};
    return fold('p'+o.id,esc(x.name),'<span class="tag c-lilac" style="white-space:normal"><bdi>'+esc(x.level)+'</bdi></span>'+(x.ar?'<p class="mt">'+esc(x.ar)+'</p>':'')+'<span class="de mt">'+esc(x.addr)+'</span>'+(x.tel?'<a class="go" href="tel:'+esc(x.tel.replace(/[^\d+]/g,''))+'"><span>اتصال <bdi dir="ltr">'+esc(x.tel)+'</bdi></span></a>':'')+x.links.map(function(k){return '<a class="go" href="'+esc(safeUrl(k.u))+'" target="_blank" rel="noopener">'+esc(k.t)+'</a>'}).join('')
    +'<button class="btn wide mt '+(o.f?'soft':'')+'" data-act="fav" data-id="'+o.id+'">'+(o.f?'شيلوه من المفضّلة':'عجبنا، حطّوه بالمفضّلة')+'</button><label class="f" for="n'+o.id+'">ملاحظاتنا</label><textarea id="n'+o.id+'" data-hnote="'+o.id+'" rows="3">'+esc(hn.note||'')+'</textarea>',o.f?'<span class="tag c-rose">مفضّل</span>':'')}).join('');
}
function vWork(){
  var logs=S.worklog.slice().sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
  return back()+head('work','الشغل','الحقوق وحماية الأمومة')+'<section class="card"><h3>شو صار اليوم؟</h3><p class="muted sm">سجّلوا كل حكي أو رسالة، بيفيد كإثبات.</p><label class="f" for="wlD">التاريخ</label><input id="wlD" type="date" data-draft="wlD" value="'+esc(ui.draft.wlD||iso(today()))+'"><label class="f" for="wlT">مين حكى وشو قال؟</label><textarea id="wlT" data-draft="wlT" rows="3">'+esc(ui.draft.wlT||'')+'</textarea><button class="btn wide mt" data-act="addLog">حفظ</button></section>'
  +logs.map(function(l){return '<article class="card"><div class="row between"><b>'+(l.date?fmt(pd(l.date)):'')+'</b><button class="x" data-act="delLog" data-id="'+esc(l.id)+'" aria-label="حذف">×</button></div><div style="white-space:pre-wrap">'+esc(l.text)+'</div></article>'}).join('')
  +'<h2>جمل جاهزة بالألماني</h2>'+phrases().map(function(p,i){return fold('w'+i,esc(p[0]),'<div class="copy" lang="de">'+esc(p[1])+'</div><button class="btn soft wide" data-act="copy" data-i="'+i+'">نسخ</button>')}).join('')+'<p class="muted sm">معلومات عامة، وما بتغني عن محامي أو نقابة.</p>';
}
function vLinks(){
  return back()+head('link','روابط وأرقام','')+'<section class="card"><a class="go" href="tel:112"><span>الطوارئ <bdi>112</bdi></span></a><a class="go" href="tel:116117"><span>دكتور مناوب <bdi>116117</bdi></span></a><a class="go" href="tel:+4940428433072"><span>استشارة قانونية ÖRA <bdi dir="ltr">040 42843-3072</bdi></span></a></section>'
  +LINKS.map(function(g,i){return fold('l'+i,esc(g[0]),g[1].map(function(l){return '<a class="go" href="'+esc(safeUrl(l[1]))+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>'}).join(''))}).join('');
}

/* ---------- dictionary ---------- */
function norm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')}
function words(rows){return '<section class="card">'+rows.map(function(r){return '<div class="word"><b lang="de">'+esc(r[0])+'</b>'+esc(r[1])+'</div>'}).join('')+'</section>'}
function dictBody(){
  var q=norm(ui.q.trim()),pain=/وجع/.test(ui.q);
  if(q){var r=[];D.vocab.forEach(function(c){c.rows.forEach(function(x){if(norm(x[0]).indexOf(q)>=0||norm(x[1]).indexOf(q)>=0||(pain&&/ألم|آلام/.test(x[1])))r.push(x)})});return r.length?words(r):'<div class="empty">'+ART.pic('ask')+'ما لقينا هالكلمة. جرّبوا كلمة أقصر.</div>'}
  if(ui.cat!=null)return '<button class="back" data-act="cat" data-c="">كل المواضيع</button><h2 style="margin-top:4px">'+esc(D.vocab[ui.cat].ar)+'</h2>'+words(D.vocab[ui.cat].rows);
  var C=['rose','lilac','sage','butter','peach'];
  return '<div class="tiles">'+D.vocab.map(function(c,i){return '<button class="tile c-'+C[i%5]+'" data-act="cat" data-c="'+i+'">'+esc(c.ar)+'<small>'+c.rows.length+' كلمة وجملة</small></button>'}).join('')+'</div>';
}
function vDict(){return back()+head('book','القاموس','اكتبوا كلمة عربي أو ألماني')+'<input id="dq" type="search" placeholder="مثلاً: وجع أو Baby" aria-label="بحث بالقاموس" value="'+esc(ui.q)+'"><div id="dres" class="mt">'+dictBody()+'</div>'}

/* ---------- sheet ---------- */
var lastFocus=null;
function openSheet(x){lastFocus=document.activeElement;$('#sheetBody').innerHTML=x;$('#modal').hidden=false;$('.sheet').scrollTop=0;hints();var c=$('#sheetBody .x');if(c)c.focus()}
function closeSheet(){$('#modal').hidden=true;$('#sheetBody').innerHTML='';if(lastFocus&&document.contains(lastFocus))lastFocus.focus()}
$('#modal').addEventListener('click',function(e){if(e.target===$('#modal')&&!$('#sheetBody textarea'))closeSheet()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#modal').hidden)closeSheet()});

/* ---------- actions ---------- */
function addQ(t){t=(t||'').trim();if(t){put('questions',uid(),{text:t,done:false,ts:Date.now()});return true}}
function addCustom(l){var t=(ui.draft['add-'+l]||'').trim();if(!t)return;ui.draft['add-'+l]='';put('custom',uid(),{list:l,text:t})}
/* deleting needs a second tap on the same button */
function sure(el){if(el.dataset.sure)return true;el.dataset.sure='1';el.dataset.was=el.textContent;el.style.width='auto';el.style.fontSize='1rem';el.textContent='أكيد حذف؟';setTimeout(function(){if(document.contains(el)){delete el.dataset.sure;el.textContent=el.dataset.was;el.style.fontSize='';el.style.width=''}},3500);return false}
document.addEventListener('click',function(e){
  var go=e.target.closest('[data-go]');if(go){setTab(go.dataset.go);return}
  var tb=e.target.closest('[data-tab]');if(tb){setTab(tb.dataset.tab);return}
  var el=e.target.closest('[data-act]');if(!el)return;var a=el.dataset.act,d=el.dataset;
  if(a==='tog'||a==='togQ')return;
  if(/^del/.test(a)){e.preventDefault();if(!sure(el))return;var c={delQ:'questions',delCustom:'custom',delLog:'worklog',delAppt:'appointments'}[a];if(a==='delAppt')closeSheet();del(c,d.id);return}
  switch(a){
    case 'export':exportData();break;
    case 'import':$('#impIn').click();break;
    case 'closeSheet':closeSheet();break;
    case 'editET':openSheet('<div class="row between"><h2 style="margin:0">موعد الولادة</h2><button class="x" data-act="closeSheet" aria-label="إغلاق">×</button></div><p>اكتبوا التاريخ اللي عطتكم ياه الدكتورة، وكل التطبيق بيتصحّح لحالو.</p><label class="f" for="etIn">التاريخ</label><input id="etIn" type="date" value="'+iso(ET())+'"><p class="muted sm mt">بتلاقوه بالـ Mutterpass تحت اسم Entbindungstermin.</p><button class="btn wide mt" data-act="saveET">حفظ</button>');break;
    case 'saveET':var v=$('#etIn').value;if(/^\d{4}-\d\d-\d\d$/.test(v)){ui.week=null;closeSheet();put('settings','main',{et:v,est:false})}break;
    case 'newAppt':openSheet(apptForm(null));break;
    case 'openAppt':openSheet(apptForm(d.id));break;
    case 'saveAppt':if(!$('#fDate').value){$('#fErr').textContent='اختاروا اليوم أول شي.';$('#fDate').focus();break}
      var x={date:$('#fDate').value,time:$('#fTime').value,place:$('#fPlace').value.trim(),weight:$('#fW').value.trim(),bp:$('#fBP').value.trim(),notes:$('#fNotes').value.trim(),next:$('#fNext').value.trim()};closeSheet();put('appointments',d.id||uid(),x);break;
    case 'newQ':openSheet(qForm());break;
    case 'addQ':if(addQ($('#qIn').value)){closeSheet();setTab('appts')}else $('#qIn').focus();break;
    case 'sugQ':addQ(QSUG[+d.i]);el.textContent='انضاف';el.disabled=true;break;
    case 'wk':ui.week=Math.max(4,Math.min(40,ui.week+(+d.d)));fillWeek();break;
    case 'wkNow':ui.week=null;render(true);window.scrollTo(0,0);break;
    case 'group':if(tab!=='lists')setTab('lists');ui.group=d.g||null;render(true);window.scrollTo(0,0);break;
    case 'cat':ui.cat=d.c===''?null:+d.c;$('#dres').innerHTML=dictBody();window.scrollTo(0,0);break;
    case 'addCustom':addCustom(d.l);break;
    case 'fav':var f=(settings().favs||[]).slice(),k=f.indexOf(d.id);if(k>=0)f.splice(k,1);else f.push(d.id);put('settings','main',{favs:f});break;
    case 'addLog':var t=$('#wlT').value.trim();if(t){var dt=$('#wlD').value;ui.draft.wlT='';ui.draft.wlD='';put('worklog',uid(),{date:dt,text:t})}else $('#wlT').focus();break;
    case 'copy':(navigator.clipboard?navigator.clipboard.writeText(phrases()[+d.i][1]):Promise.reject()).then(function(){el.textContent='انتسخ'},function(){el.textContent='اضغطوا مطوّل عالنص وانسخوه'});break;
  }
});
document.addEventListener('toggle',function(e){var k=e.target.dataset&&e.target.dataset.open;if(k&&document.contains(e.target))ui.open[k]=e.target.open},true);
document.addEventListener('input',function(e){var t=e.target;
  if(t.id==='dq'){ui.q=t.value;ui.cat=null;$('#dres').innerHTML=dictBody()}
  else if(t.id==='wkR'){ui.week=+t.value;fillWeek()}
  else if(t.dataset.draft)ui.draft[t.dataset.draft]=t.value;
  else if($('#sheetBody').contains(t))hints();
});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.addin){e.preventDefault();addCustom(e.target.dataset.addin)}});
document.addEventListener('change',function(e){var t=e.target,d=t.dataset;
  if(t.id==='impIn'){if(t.files[0])importData(t.files[0]);t.value=''}
  else if(d.act==='tog'){var m=Object.assign({},doneMap({id:d.l}));if(t.checked)m[d.i]=true;else delete m[d.i];put('checks',d.l,{done:m})}
  else if(d.act==='togQ')put('questions',d.id,{done:t.checked});
  else if(d.hnote){put('hospitals',d.hnote,{note:t.value},true)}
});
window.addEventListener('hashchange',function(){var t=fromHash();if(t!==tab)setTab(t)});
var _r=render;render=function(f){_r(f);if(tab==='weeks'&&!pendingRender)fillWeek()};
init();
})();
