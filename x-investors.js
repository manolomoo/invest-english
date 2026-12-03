/* X 投資名人共用渲染器：讀 data/{author}.json，依 ?who= 篩選。
   minervini.html 設 window.XI_DEFAULT_WHO="minervini"，舊連結與 ?hl= 仍可用。 */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var AUTHORS=[
  {id:"minervini",name:"Mark Minervini",handle:"markminervini",data:"data/minervini.json",audio:"minervini-audio.js",short:"Minervini"},
  {id:"ackman",name:"Bill Ackman",handle:"BillAckman",data:"data/ackman.json",audio:"ackman-audio.js",short:"Ackman"}
];
var VER=window.PAGEVER||"1";
var rate=1, token=0, allPosts=[], who="all", DATA={};

function play(t){try{stopAll();TTS.unlock();TTS.play(t,rate)}catch(e){}}
function toast(m){var t=el("div","mv-toast",m);document.body.appendChild(t);setTimeout(function(){t.remove()},1800)}
function fmt(iso){try{return new Intl.DateTimeFormat("zh-TW",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(iso))+"（台北時間）"}catch(e){return iso}}
function addMW(v,aid){try{if(!window.MW)return;MW.add({w:v.w,zh:v.zh,s:v.ex,l:aid||"x-investors",n:0,t:Date.now()});toast("已加入「"+v.w+"」到我的單字")}catch(e){}}
function stopAll(){token++;try{TTS.cancel()}catch(e){}document.querySelectorAll(".mv-s.on").forEach(function(x){x.classList.remove("on")});document.querySelectorAll(".mv-all").forEach(function(x){x.classList.remove("on")})}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function escText(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function reEsc(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function hlWords(s,vocab){var terms=[],seen={};(vocab||[]).forEach(function(v){var w=String(v&&v.w||"").trim();if(w.length>1&&!seen[w.toLowerCase()]){seen[w.toLowerCase()]=1;terms.push(w)}});terms.sort(function(a,b){return b.length-a.length});
  if(!terms.length)return escText(s);
  var rx;try{rx=new RegExp("(^|[^A-Za-z])("+terms.map(reEsc).join("|")+")(?:'s|s|es|ed|ing)?(?![A-Za-z])","gi")}catch(e){return escText(s)}
  var out="",last=0,m;while((m=rx.exec(s))){var st=m.index+m[1].length,en=rx.lastIndex,lemma=m[2];for(var ti=0;ti<terms.length;ti++)if(terms[ti].toLowerCase()===m[2].toLowerCase()){lemma=terms[ti];break}out+=escText(s.slice(last,st))+'<mark class="kw" data-w="'+escText(lemma)+'">'+escText(s.slice(st,en))+"</mark>";last=en}
  return out+escText(s.slice(last))}
function zhOn(){return !($("mvlist")&&$("mvlist").classList.contains("mv-hide"))}
function setZh(on){if($("mvlist"))$("mvlist").classList.toggle("mv-hide",!on);document.querySelectorAll("[data-a=zh]").forEach(function(b){b.textContent=on?"隱藏中文":"顯示中文"})}
function paramWho(){try{var q=new URLSearchParams(location.search).get("who");if(q)return q}catch(e){}return window.XI_DEFAULT_WHO||"all"}

function actBtn(icon,label){var b=el("button","mv-act",icon);b.type="button";b.setAttribute("aria-label",label);return b}

function sentences(p){var d=el("div","mv-pn");var rows=[];
  function mark(i){rows.forEach(function(r,k){r.classList.toggle("on",k===i)})}
  function playOne(i,my){
    mark(i);rows[i].scrollIntoView({block:"nearest",behavior:"smooth"});
    return TTS.play(p.sentences[i].en,rate).then(function(dur){return !(dur===null||my!==token)})}
  function one(i){stopAll();var my=token;try{TTS.unlock()}catch(e){}playOne(i,my).then(function(ok){if(ok&&my===token)mark(-1)})}
  var ctrl=el("div","row ctrl");
  var all=el("button","b p mv-all","▶ 全文連播");all.type="button";all.setAttribute("aria-label","全文連續播放");
  var st=el("button","b","⏹ 停止");st.type="button";st.onclick=function(){stopAll()};
  var zb=el("button","b");zb.type="button";zb.setAttribute("data-a","zh");zb.textContent=zhOn()?"隱藏中文":"顯示中文";
  zb.onclick=function(){setZh(!zhOn())};
  all.onclick=function(){stopAll();var my=token;all.classList.add("on");try{TTS.unlock()}catch(e){}
    (function next(i){if(i>=p.sentences.length||my!==token){if(my===token)stopAll();return}
      playOne(i,my).then(function(ok){if(!ok||my!==token)return;sleep(350).then(function(){next(i+1)})})})(0)};
  ctrl.appendChild(all);ctrl.appendChild(st);ctrl.appendChild(zb);d.appendChild(ctrl);
  p.sentences.forEach(function(s,i){
    if(s.heading)d.appendChild(el("div","mv-part",s.heading));
    var r=el("div","mv-s");r.setAttribute("data-i",i);
    var en=el("p","mv-en");en.innerHTML=hlWords(s.en,p.vocab);
    var zh=el("p","mv-zh",s.zh);
    r.appendChild(en);r.appendChild(zh);
    rows.push(r);d.appendChild(r)});
  var playSn=function(c){var r=c.closest(".mv-s");if(!r)return;one(+r.getAttribute("data-i"))};
  if(window.MW&&MW.bindRich)MW.bindRich(d,{sel:".mv-en",onTap:playSn});
  else d.querySelectorAll(".mv-en").forEach(function(e){e.onclick=function(){playSn(e)}});
  d.appendChild(el("div","mv-foot","點句子聽整句，再點一次重聽；點黃底單字聽單字。長按、雙擊或反白片語，可加入「我的單字」。"));return d}

function context(p){var d=el("div","mv-pn");
  var m=p.market||{};
  if(p.quote){var b=el("div","mv-bx");b.appendChild(el("b","l",p.quote.label));b.appendChild(document.createTextNode(p.quote.by+"："+p.quote.summary+" "));var a=el("a",null,"看原文");a.href=p.quote.url;a.target="_blank";a.rel="noopener";b.appendChild(a);b.appendChild(el("div","mv-vn",p.quote.note));d.appendChild(b)}
  if(p.earlier){var b2=el("div","mv-bx");b2.appendChild(el("b","l",p.earlier.label));var q=el("div","q",p.earlier.en);q.style.cursor="pointer";q.onclick=function(){play(p.earlier.en)};b2.appendChild(q);b2.appendChild(el("div",null,p.earlier.zh));var a2=el("a",null,"看原文");a2.href=p.earlier.url;a2.target="_blank";a2.rel="noopener";b2.appendChild(a2);d.appendChild(b2)}
  [["f","事實",m.fact],["o","他的觀點",m.opinion],["r","風險提醒",m.risk]].forEach(function(x){if(!x[2])return;var b=el("div","mv-bx");var t=el("span","mv-tag "+x[0],x[1]);b.appendChild(t);b.appendChild(document.createTextNode(x[2]));d.appendChild(b)});
  return d}

function vocab(p){var d=el("div","mv-pn");var aid=p._author&&p._author.id;
  p.vocab.forEach(function(v){var c=el("div","mv-v");var h=el("div","mv-vh");var ic=window.VICON&&VICON.get(v.w);if(ic){var s=el("span","vic",ic);s.setAttribute("aria-hidden","true");h.appendChild(s)}var w=el("div","w",v.w);w.appendChild(document.createTextNode(" "));w.appendChild(el("span","pos",v.pos));h.appendChild(w);
    var sp=el("button","mv-ic","🔊");sp.type="button";sp.setAttribute("aria-label","播放 "+v.w);sp.onclick=function(){play(v.w)};h.appendChild(sp);
    var st=el("button","mv-ic","⭐");st.type="button";st.setAttribute("aria-label","加入我的單字");st.onclick=function(){addMW(v,aid)};h.appendChild(st);
    c.appendChild(h);c.appendChild(el("div","mv-vz",v.zh));c.appendChild(el("div","mv-vn",v.note));
    var x=el("div","mv-vx",v.ex);x.appendChild(el("span","z",v.ex_zh));x.onclick=function(){play(v.ex)};c.appendChild(x);d.appendChild(c)});return d}

function cards(p){var d=el("div","mv-pn");var pg=el("div","mv-pg");var fc=el("div","mv-fc");var i=0,flip=false;
  var order=p.vocab.map(function(_,k){return k});
  function draw(){var v=p.vocab[order[i]];fc.innerHTML="";pg.textContent=(i+1)+" / "+order.length;
    var ic=window.VICON&&VICON.get(v.w);if(ic){var s=el("div","vic vic-lg",ic);s.setAttribute("aria-hidden","true");fc.appendChild(s)}
    if(!flip){fc.appendChild(el("div","w",v.w));fc.appendChild(el("div","p",v.pos));fc.appendChild(el("div","h","點卡片看中文；🔊 聽發音"))}
    else{fc.appendChild(el("div","w",v.w));fc.appendChild(el("div","zh",v.zh));fc.appendChild(el("div","n",v.note));var e=el("div","ex",v.ex);e.appendChild(el("span","z",v.ex_zh));fc.appendChild(e)}}
  fc.onclick=function(){flip=!flip;draw();if(flip===false)play(p.vocab[order[i]].w)};
  function go(n){i=(i+n+order.length)%order.length;flip=false;draw()}
  var b=el("div","mv-fb");
  [["‹ 上一張",function(){go(-1)}],["🔊 發音",function(){play(p.vocab[order[i]].w)}],["🔀 洗牌",function(){order.sort(function(){return Math.random()-.5});i=0;flip=false;draw()}],["下一張 ›",function(){go(1)}]].forEach(function(x){var t=el("button","b",x[0]);t.type="button";t.onclick=function(e){e.stopPropagation();x[1]()};b.appendChild(t)});
  var sx=0;fc.addEventListener("touchstart",function(e){sx=e.changedTouches[0].clientX},{passive:true});
  fc.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){e.preventDefault();go(dx<0?1:-1)}});
  d.appendChild(pg);d.appendChild(fc);d.appendChild(b);draw();return d}

