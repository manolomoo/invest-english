/* X 投資名人：每則貼文是一篇課文，約兩句一小段，中譯放在該段下面（對齊新聞英文）。
   讀 data/{author}.json，依 ?who= 篩選。minervini.html 設 window.XI_DEFAULT_WHO="minervini"。 */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var AUTHORS=[
  {id:"minervini",name:"Mark Minervini",handle:"markminervini",data:"data/minervini.json",audio:"minervini-audio.js",short:"Minervini"},
  {id:"ackman",name:"Bill Ackman",handle:"BillAckman",data:"data/ackman.json",audio:"ackman-audio.js",short:"Ackman"},
  {id:"annawong",name:"Anna Wong",handle:"AnnaEconomist",data:"data/annawong.json",audio:"annawong-audio.js",short:"Wong",badge:"Anna Wong"}
];
var VER=window.PAGEVER||"1";
var rate=1, token=0, allPosts=[], who="all", DATA={};

function play(t){try{stopAll();TTS.unlock();return TTS.play(t,rate)}catch(e){return Promise.resolve(null)}}
function toast(m){var t=el("div","mv-toast",m);document.body.appendChild(t);setTimeout(function(){t.remove()},1800)}
function fmt(iso){try{return new Intl.DateTimeFormat("zh-TW",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(iso))+"（台北時間）"}catch(e){return iso}}
function stopAll(){token++;try{TTS.cancel()}catch(e){}document.querySelectorAll(".pa.on,.mv-pass.on,.mv-all.on").forEach(function(x){x.classList.remove("on")})}
function escText(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function reEsc(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function fold(s){return String(s==null?"":s).replace(/[’‘]/g,"'").replace(/[“”]/g,'"')}
function termRx(w){
  w=String(w||"").trim();if(!w)return null;
  var parts=w.split(/\s+/);
  function head(t){return /e$/i.test(t)&&!/ee$/i.test(t)?reEsc(t.slice(0,-1))+"(?:e|es|ed|ing)":reEsc(t)+"(?:s|es|ed|ing)?"}
  function last(t){return reEsc(t)+"(?:['’]s|s|es)?"}
  var mid;
  if(parts.length===1)mid=head(parts[0]);
  else if(parts.length===2)mid=head(parts[0])+"\\s+"+last(parts[1]);
  else mid=head(parts[0])+parts.slice(1,-1).map(function(x){return "\\s+"+reEsc(x)}).join("")+"\\s+"+last(parts[parts.length-1]);
  try{return new RegExp("(^|[^A-Za-z])("+mid+")(?![A-Za-z])","i")}catch(e){return null}
}
function matchTerm(raw,w){
  var rx=termRx(w),m=null,hay=raw;
  if(rx)m=rx.exec(hay);
  if(!m){rx=termRx(fold(w));if(rx){hay=fold(raw);m=rx.exec(hay)}}
  if(!m)return null;
  return {st:m.index+m[1].length, en:m.index+m[0].length};
}
function zhOn(){return !($("mvlist")&&$("mvlist").classList.contains("mv-hide"))}
function setZh(on){if($("mvlist"))$("mvlist").classList.toggle("mv-hide",!on);document.querySelectorAll("[data-a=zh]").forEach(function(b){b.textContent=on?"隱藏中文":"顯示中文"})}
function paramWho(){try{var q=new URLSearchParams(location.search).get("who");if(q)return q}catch(e){}return window.XI_DEFAULT_WHO||"all"}
function parasOf(p){return (p.paras&&p.paras.length)?p.paras:[{en:p.text||"",zh:p.zh||""}]}
function isPlayable(pa){
  if(!pa||pa.kind==="rule"||pa.kind==="url")return false;
  var t=String(pa.en||"").trim();
  return t && !/^https?:\/\//i.test(t) && !/^-{6,}$/.test(t);
}
function passageOf(p){return p.text||""}
function clearOn(box){
  if(!box){document.querySelectorAll(".pa.on,.mv-pass.on,.mv-all.on").forEach(function(x){x.classList.remove("on")});return}
  box.querySelectorAll(".pa.on,.mv-pass.on,.mv-all.on").forEach(function(x){x.classList.remove("on")});
}
function playParaEl(el){
  if(!el)return;
  stopAll();var my=token,t=el.getAttribute("data-play")||"";
  if(!t)return;
  el.classList.add("on");
  try{TTS.unlock()}catch(e){}
  TTS.play(t,rate).then(function(){if(my===token)el.classList.remove("on")});
}
function playPassage(p,box,btn){
  stopAll();var my=token;
  if(btn)btn.classList.add("on");
  try{TTS.unlock()}catch(e){}
  var nodes=box.querySelectorAll(".pa[data-play]");
  var i=0;
  function next(){
    if(my!==token)return;
    if(i>=nodes.length){if(btn)btn.classList.remove("on");return}
    var el=nodes[i++],t=el.getAttribute("data-play")||"";
    el.classList.add("on");
    TTS.play(t,rate).then(function(dur){
      el.classList.remove("on");
      if(my!==token||dur==null){if(btn)btn.classList.remove("on");return}
      setTimeout(function(){if(my===token)next()},280);
    });
  }
  next();
}

/* ----- 課文標記：編號單字 + 文法原句底線 ----- */
function markPassage(text,p){
  var raw=String(text==null?"":text);
  var ranges=[];
  function overlaps(a,b){return !(b[1]<=a[0]||b[0]>=a[1])}
  function addRange(a,b,obj){
    if(a<0||b<=a)return;
    for(var i=0;i<ranges.length;i++)if(overlaps(ranges[i],[a,b]))return;
    ranges.push([a,b,obj]);
  }
  (p.vocab||[]).map(function(v,vi){return{v:v,vi:vi}}).sort(function(a,b){return String(b.v.w||"").length-String(a.v.w||"").length}).forEach(function(item){
    var v=item.v,vi=item.vi;
    var w=String(v&&v.w||"").trim();if(w.length<2)return;
    var hit=matchTerm(raw,v.form||w)||(v.form?matchTerm(raw,w):null);
    if(!hit)return;
    addRange(hit.st,hit.en,{k:"v",v:v,n:vi+1,lemma:w});
  });
  (p.grammar||[]).forEach(function(g,gi){
    var q=String(g&&g.quote||"").trim();if(q.length<8)return;
    var idx=raw.indexOf(q);if(idx<0)idx=fold(raw).indexOf(fold(q));
    if(idx<0){
      /* 用前 40 字找開頭 */
      var head=q.slice(0,40);idx=raw.indexOf(head);if(idx<0)idx=fold(raw).indexOf(fold(head));
      if(idx<0)return;
      addRange(idx,idx+Math.min(q.length,raw.length-idx),{k:"g",g:g,n:gi+1});
      return;
    }
    addRange(idx,idx+q.length,{k:"g",g:g,n:gi+1});
  });
  ranges.sort(function(a,b){return a[0]-b[0]||b[1]-a[1]});
  var out="",last=0;
  ranges.forEach(function(r){
    if(r[0]<last)return;
    out+=escText(raw.slice(last,r[0]));
    var slice=escText(raw.slice(r[0],r[1]));
    if(r[2].k==="v")out+='<mark class="kw" data-w="'+escText(r[2].lemma)+'" data-n="'+r[2].n+'">'+slice+"</mark>";
    else out+='<span class="gm" data-g="'+r[2].n+'" title="'+escText((r[2].g&&r[2].g.title)||"文法")+'">'+slice+"</span>";
    last=r[1];
  });
  out+=escText(raw.slice(last));
  return out;
}

function insertHeadings(html,p){
  (p.units||[]).forEach(function(u){
    if(!u.heading||!u.en)return;
    var needle=escText(u.en.slice(0,48));
    var i=html.indexOf(needle);
    if(i<0)return;
    /* 不要插進 tag 裡：needle 是純文字，通常在內容中 */
    html=html.slice(0,i)+'<div class="mv-part">'+escText(u.heading)+"</div>"+html.slice(i);
  });
  return html;
}

/* ----- 單字意思小卡 ----- */
var popEl=null;
function closePop(){if(popEl){popEl.remove();popEl=null}}
function ipaOf(v){return (v&&(v.ipa||v.kk))||""}

var HOOKS=null,hooksP=null;
function loadHooks(){
  if(!hooksP)hooksP=fetch("dict/memory-hooks.json?v="+VER).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){HOOKS=(d&&typeof d==="object")?d:{}}).catch(function(){HOOKS={}});
  return hooksP;
}
loadHooks();
function addHook(box,v){
  var h=HOOKS&&HOOKS[String(v.w||"").trim().toLowerCase()];
  if(!h||!Array.isArray(h.lines)||!h.lines.length||!box.isConnected)return;
  var wrap=el("div","xi-hook"),btn=el("button","xi-hook-b","💡 記憶法 ▾"),body=el("div","xi-hook-t");
  btn.type="button";btn.setAttribute("aria-expanded","false");body.hidden=true;
  h.lines.forEach(function(t){body.appendChild(el("div",null,String(t)))});
  btn.onclick=function(e){
    e.preventDefault();e.stopPropagation();
    var o=body.hidden;body.hidden=!o;btn.setAttribute("aria-expanded",o?"true":"false");btn.textContent="💡 記憶法 "+(o?"▴":"▾");
    var vh=document.documentElement.clientHeight,r=box.getBoundingClientRect();
    if(r.bottom>vh-8)box.style.top=(parseFloat(box.style.top)||0)-Math.min(r.bottom-(vh-8),Math.max(0,r.top-8))+"px";
  };
  body.onclick=function(e){e.stopPropagation()};
  wrap.appendChild(btn);wrap.appendChild(body);box.appendChild(wrap);
}
function showPop(v,anchor){
  closePop();
  try{if(window.MW&&MW.closeDrawer)MW.closeDrawer()}catch(e){}
  var box=el("div","xi-wpop");
  box.setAttribute("role","dialog");
  box.setAttribute("aria-label",(v.w||"單字")+" 意思");
  var ic=window.VICON&&VICON.get(v.w);
  var h=el("div","xi-wpop-h");
  if(ic){var s=el("span","vic",ic);s.setAttribute("aria-hidden","true");h.appendChild(s)}
  var wt=el("div","xi-wpop-w",v.w);if(v.pos)wt.appendChild(el("span","pos"," "+v.pos));h.appendChild(wt);
  var acts=el("div","xi-wpop-acts");
  var sp=el("button","mv-ic","🔊");sp.type="button";sp.setAttribute("aria-label","播放 "+v.w);sp.onclick=function(e){e.preventDefault();e.stopPropagation();try{TTS.unlock();TTS.play(v.w,rate)}catch(x){}};
  var xb=el("button","mv-ic xi-wpop-x","✕");xb.type="button";xb.setAttribute("aria-label","關閉");xb.onclick=function(e){e.preventDefault();e.stopPropagation();closePop()};
  acts.appendChild(sp);acts.appendChild(xb);h.appendChild(acts);
  box.appendChild(h);
  var ipa=ipaOf(v);if(ipa)box.appendChild(el("div","xi-wpop-ipa",ipa));
  if(v.zh)box.appendChild(el("div","xi-wpop-zh",v.zh));
  if(v.note)box.appendChild(el("div","xi-wpop-n",v.note));
  if(v.ex){var ex=el("div","xi-wpop-ex",v.ex);if(v.ex_zh)ex.appendChild(el("div","z",v.ex_zh));ex.onclick=function(e){e.stopPropagation();try{TTS.unlock();TTS.play(v.ex,rate)}catch(x){}};box.appendChild(ex)}
  document.body.appendChild(box);popEl=box;
  if(HOOKS)addHook(box,v);else loadHooks().then(function(){addHook(box,v)});
  var r=anchor.getBoundingClientRect();
  var pad=8,gap=6,bw=box.offsetWidth,bh=box.offsetHeight;
  var vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight;
  var left=Math.max(pad,Math.min(r.left+window.scrollX,window.scrollX+vw-bw-pad));
  var topVP;
  if(r.bottom+gap+bh<=vh-pad||r.top<bh+pad){
    topVP=r.bottom+gap;
    if(topVP+bh>vh-pad){
      var room=Math.max(120,vh-topVP-pad);
      box.style.maxHeight=room+"px";
      box.style.overflow="auto";
      bh=box.offsetHeight;
      if(topVP+bh>vh-pad)topVP=Math.max(pad,vh-pad-bh);
    }
  }else{
    topVP=Math.max(pad,r.top-bh-gap);
  }
  box.style.top=(topVP+window.scrollY)+"px";box.style.left=left+"px";
  try{TTS.unlock();TTS.play(v.w,rate)}catch(e){}
}

function popOutside(e){
  if(!popEl)return;
  if(popEl.contains(e.target))return;
  if(e.target.closest&&e.target.closest(".kw,.vw"))return;
  closePop();
}
document.addEventListener("click",popOutside);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closePop()});
window.addEventListener("mw-open",closePop);

function findVocab(p,w){
  w=fold(String(w||"")).toLowerCase();
  var list=p.vocab||[],i,v,vw,vf;
  for(i=0;i<list.length;i++){v=list[i];vw=fold(v.w||"").toLowerCase();vf=fold(v.form||"").toLowerCase();
    if(vw===w||(vw&&(w.indexOf(vw)===0||vw.indexOf(w)===0))||(vf&&(vf===w||w.indexOf(vf)===0)))return v}
  return null;
}

function vocabList(p){
  if(!(p.vocab||[]).length)return null;
  var d=el("div","vl");d.appendChild(el("b",null,"本篇單字"));
  (p.vocab||[]).forEach(function(v,i){
    var row=el("div","vw pl");
    var top=el("div","vw-top");
    var ic=window.VICON&&VICON.get(v.w);
    if(ic){var s=el("span","vic vic-sm",ic);s.setAttribute("aria-hidden","true");top.appendChild(s)}
    top.appendChild(el("b","vn",(i+1)+"."));
    top.appendChild(el("b","vw-w",v.w));
    row.appendChild(top);
    var meta=el("div","vw-meta");
    var ipa=ipaOf(v);if(ipa)meta.appendChild(el("span","vw-ipa",ipa));
    if(v.pos)meta.appendChild(el("span","vw-pos",v.pos));
    if(v.zh)meta.appendChild(el("span","vw-zh",v.zh));
    if(meta.childNodes.length)row.appendChild(meta);
    row.setAttribute("role","button");row.tabIndex=0;
    row.onclick=function(){showPop(v,row)};
    d.appendChild(row);
  });
  return d;
}