function grammar(p){var d=el("div","mv-pn");
  p.grammar.forEach(function(g){var c=el("div","mv-g");c.appendChild(el("h3",null,g.title));c.appendChild(el("div","mv-bx gq",g.quote));c.appendChild(el("p",null,g.note));
    var exs=g.examples||[];if(exs.length){c.appendChild(el("div","mv-gex-l","教學例句（自行撰寫，不是原文；點句子可聽）"));
      exs.forEach(function(ex){var row=el("div","mv-gex");
        var en=el("p","mv-gex-en",ex.en);en.onclick=function(){play(ex.en)};row.appendChild(en);row.appendChild(el("p","mv-gex-zh",ex.zh));
        c.appendChild(row)})}
    d.appendChild(c)});return d}

function authorOf(p){return p._author||{}}
function visible(){if(who==="all")return allPosts.slice();return allPosts.filter(function(p){return authorOf(p).id===who})}

function render(){var L=$("mvlist");if(!L)return;L.innerHTML="";
  var posts=visible();
  if(!posts.length){L.appendChild(el("div","xi-empty","這一區暫時還沒有貼文。"));return}
  posts.forEach(function(p){var card=el("article","mv-post");card.id="p"+p.id;
    var h=el("h2");var au=authorOf(p);if(au.short){var bd=el("span","xi-badge",au.short);h.appendChild(bd)}h.appendChild(document.createTextNode(p.title));card.appendChild(h);
    var m=el("div","mv-meta");m.appendChild(document.createTextNode(fmt(p.created_at)+"　"));
    if(au.handle){var ah=el("a",null,"@"+au.handle);ah.href=au.url||("https://x.com/"+au.handle);ah.target="_blank";ah.rel="noopener";m.appendChild(ah);m.appendChild(document.createTextNode("　"))}
    var a=el("a",null,"原貼文 ↗");a.href=p.url;a.target="_blank";a.rel="noopener";m.appendChild(a);card.appendChild(m);
    var tabs=el("div","mv-tabs");var panes=[["逐句",sentences(p)],["單字",vocab(p)],["單字卡",cards(p)],["文法",grammar(p)],["解讀",context(p)]];
    panes.forEach(function(x,j){var t=el("button",j?"":"on",x[0]);t.type="button";t.onclick=function(){tabs.querySelectorAll("button").forEach(function(y,n){y.classList.toggle("on",n===j);panes[n][1].hidden=n!==j})};tabs.appendChild(t);x[1].hidden=j!==0});
    card.appendChild(tabs);panes.forEach(function(x){card.appendChild(x[1])});L.appendChild(card)});
  afterRender()}