function parsePattern(pat){
  if(Array.isArray(pat))return pat;
  var parts=[], re=/【([^】]+)】/g, last=0, m, t=String(pat||"");
  while((m=re.exec(t))){
    if(m.index>last)parts.push(t.slice(last,m.index));
    parts.push({slot:m[1]});
    last=re.lastIndex;
  }
  if(last<t.length)parts.push(t.slice(last));
  return parts;
}
function patternLine(pat){
  var row=el("div","gs-pattern");
  row.appendChild(el("span","k","公式"));
  parsePattern(pat).forEach(function(p){
    if(typeof p==="string")row.appendChild(document.createTextNode(p));
    else row.appendChild(el("span","gs-slot",p.slot||""));
  });
  return row;
}
function fillRow(ex, pat){
  var row=el("div","mv-gex gs-fill");
  var en=el("p","mv-gex-en");
  var parts=parsePattern(pat), fills=ex.fills||[], fi=0, built="";
  if(parts.length&&fills.length){
    parts.forEach(function(p){
      if(typeof p==="string"){en.appendChild(document.createTextNode(p));built+=p;}
      else{var t=fills[fi++]||"";en.appendChild(el("span","gs-slot",t));built+=t;}
    });
    var fold=function(x){return String(x||"").replace(/[’‘]/g,"'").replace(/\s+/g," ").trim()};
    if(ex.en&&fold(built)!==fold(ex.en)){en.textContent=ex.en;}
  }else if(ex.en){en.textContent=ex.en;}
  if(ex.en){
    row.setAttribute("role","button");row.tabIndex=0;
    row.setAttribute("aria-label","播放例句");
    var playEx=function(){play(ex.en)};
    row.onclick=playEx;
  }
  row.appendChild(en);
  if(ex.zh)row.appendChild(el("p","mv-gex-zh",ex.zh));
  return row;
}
function flowBlock(f){
  if(!f||!(f.from||f.to))return null;
  var wrap=el("div","gs-flow gs-flow-"+(f.kind||"cause"));
  function node(n,cls){
    var b=el("div","gs-node "+cls);
    if(n.label)b.appendChild(el("span","k",n.label));
    if(n.text)b.appendChild(el("div","t",n.text));
    return b;
  }
  if(f.from)wrap.appendChild(node(f.from,"from"));
  var ar=el("div","gs-arrow");
  if(f.arrow)ar.appendChild(el("div","lab",f.arrow));
  var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 28 36");svg.setAttribute("aria-hidden","true");
  var sh=document.createElementNS("http://www.w3.org/2000/svg","path");
  sh.setAttribute("d","M14 2v26");sh.setAttribute("stroke-width","2.5");sh.setAttribute("fill","none");sh.setAttribute("stroke-linecap","round");
  var hd=document.createElementNS("http://www.w3.org/2000/svg","path");
  hd.setAttribute("d","M6 20l8 12 8-12");
  svg.appendChild(sh);svg.appendChild(hd);ar.appendChild(svg);
  wrap.appendChild(ar);
  if(f.to)wrap.appendChild(node(f.to,"to"));
  return wrap;
}

function grammarBlock(p){
  if(!(p.grammar||[]).length)return null;
  var d=el("div","xi-gram");d.appendChild(el("b",null,"文法"));
  (p.grammar||[]).forEach(function(g){
    var c=el("div","mv-g");
    c.appendChild(el("h3",null,g.title||""));
    if(g.spoken){
      var sp=el("div","gs-spoken");
      sp.appendChild(el("span","k","先用中文同樣口氣說"));
      sp.appendChild(document.createTextNode(g.spoken));
      c.appendChild(sp);
    }
    if(g.align&&g.align.length){
      var pairs=el("div","gs-pairs");
      g.align.forEach(function(a){
        var pair=el("div","gs-pair");
        if(a.zh)pair.appendChild(el("span","zh",a.zh));
        if(a.en)pair.appendChild(el("span","en",a.en));
        pairs.appendChild(pair);
      });
      c.appendChild(pairs);
    }
    var drills=g.drills&&g.drills.length?g.drills:null;
    if(!drills&&(g.pattern||(g.examples||[]).length))drills=[{pattern:g.pattern,examples:g.examples||[]}];
    if(drills){
      drills.forEach(function(dr){
        if(dr.pattern)c.appendChild(patternLine(dr.pattern));
        (dr.examples||[]).forEach(function(ex){c.appendChild(fillRow(ex,dr.pattern));});
      });
    }else if(g.quote){
      c.appendChild(el("div","mv-bx gq",g.quote));
    }
    var fl=flowBlock(g.flow);if(fl)c.appendChild(fl);
    if(g.note)c.appendChild(el("p","gx-note",g.note));
    d.appendChild(c);
  });
  return d;
}