function afterRender(){
  var hash=location.hash||"";
  if(/^#p\d+/.test(hash)){var t=$(hash.slice(1));if(t)try{t.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}}
}

function setWho(next,fromUser){
  if(!next)next="all";
  who=next;
  var box=$("xifilter");
  if(box)box.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-who")===who)});
  try{
    var u=new URL(location.href);
    if(who&&who!=="all")u.searchParams.set("who",who);else if(!window.XI_DEFAULT_WHO)u.searchParams.delete("who");
    else if(who===window.XI_DEFAULT_WHO)u.searchParams.delete("who");
    else u.searchParams.set("who",who);
    history.replaceState(null,"",u.pathname+u.search+u.hash);
  }catch(e){}
  render();
}

function paintFilters(){
  var box=$("xifilter");if(!box)return;box.innerHTML="";
  var opts=[{id:"all",label:"全部"}].concat(AUTHORS.map(function(a){return{id:a.id,label:a.short}}));
  opts.forEach(function(o){var b=el("button",o.id===who?"on":"",o.label);b.type="button";b.setAttribute("data-who",o.id);b.onclick=function(){setWho(o.id,true)};box.appendChild(b)});
}

function wireChrome(){
  var rt=$("mvrate");if(rt)rt.onclick=function(e){var b=e.target.closest("button");if(!b)return;rate=+b.dataset.r;this.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)})};
}

function loadAll(){
  who=paramWho();
  paintFilters();
  wireChrome();
  return Promise.all(AUTHORS.map(function(a){
    return fetch(a.data+"?v="+VER).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
      var meta=Object.assign({},a,d.author||{});
      (d.posts||[]).forEach(function(p){p._author=meta;allPosts.push(p)});
      DATA[a.id]=d;
    }).catch(function(){console.warn("load failed",a.data)})
  })).then(function(){
    allPosts.sort(function(a,b){return a.created_at<b.created_at?1:-1});
    /* 若網址 hash 指向某則貼文，自動切到該作者，方便舊深層連結 */
    var hid=(location.hash||"").replace(/^#p/,"");
    if(hid&&who==="all"){var hit=allPosts.filter(function(p){return p.id===hid})[0];if(hit&&hit._author){/* stay on all so newest-first mixed list still shows it */}}
    render();
  }).catch(function(){if($("mvlist"))$("mvlist").textContent="載入失敗，請重新整理。"});
}

window.XI={AUTHORS:AUTHORS,setWho:function(w){setWho(w,true)},who:function(){return who},posts:function(){return allPosts}};
loadAll();
})();