function notesBlock(p){
  var d=el("div","xi-notes"),m=p.notes||p.market||{},n=0;
  [["f","事實",m.fact],["o",(authorOf(p).id==="annawong"?"她的觀點":"他的觀點"),m.opinion],["r","風險提醒",m.risk]].forEach(function(x){
    if(!x[2])return;n++;var b=el("div","mv-bx");b.appendChild(el("span","mv-tag "+x[0],x[1]));b.appendChild(document.createTextNode(x[2]));d.appendChild(b);
  });
  return n?d:null;
}

function quoteBlock(p){
  if(!p.quote&&!p.earlier)return null;
  var wrap=el("div","xi-quotes");
  if(p.quote){
    var q=p.quote,b=el("div","mv-bx xi-quote");
    b.appendChild(el("b","l",(q.label||"引用")+(q.by?"　"+q.by:"")));
    if(q.text){var t=el("div","q xi-qtext");t.innerHTML=markPassage(q.text,p);b.appendChild(t)}
    else if(q.summary){var sm=q.summary;if(sm.length>120)sm=sm.slice(0,110).replace(/[，。；;、]?\s*$/,"")+"…";b.appendChild(el("div","xi-qsum",sm))}
    if(q.url){var a=el("a",null,"看原文");a.href=q.url;a.target="_blank";a.rel="noopener";b.appendChild(a)}
    wrap.appendChild(b);
  }
  if(p.earlier){
    var e=p.earlier,b2=el("div","mv-bx");
    b2.appendChild(el("b","l",e.label||"相關前則"));
    if(e.en){var q=el("div","q",e.en);q.style.cursor="pointer";q.onclick=function(){play(e.en)};b2.appendChild(q)}
    if(e.zh)b2.appendChild(el("div",null,e.zh));
    if(e.url){var a2=el("a",null,"看原文");a2.href=e.url;a2.target="_blank";a2.rel="noopener";b2.appendChild(a2)}
    wrap.appendChild(b2);
  }
  return wrap;
}

function authorOf(p){return p._author||{}}
function visible(){if(who==="all")return allPosts.slice();return allPosts.filter(function(p){return authorOf(p).id===who})}

function cardOf(p){
  var card=el("article","mv-post");card.id="p"+p.id;
  var h=el("h2");var au=authorOf(p);var badge=au.badge||au.short;if(badge){var bd=el("span","xi-badge",badge);h.appendChild(bd)}h.appendChild(document.createTextNode(p.title));card.appendChild(h);
  var m=el("div","mv-meta");m.appendChild(document.createTextNode(fmt(p.created_at)+"　"));
  if(au.handle){var ah=el("a",null,"@"+au.handle);ah.href=au.url||("https://x.com/"+au.handle);ah.target="_blank";ah.rel="noopener";m.appendChild(ah);m.appendChild(document.createTextNode("　"))}
  var a=el("a",null,"原貼文 ↗");a.href=p.url;a.target="_blank";a.rel="noopener";m.appendChild(a);card.appendChild(m);

  var ctrl=el("div","row ctrl");
  var all=el("button","b p mv-all","▶ 播放");all.type="button";all.setAttribute("aria-label","播放整段課文");
  var st=el("button","b","⏹ 停止");st.type="button";st.onclick=function(){stopAll()};
  var zb=el("button","b");zb.type="button";zb.setAttribute("data-a","zh");zb.textContent=zhOn()?"隱藏中文":"顯示中文";
  zb.onclick=function(){setZh(!zhOn())};
  all.onclick=function(){playPassage(p,card,all)};
  ctrl.appendChild(all);ctrl.appendChild(st);ctrl.appendChild(zb);card.appendChild(ctrl);

  var qb=quoteBlock(p);if(qb)card.appendChild(qb);

  var story=el("div","story");
  parasOf(p).forEach(function(pa,i){
    if(pa.kind==="rule"||/^[-]{6,}$/.test(String(pa.en||"").trim())){
      story.appendChild(el("div","pa rule"));
      return;
    }
    var heading=null;
    (p.units||[]).forEach(function(u){
      if(u.heading&&u.en&&pa.en&&pa.en.indexOf(u.en)>=0&&!heading)heading=u.heading;
    });
    if(heading)story.appendChild(el("div","mv-part",heading));
    var box=el("div","pa");
    if(isPlayable(pa)){
      box.setAttribute("data-play",pa.en);
      box.setAttribute("role","button");
      box.tabIndex=0;
    }
    var et=el("div","et");et.innerHTML=markPassage(pa.en||"",p);
    box.appendChild(et);
    if(pa.zh)box.appendChild(el("div","zhs",pa.zh));
    story.appendChild(box);
  });
  card.appendChild(story);

  var vl=vocabList(p);if(vl)card.appendChild(vl);
  var g=grammarBlock(p);if(g)card.appendChild(g);
  var n=notesBlock(p);if(n)card.appendChild(n);

  function onTapPass(c,ev){
    var pa=c&&c.closest?c.closest(".pa[data-play]"):null;
    if(!pa||!story.contains(pa))return;
    var kw=ev&&ev.target&&ev.target.closest&&ev.target.closest(".kw");
    if(kw&&pa.contains(kw)){var v=findVocab(p,kw.getAttribute("data-w")||kw.textContent.replace(/^\d+(?=[A-Za-z])/,""));if(v)showPop(v,kw);return}
    playParaEl(pa);
  }
  if(window.MW&&MW.bindRich)MW.bindRich(story,{sel:".pa[data-play]",onTap:onTapPass});
  else story.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".pa[data-play]");if(c)onTapPass(c,e)});
  /* 點黃底單字時，bindRich 會播單字；再補意思小卡 */
  story.addEventListener("click",function(e){
    var kw=e.target.closest&&e.target.closest(".kw");
    if(!kw||!story.contains(kw))return;
    var v=findVocab(p,kw.getAttribute("data-w")||kw.textContent.replace(/^\d+(?=[A-Za-z])/,""))
    if(v)setTimeout(function(){showPop(v,kw)},320);
  });
  return card;
}

function render(){var L=$("mvlist");if(!L)return;L.innerHTML="";
  var posts=visible();
  if(!posts.length){L.appendChild(el("div","xi-empty","這一區暫時還沒有貼文。"));return}
  posts.forEach(function(p){L.appendChild(cardOf(p))});
  afterRender();
}

function afterRender(){
  var hash=location.hash||"";
  if(/^#p\d+/.test(hash)){var t=$(hash.slice(1));if(t)try{t.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}}
}

function setWho(next){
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
  opts.forEach(function(o){var b=el("button",o.id===who?"on":"",o.label);b.type="button";b.setAttribute("data-who",o.id);b.onclick=function(){setWho(o.id)};box.appendChild(b)});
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
    render();
  }).catch(function(){if($("mvlist"))$("mvlist").textContent="載入失敗，請重新整理。"});
}

window.XI={AUTHORS:AUTHORS,setWho:function(w){setWho(w)},who:function(){return who},posts:function(){return allPosts}};
loadAll();
})();
