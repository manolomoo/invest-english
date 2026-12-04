/* 練習功能（全站共用）：遮中文自己翻、反向單字卡、跟讀錄音、今日造句、錯題間隔複習、糾正次數、每日功課。
   資料只存 localStorage 鍵 invPractice1（單字另外寫進「我的單字」invMyWords1，不重複一套）。不呼叫任何外部 API。 */
(function(){
"use strict";
var K="invPractice1",GOAL=12,IV=[1,3,7,14],MEM=null;
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function h36(s){return hash(s).toString(36)}
function nkey(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ").trim()}
function pad(n){return n<10?"0"+n:""+n}
function dkey(d){d=d||new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return x}
function parseKey(k){var a=k.split("-");return new Date(+a[0],+a[1]-1,+a[2])}
/* ---------- 儲存 ---------- */
function load(){var s;try{s=JSON.parse(localStorage.getItem(K))}catch(e){}if(!s||typeof s!=="object")s=MEM||{};s.items=s.items||{};s.log=s.log||{};s.daily=s.daily||{};return s}
function save(s){MEM=s;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
function logDay(s,k){return s.log[k]||(s.log[k]={w:0,p:0,o:0,f:0})}
/* ---------- 評分與間隔重複 ---------- */
function rate(it,grade){/* grade: ok | part | wrong */
  var s=load(),today=dkey(),L=logDay(s,today),id=it.id,q=s.items[id];
  if(grade==="wrong")L.w++;else if(grade==="part")L.p++;else L.o++;
  if(grade==="wrong"||grade==="part"){
    var box=grade==="wrong"?0:Math.min(q?q.box:1,1);
    s.items[id]={k:it.k,id:id,en:it.en,zh:it.zh,ipa:it.ipa||"",pos:it.pos||"",s:it.s||"",szh:it.szh||"",p:it.p||"",pl:it.pl||"",box:box,due:dkey(addDays(new Date(),IV[box])),miss:(q?q.miss:0)+1,last:today};
    if(it.k==="w")try{if(window.MW)MW.add({w:it.en,zh:it.zh,s:it.s||"",l:(it.p||"").replace(/\.html$/,""),n:0,t:Date.now()})}catch(e){}
  }else if(q){
    var nb=q.box+1;
    if(q.box>=IV.length-1){delete s.items[id]}else{q.box=nb;q.due=dkey(addDays(new Date(),IV[nb]));q.last=today}
  }
  save(s);return s.items[id]||null}
function dueList(){var s=load(),t=dkey(),a=[];for(var id in s.items)if(s.items[id].due<=t)a.push(s.items[id]);a.sort(function(x,y){return x.due<y.due?-1:x.due>y.due?1:0});return a}
function queueAll(){var s=load();return Object.keys(s.items).map(function(k){return s.items[k]})}
function weekStart(d){d=d||new Date();var w=(d.getDay()+6)%7;return addDays(d,-w)}
function week(){var s=load(),st=weekStart(),days=[],tot=0,fixed=0;
  for(var i=0;i<7;i++){var k=dkey(addDays(st,i)),L=s.log[k]||{w:0,p:0,o:0,f:0};days.push({k:k,w:L.w,p:L.p,f:L.f,o:L.o});tot+=L.w+L.p+L.f;fixed+=L.f}
  return{days:days,total:tot,fixed:fixed,goal:GOAL}}
function addFixed(n){var s=load(),L=logDay(s,dkey());L.f=Math.max(0,L.f+n);save(s)}
function markRead(p){var s=load();s.read=s.read||{};if(!s.read[p]){s.read[p]=Date.now();save(s)}}
function doneDay(s,k){var d=s.daily[k];return !!(d&&d.done)}
function streak(){var s=load(),k=dkey(),n=0,d=new Date();if(!doneDay(s,k))d=addDays(d,-1);while(doneDay(s,dkey(d))){n++;d=addDays(d,-1)}return n}
function speak(t){ensureAudio();try{if(window.TTS){TTS.unlock&&TTS.unlock();TTS.play(t,1)}else if(window.MW)MW.speak(t)}catch(e){}}
var AUD=0;
function loadJs(src){var e=document.createElement("script");e.src=src+"?v="+(window.PAGEVER||"1");e.async=true;document.head.appendChild(e)}
function ensureAudio(){if(AUD)return;AUD=1;/* 預錄 AndrewNeural：Marks 池、Minervini、交易者推文；載入後 speech.js 會優先播 mp3，找不到才用瀏覽器語音 */
  ["daily-audio.js","minervini-audio.js","ackman-audio.js","annawong-audio.js","x-reads-audio.js"].forEach(loadJs)}
function nm(s){return String(s).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/^\s*\d+\.\s*/,"").replace(/\s+/g," ").trim().toLowerCase()}
function stripSupNum(s){return String(s==null?"":s).replace(/(^|[^A-Za-z0-9])\d{1,2}(?=[A-Za-z]{3,})/g,"$1")}
function nodePlain(el){if(!el)return"";var c=el.cloneNode(true),ns=c.querySelectorAll("sup,.kw-n"),i;for(i=0;i<ns.length;i++)ns[i].remove();return stripSupNum((c.textContent||"").replace(/\s+/g," ").trim())}
function srcQ(it){return nm(it.k==="w"?(it.s||it.en):it.en).slice(0,90)}
function srcHref(it){if(!it.p||it.p==="index.html")return null;var q=srcQ(it);if(!q)return null;var h=it.p+(it.p.indexOf("?")>=0?"&":"?")+"hl="+encodeURIComponent(q);if(it.pid)h+="#p"+it.pid;return h}
function srcRow(it,txt){var r=el("div","pr-src"),t=el("span",null,"📍 來源："+(it.pl||it.p||"未知"));r.appendChild(t);var a=srcLink(it,function(){var o=document.querySelector(".pr-ov");if(o){o.remove();document.body.style.overflow=""}},txt||"先讀課文");if(a){a.className="pr-b";r.appendChild(a)}return r}
function srcLink(it,closeFn,txt){var h=srcHref(it);if(!h)return null;var a=el("a","pr-b",txt||"📖 回課文看這句");a.href=h;a.style.textDecoration="none";a.style.display="inline-flex";a.style.alignItems="center";
  a.onclick=function(e){var here=location.pathname.split("/").pop()||"index.html";var dest=(it.p||"").split("?")[0];if(here===dest){e.preventDefault();try{var wh=/[?&]who=([^&]+)/.exec(it.p||"");if(wh&&window.XI&&XI.setWho)XI.setWho(decodeURIComponent(wh[1]))}catch(err){}if(closeFn)closeFn();hlText(srcQ(it))}};return a}
function stopAudio(){try{window.TTS&&TTS.cancel()}catch(e){}}
/* ---------- 樣式 ---------- */
var css=".pr-bar{display:none;margin:6px 0 10px;padding:10px;border:1px dashed var(--ac);border-radius:12px;background:var(--tint);font-size:var(--fs-ui);line-height:1.5;min-width:0}"
+"body.pr-on .pr-bar{display:block}"
+"body.pr-on .pr-u:not(.pr-rev) .mv-zh,body.pr-on .pr-u:not(.pr-rev) .mm-zh,body.pr-on .pr-u:not(.pr-rev) .zhs{display:none!important}"
+"body.pr-on .pr-u.pr-rev .mm-zh,body.pr-on .pr-u.pr-rev .zhs,body.pr-on .pr-u.pr-rev .mv-zh{display:block!important}"
+".pr-bar textarea,.pr-card textarea,.pr-hw textarea{width:100%;box-sizing:border-box;min-height:64px;padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--cd);color:var(--fg);font:inherit;font-size:max(16px,1em);resize:vertical}"
+".pr-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;align-items:center}"
+".pr-b{min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--ln);background:var(--cd);color:var(--fg);font:inherit;font-size:var(--fs-btn);cursor:pointer;-webkit-tap-highlight-color:transparent}"
+".pr-b.p{background:var(--ac);border-color:var(--ac);color:#fff}.pr-b.ok{border-color:var(--ok);color:var(--ok)}.pr-b.bad{border-color:var(--bad);color:var(--bad)}.pr-b.mid{border-color:#c98a00;color:#c98a00}.pr-b.rec{background:var(--bad);border-color:var(--bad);color:#fff}.pr-b[disabled]{opacity:.45}"
+".pr-note{font-size:15px;color:var(--mu)}"
+".pr-pill{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:90;min-height:48px;padding:0 16px;border-radius:24px;border:0;background:var(--ac);color:#fff;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)}"
+".pr-pill .n{background:#fff;color:var(--ac);border-radius:10px;padding:0 6px;margin-left:6px;font-size:14px}"
+".pr-ov{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}"
+".pr-sheet{background:var(--bg);color:var(--fg);width:100%;max-width:640px;max-height:92dvh;overflow:auto;border-radius:18px 18px 0 0;padding:16px max(16px,env(safe-area-inset-right,0px)) calc(20px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box}"
+"@media(min-width:900px){.pr-ov{align-items:center}.pr-sheet{border-radius:18px;max-height:86vh}}"
+".pr-h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.pr-h b{font-size:18px}"
+".pr-card{background:var(--cd);border:1px solid var(--ln);border-radius:14px;padding:14px;margin:10px 0;text-align:left;min-width:0}"
+".pr-card .en{font-size:var(--fs-en);line-height:1.65;overflow-wrap:anywhere}.pr-card .zh{font-size:max(19px,var(--fs-zh));line-height:1.6;color:var(--ac);overflow-wrap:anywhere;margin-top:6px}"
+".pr-card .big{font-size:28px;font-weight:800;text-align:center;overflow-wrap:anywhere}.pr-card .ic{font-size:44px;text-align:center}.pr-card .ic.vic{display:block;line-height:1.2}.pr-card .c{text-align:center}"
+".pr-card .lab{font-size:14px;color:var(--mu);margin-bottom:4px}"
+".pr-bar-p{height:14px;border-radius:7px;background:var(--ln);overflow:hidden}.pr-bar-p i{display:block;height:100%;background:var(--ok);width:0}"
+".pr-days{display:flex;gap:4px;margin-top:8px}.pr-days div{flex:1;text-align:center;font-size:12px;color:var(--mu);border-radius:8px;background:var(--cd);border:1px solid var(--ln);padding:4px 0}.pr-days b{display:block;font-size:16px;color:var(--fg)}"
+".pr-toast{position:fixed;left:50%;bottom:calc(80px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:12px;z-index:300;font-size:15px}"
+".pr-chk{display:flex;gap:10px;align-items:center;margin:6px 0;font-size:17px}.pr-chk span{font-size:22px}"
+".pr-list{display:flex;flex-direction:column;gap:6px;margin:8px 0}.pr-li{background:var(--cd);border:1px solid var(--ln);border-radius:10px;padding:8px 10px;font-size:15px;overflow-wrap:anywhere}.pr-li small{color:var(--mu)}.pr-src{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;font-size:14px;color:var(--mu);margin-bottom:8px}.pr-src .pr-b{min-height:44px;font-size:15px}.pr-row[hidden],.pr-b[hidden],.pr-card [hidden]{display:none!important}.pr-pl{display:flex;gap:8px;align-items:flex-start;margin:6px 0;padding:8px 10px;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent;border:1px solid transparent}.pr-pl.main{background:var(--tint);border-left:4px solid var(--ac)}.pr-pl.hl{background:var(--tint);border-color:var(--ac);outline:2px solid var(--ac)}.pr-pt{min-width:0;flex:1}.pr-pt .e{font-size:18px;line-height:1.55;overflow-wrap:anywhere}.pr-pl:not(.main) .e{color:var(--mu);font-size:16px}.pr-pt .z{font-size:16px;color:var(--mu);line-height:1.5;overflow-wrap:anywhere}.pr-pl.main .e{font-size:max(20px,var(--fs-en))}.pr-pl.main .z{color:var(--ac)}.pr-hl{outline:3px solid #f5b301!important;outline-offset:3px;background:rgba(245,179,1,.18)!important;border-radius:10px;transition:background .3s}.mv-act{flex:none;box-sizing:border-box;width:36px;height:36px;min-width:36px;min-height:36px;padding:0;border-radius:999px;border:1px solid var(--ln);background:var(--cd);color:var(--fg);font-size:16px;line-height:1;display:inline-flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;cursor:pointer}.mv-act.on{background:var(--ac);color:#fff;border-color:var(--ac)}.mv-act.rec{background:#c0392b;color:#fff;border-color:#c0392b}.pr-bar .pr-acts{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function toast(m){var t=el("div","pr-toast",m);document.body.appendChild(t);setTimeout(function(){t.remove()},1800)}
function icon(w){try{return window.VICON?VICON.get(w)||"":""}catch(e){return""}}
/* ---------- 元件：自評按鈕 ---------- */
var GL={ok:"✅ 對",part:"🟡 部分",wrong:"❌ 錯"};
function gradeRow(it,after,hint){var row=el("div","pr-row"),msg=el("span","pr-note");var lk=srcLink(it,function(){var o=document.querySelector(".pr-ov");if(o){o.remove();document.body.style.overflow=""}});if(lk)row.appendChild(lk);
  [["ok","ok"],["part","mid"],["wrong","bad"]].forEach(function(g){var b=el("button","pr-b "+g[1],GL[g[0]]);b.type="button";
    b.onclick=function(){var q=rate(it,g[0]);msg.textContent=g[0]==="ok"?(q?"記下了，下次間隔拉長":"很好！"):"已加入複習，"+(q?q.due:"")+" 再考你";
      row.querySelectorAll("button").forEach(function(x){x.classList.remove("p")});b.classList.add("p");if(after)after(g[0]);refreshPill()};row.appendChild(b)});
  row.appendChild(msg);return row}
/* 句子卡：看英文、先遮中文、可打自己的中文、看答案、自評 */
function sentCard(it,after){ensureAudio();var c=el("div","pr-card");
  c.appendChild(srcRow(it));c.insertAdjacentHTML('beforeend','<div class="en">'+esc(it.en)+'</div>');
  var row=el("div","pr-row"),pb=el("button","pr-b","🔊 聽");pb.type="button";pb.onclick=function(){speak(it.en)};row.appendChild(pb);c.appendChild(row);
  var ta=el("textarea");ta.placeholder="先自己翻成中文（也可以只在腦中想），再按「看答案」";ta.rows=2;c.appendChild(ta);
  var r2=el("div","pr-row"),sb=el("button","pr-b p","看答案");sb.type="button";r2.appendChild(sb);c.appendChild(r2);
  var ans=el("div","zh");ans.hidden=true;ans.textContent=it.zh;c.appendChild(ans);
  sb.onclick=function(){ans.hidden=false;sb.hidden=true;c.appendChild(gradeRow(it,after))};return c}
/* 反向單字卡：看中文（加圖示）想英文，翻面看英文與發音 */
function wordCard(it,after){ensureAudio();var c=el("div","pr-card"),ic=icon(it.en);
  c.appendChild(srcRow(it));c.insertAdjacentHTML('beforeend','<div class="lab">看中文，想想英文怎麼說</div>'+(ic?'<div class="ic vic" aria-hidden="true">'+esc(ic)+'</div>':"")+'<div class="big">'+esc(it.zh)+'</div>'+(it.pos?'<div class="c pr-note">'+esc(it.pos)+'</div>':""));
  var r2=el("div","pr-row"),fb=el("button","pr-b p","翻面看英文");fb.type="button";r2.appendChild(fb);c.appendChild(r2);
  var back=el("div");back.hidden=true;back.innerHTML='<div class="big" style="color:var(--ac)">'+esc(it.en)+'</div>'+(it.ipa?'<div class="c pr-note">'+esc(it.ipa)+'</div>':"")+(it.s?'<div class="lab" style="margin-top:10px">例句（取自課文）</div><div class="en" style="font-size:17px">'+esc(it.s)+'</div>':"")+(it.szh?'<div class="pr-note">'+esc(it.szh)+'</div>':"");
  var sp=el("button","pr-b","🔊 發音");sp.type="button";sp.onclick=function(){speak(it.en)};var r3=el("div","pr-row");r3.appendChild(sp);if(it.s){var se=el("button","pr-b","▶ 例句");se.type="button";se.setAttribute("aria-label","播放例句");se.onclick=function(){speak(it.s)};r3.appendChild(se)}back.appendChild(r3);c.appendChild(back);
  fb.onclick=function(){back.hidden=false;fb.hidden=true;speak(it.en);back.appendChild(gradeRow(it,after))};return c}
function itemCard(it,after){return it.k==="w"?wordCard(it,after):sentCard(it,after)}
/* ---------- 統計：本週糾正次數 ---------- */
function statsBox(box){box.innerHTML="";var w=week(),pct=Math.min(100,Math.round(w.total/w.goal*100));
  var c=el("div","pr-card");c.innerHTML='<div class="lab">本週被糾正次數（自評錯、部分對，加上你手動記的被批改處數）</div><div style="font-size:26px;font-weight:800">'+w.total+' <span class="pr-note" style="font-size:16px;font-weight:400">/ 目標 '+w.goal+'</span></div><div class="pr-bar-p" role="progressbar" aria-valuenow="'+w.total+'" aria-valuemin="0" aria-valuemax="'+w.goal+'"><i style="width:'+pct+'%"></i></div>';
  var d=el("div","pr-days"),names=["一","二","三","四","五","六","日"];w.days.forEach(function(x,i){var e=el("div");e.innerHTML=names[i]+"<b>"+(x.w+x.p+x.f)+"</b>";d.appendChild(e)});c.appendChild(d);
  var r=el("div","pr-row");r.appendChild(el("span","pr-note","被批改（Grok Bot 幫我改的處數）："));
  [["−1",-1],["+1",1],["+3",3]].forEach(function(x){var b=el("button","pr-b",x[0]);b.type="button";b.onclick=function(){addFixed(x[1]);statsBox(box);refreshPill()};r.appendChild(b)});
  c.appendChild(r);c.appendChild(el("div","pr-note","今天：錯 "+(load().log[dkey()]||{w:0}).w+"、部分 "+(load().log[dkey()]||{p:0}).p+"、被批改 "+(load().log[dkey()]||{f:0}).f));box.appendChild(c)}
/* ---------- 複習清單（review／daily 共用） ---------- */
function reviewList(box,onChange){box.innerHTML="";var d=dueList();
  if(!d.length){box.appendChild(el("div","pr-card","🎉 今天沒有待複習的項目。自評「錯」或「部分」的句子和單字會在 1、3、7、14 天後回來考你。"));return}
  d.forEach(function(it){var c=itemCard(it,function(){if(onChange)onChange()});box.appendChild(c)})}
/* ---------- 每日功課 ---------- */
function pickBy(a,n,seed){return a.slice().sort(function(x,y){return hash(seed+"|"+x.id)-hash(seed+"|"+y.id)}).slice(0,n)}
function sId(en){return "s:"+h36(nkey(en))}
function wId(w){return "w:"+nkey(w)}
function mkS(x,pl,p){return{k:"s",id:sId(x.en),en:x.en,zh:x.zh,p:x.p||p,pl:x.pl||pl,pe:x.pe||"",pz:x.pz||"",ne:x.ne||"",nz:x.nz||"",pid:x.pid||""}}
function mkW(x,pl,p){return{k:"w",id:wId(x.w),en:x.w,zh:x.zh,ipa:x.ipa||"",pos:x.pos||"",s:x.s||"",szh:x.szh||"",p:x.p||p,pl:x.pl||pl,ctx:x.ctx||null,pid:x.pid||""}}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function md(iso){try{var p=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Taipei",month:"numeric",day:"numeric"}).formatToParts(new Date(iso)),m="",d="";p.forEach(function(x){if(x.type==="month")m=x.value;if(x.type==="day")d=x.value});return m+"/"+d}catch(e){return""}}
function around(a,i){var o={},x=a[i-1],y=a[i+1];if(x){o.pe=x.en;o.pz=x.zh}if(y){o.ne=y.en;o.nz=y.zh}return o}
function xUnits(p){
  var u=(p.units||p.sentences||[]).filter(function(x){return x.en&&x.zh&&x.role!=="media"});
  if(u.length)return u;
  var te=(p.text||"").split(/\n+/),tz=(p.zh||"").split(/\n+/),out=[],i;
  for(i=0;i<te.length;i++){var en=te[i].trim(),zh=(tz[i]||"").trim();if(en&&zh)out.push({en:en,zh:zh})}
  return out;
}
function xPostPool(file,label,page){return jget(file).then(function(d){var S=[],W=[],seen={};
  d.posts.forEach(function(p){var PL=label+md(p.created_at)+" 推文",fl=xUnits(p),pid=p.id;
    fl.forEach(function(x,i){var n=x.en.split(/\s+/).length;if(n>=5&&n<=40)S.push(mkS(Object.assign({en:x.en,zh:x.zh,pid:pid},around(fl,i)),PL,page))});
    (p.vocab||[]).forEach(function(v){if(seen[nkey(v.w)])return;seen[nkey(v.w)]=1;var k=nm(v.ex||""),ctx=null;
      if(k)for(var i=0;i<fl.length;i++){if(nm(fl[i].en).indexOf(k)>=0){ctx=Object.assign({en:fl[i].en,zh:fl[i].zh,pid:pid},around(fl,i));break}}
      W.push(mkW({w:v.w,zh:v.zh,pos:v.pos,s:v.ex,szh:v.ex_zh,ctx:ctx,pid:pid},PL,page))})});
  return{s:S,w:W}}).catch(function(){return{s:[],w:[]}})}
function minerviniPool(){return xPostPool("data/minervini.json","Minervini ","minervini.html")}
function ackmanPool(){return xPostPool("data/ackman.json","Ackman ","x-investors.html?who=ackman")}
function marksPool(){return jget("data/marks-pool.json").then(function(d){return{s:d.sentences.map(function(x){return mkS(x)}),w:d.words.map(function(x){return mkW(x)})}}).catch(function(){return{s:[],w:[]}})}
function dailyPick(){var s=load(),k=dkey(),c=s.daily[k]&&s.daily[k].pick;
  if(c&&c.v===4)return Promise.resolve(c);
  return Promise.all([minerviniPool(),ackmanPool(),marksPool()]).then(function(r){var m=r[0],a=r[1],h=r[2],seed="daily-"+k;
    var ss=pickBy(m.s,1,seed).concat(pickBy(a.s,1,seed+"a")).concat(pickBy(h.s,1,seed+"h"));
    var ww=pickBy(m.w,1,seed).concat(pickBy(a.w,1,seed+"a")).concat(pickBy(h.w,3,seed+"h"));
    var sAll=m.s.concat(a.s,h.s),wAll=m.w.concat(a.w,h.w);
    if(ss.length<3)ss=ss.concat(pickBy(sAll.filter(function(x){return ss.indexOf(x)<0}),3-ss.length,seed+"b"));
    if(ww.length<5)ww=ww.concat(pickBy(wAll.filter(function(x){return ww.indexOf(x)<0}),5-ww.length,seed+"b"));
    var p={s:ss,w:ww,v:4},s2=load();s2.daily[k]=s2.daily[k]||{};s2.daily[k].pick=p;save(s2);return p})}
function dailyMark(id,grade){var s=load(),k=dkey(),d=s.daily[k]=s.daily[k]||{};d.g=d.g||{};d.g[id]=grade;
  if(d.pick){var all=d.pick.s.concat(d.pick.w);d.done=all.every(function(x){return d.g[x.id]})}save(s)}
function passages(p){var out=[],map={};
  p.s.forEach(function(it){var o=map[nm(it.en)];if(!o){o={it:it,en:it.en,zh:it.zh,pe:it.pe,pz:it.pz,ne:it.ne,nz:it.nz,words:[]};map[nm(it.en)]=o;out.push(o)}});
  p.w.forEach(function(it){var c=it.ctx||(it.s?{en:it.s,zh:it.szh}:null);if(!c)return;var o=map[nm(c.en)];if(!o){o={it:it,en:c.en,zh:c.zh,pe:c.pe||"",pz:c.pz||"",ne:c.ne||"",nz:c.nz||"",words:[]};map[nm(c.en)]=o;out.push(o)}o.words.push(it)});
  return out}
function boldIn(en,ws){var h=esc(en);ws.forEach(function(w){var t=esc(w.en).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");try{h=h.replace(new RegExp("("+t+")","i"),"<b>$1</b>")}catch(e){}});return h}
function pline(en,zh,main,ws){var r=el("div","pr-pl"+(main?" main":""));r.setAttribute("role","button");r.tabIndex=0;
  var t=el("div","pr-pt");t.innerHTML='<div class="e">'+(main?boldIn(en,ws||[]):esc(en))+'</div><div class="z">'+esc(zh)+'</div>';r.appendChild(t);
  r.onclick=function(ev){var kw=ev.target.closest&&ev.target.closest("b,.kw");var txt=(kw&&r.contains(kw)&&stripSupNum((kw.getAttribute("data-w")||kw.textContent||"").trim()))||en;
    document.querySelectorAll(".pr-pl.hl").forEach(function(x){x.classList.remove("hl")});r.classList.add("hl");speak(txt)};
  return r}
function passageCard(o){var c=el("div","pr-card");c.appendChild(srcRow(o.it,"看完整課文"));
  if(o.pe)c.appendChild(pline(o.pe,o.pz,false));c.appendChild(pline(o.en,o.zh,true,o.words));if(o.ne)c.appendChild(pline(o.ne,o.nz,false));
  if(o.words.length){var w=el("div","pr-note");w.textContent="今天單字："+o.words.map(function(x){return x.en+"（"+x.zh+"）"}).join("、");c.appendChild(w)}return c}
function aiPrompt(p,ps,g){var L=[],all=p.s.concat(p.w),bad=all.filter(function(x){return g[x.id]==="wrong"||g[x.id]==="part"});
  L.push("你是我的英文口說與寫作教練。我是台灣的英文學習者，正在用投資相關文章學英文。請全程用繁體中文說明，英文例句與練習內容保持英文。","");
  L.push("【今日課文（來源）】");ps.forEach(function(o,i){L.push((i+1)+". ["+(o.it.pl||o.it.p||"")+"] "+o.en+"（"+o.zh+"）")});L.push("");
  L.push("【今日目標單字】");p.w.forEach(function(w){L.push("- "+w.en+(w.pos?" ("+w.pos+")":"")+"："+w.zh+(w.s?"；例句："+w.s:""))});L.push("");
  L.push("【我今天答錯或只對一部分的項目】");if(!bad.length)L.push("（目前沒有，或我還沒做完測驗）");bad.forEach(function(x){L.push("- "+(g[x.id]==="wrong"?"❌ ":"🟡 ")+x.en+"："+x.zh)});L.push("");
  L.push("【請依序帶我做兩段練習】","規則：一次只做一步，每一步結束都要停下來等我回覆，不要一次丟出全部題目；我的回答有問題時先指出，再給修正版和一個更自然的說法。","");
  L.push("練習一：口說","1. 用英文一次問我一個和今日課文有關的問題，請我用今天的目標單字回答（每題至少用 1 個目標單字）。","2. 我回答後，幫我改文法、用字，以及容易念錯或不自然的地方（重音、連音、易混的字），然後請我把修正後的句子大聲念一遍（跟讀），再問下一題。","3. 共 4 題。","","練習二：寫作","1. 依序請我用每一個目標單字各寫一句自己的英文句子（最好跟投資或交易有關），一次一個單字。","2. 我寫完後，先改錯，再給改寫版本與 1–2 個更自然的說法，並簡短說明差在哪。","3. 把我答錯或只對一部分的項目，各再出一題小題目給我練。","","結尾：兩段練習都完成後，用繁體中文給我總結：口說與寫作各打一個 1–10 的分數、我最常犯的 2–3 種錯誤，以及明天最值得複習的 3 個單字或句型。","現在請從練習一的第一題開始。");
  return L.join("\n")}
function dailyView(box){box.innerHTML="";
  dailyPick().then(function(p){var s=load(),k=dkey(),d=s.daily[k]||{},g=d.g||{},all=p.s.concat(p.w),ps=passages(p);ensureAudio();
    var head=el("div","pr-card"),prog=el("div");head.appendChild(prog);box.appendChild(head);
    var pv=null;
    function upd(){var s2=load(),d2=s2.daily[k]||{},g2=d2.g||{},n=all.filter(function(x){return g2[x.id]}).length;
      prog.innerHTML='<div class="lab">'+k+' 今日進度</div><div style="font-size:24px;font-weight:800">'+n+' / '+all.length+(n===all.length?' ✅ 完成':'')+'</div><div class="pr-bar-p"><i style="width:'+Math.round(n/all.length*100)+'%"></i></div><div class="pr-note" style="margin-top:6px">🔥 連續完成 '+streak()+' 天</div>';
      var sb=document.getElementById("st");if(sb)statsBox(sb);if(pv)pv.textContent=aiPrompt(p,ps,g2)}
    upd();
    /* 1 先讀 */
    box.appendChild(el("h2",null,"① 📖 今日課文（先讀）"));box.appendChild(el("div","pr-note","今天的題目都從這幾段來。點句子就能聽，點粗體單字聽單字；前後各附一句上下文。想看整課按「看完整課文」。"));
    ps.forEach(function(o){box.appendChild(passageCard(o))});
    var quiz=el("div"),started=!!d.started||Object.keys(g).length>0,rb=el("div","pr-row"),sb2=el("button","pr-b p","✅ 讀完了，開始考試");sb2.type="button";rb.appendChild(sb2);box.appendChild(rb);
    function show(){rb.hidden=true;quiz.hidden=false}
    sb2.onclick=function(){var s3=load();s3.daily[k]=s3.daily[k]||{};s3.daily[k].started=true;save(s3);show();quiz.scrollIntoView({behavior:"smooth",block:"start"})};
    function sect(t,items){quiz.appendChild(el("h2",null,t));items.forEach(function(it){var c=itemCard(it,function(gr){dailyMark(it.id,gr);upd()});if(g[it.id]){c.appendChild(el("div","pr-note","今天已自評："+GL[g[it.id]]))}quiz.appendChild(c)})}
    sect("② 句子：遮中文，自己翻（"+p.s.length+" 句）",p.s);sect("③ 反向單字卡：看中文想英文（"+p.w.length+" 個）",p.w);
    box.appendChild(quiz);quiz.hidden=!started;rb.hidden=started;
    var due=dueList();box.appendChild(el("h2",null,"④ 今日複習（"+due.length+"）"));var rv=el("div");box.appendChild(rv);reviewList(rv,upd);
    /* 今日總結＋AI 練習指令 */
    box.appendChild(el("h2",null,"⑤ 今日總結＋AI 練習指令"));
    var sc=el("div","pr-card");sc.appendChild(el("div","pr-note","把下面的指令貼到任何 AI 聊天機器人，它會帶你做口說與寫作練習（一步一步、等你回覆、最後給分數）。會附上今天的課文、單字，以及你答錯的項目；做完測驗後再複製，內容會更完整。"));
    var r2=el("div","pr-row"),cb=el("button","pr-b p","📋 複製 AI 練習指令");cb.type="button";r2.appendChild(cb);sc.appendChild(r2);
    var dt=document.createElement("details");dt.style.marginTop="8px";var sm=el("summary",null,"預覽指令內容");sm.style.cssText="min-height:44px;display:flex;align-items:center;cursor:pointer";dt.appendChild(sm);pv=el("pre");pv.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:14px;background:var(--bg);border:1px solid var(--ln);border-radius:10px;padding:10px;margin:6px 0 0";dt.appendChild(pv);sc.appendChild(dt);box.appendChild(sc);
    cb.onclick=function(){var g3=(load().daily[k]||{}).g||{};var t=aiPrompt(p,ps,g3);copyText(t).then(function(){toast("已複製，貼到任何 AI 聊天就能開始練習")})};
    upd()})}
/* ---------- 頁面詞彙（反向單字卡／今日造句） ---------- */
function pageVocab(){var W=window.WEEK,pl=(document.title||"").split("｜")[0],p=location.pathname.split("/").pop()||"index.html";
  function out(a){return a.filter(function(x){return x.en&&x.zh})}
  if(W&&W.cards)return Promise.resolve(out(W.cards.map(function(c){return mkW({w:c.w,zh:c.zh,ipa:c.ipa,pos:c.pos,s:c.ex,szh:c.exzh},pl,p)})));
  var M=window.SEA||window.RACE||window.MEMO;
  if(M&&M.vocab)return Promise.resolve(out(M.vocab.map(function(v){return mkW({w:v.w,zh:v.zh,ipa:v.ipa,pos:v.pos,s:v.ex,szh:v.exzh},pl,p)})));
  function fromPosts(d,page){var seen={},a=[];(d.posts||[]).forEach(function(q){(q.vocab||[]).forEach(function(v){if(!seen[nkey(v.w)]){seen[nkey(v.w)]=1;a.push(mkW({w:v.w,zh:v.zh,pos:v.pos,s:v.ex,szh:v.ex_zh},pl,page||p))}})});return a}
  if(/minervini\.html$/.test(p)){return jget("data/minervini.json").then(function(d){return fromPosts(d,"minervini.html")}).catch(function(){return[]})}
  if(/ackman\.html$/.test(p)){return jget("data/ackman.json").then(function(d){return fromPosts(d,"x-investors.html?who=ackman")}).catch(function(){return[]})}
  if(/annawong\.html$/.test(p)){return jget("data/annawong.json").then(function(d){return fromPosts(d,"x-investors.html?who=annawong")}).catch(function(){return[]})}
  if(/x-investors\.html$/.test(p)||/x-reads\.html$/.test(p)){
    if(/x-reads/.test(p))return jget("data/x-reads.json").then(fromPosts).catch(function(){return[]});
    var wh=(/who=([^&]+)/.exec(location.search)||[])[1];
    var files=wh==="minervini"?[["data/minervini.json","minervini.html"]]:wh==="ackman"?[["data/ackman.json","x-investors.html?who=ackman"]]:wh==="annawong"?[["data/annawong.json","x-investors.html?who=annawong"]]:[["data/minervini.json","minervini.html"],["data/ackman.json","x-investors.html?who=ackman"],["data/annawong.json","x-investors.html?who=annawong"]];
    return Promise.all(files.map(function(f){return jget(f[0]).then(function(d){return fromPosts(d,f[1])}).catch(function(){return[]})})).then(function(arr){var seen={},a=[];arr.forEach(function(list){list.forEach(function(x){if(!seen[nkey(x.en)]){seen[nkey(x.en)]=1;a.push(x)}})});return a})
  }
  return Promise.resolve([])}
function overlay(title,build){var ov=el("div","pr-ov"),sh=el("div","pr-sheet");var h=el("div","pr-h");h.appendChild(el("b",null,title));var x=el("button","pr-b","關閉");x.type="button";h.appendChild(x);sh.appendChild(h);ov.appendChild(sh);document.body.appendChild(ov);
  document.body.style.overflow="hidden";function close(){ov.remove();document.body.style.overflow="";stopAudio();refreshPill()}x.onclick=close;ov.addEventListener("click",function(e){if(e.target===ov)close()});build(sh);return close}
function deckView(){overlay("🔄 反向單字卡",function(sh){var box=el("div");sh.appendChild(box);box.textContent="載入中…";
  pageVocab().then(function(v){if(!v.length){box.textContent="這一頁沒有單字，可以到課程頁或 Marks／Minervini 頁使用。";return}
    var seed=dkey()+(Date.now()>>>12),a=pickBy(v.map(function(x){return x}),v.length,seed),i=0;
    function show(){box.innerHTML="";if(i>=a.length){box.appendChild(el("div","pr-card","這一頁的單字都練完了 🎉 答錯的已加進「今日複習」。"));return}
      box.appendChild(el("div","pr-note",(i+1)+" / "+a.length));box.appendChild(wordCard(a[i],function(){var nx=el("div","pr-row"),b=el("button","pr-b p","下一張 ›");b.type="button";b.onclick=function(){i++;show()};nx.appendChild(b);box.lastChild.appendChild(nx)}))}
    show()})})}
function copyText(t){return(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){var ta=el("textarea");ta.value=t;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();try{document.execCommand("copy")}catch(e){}ta.remove()})}
function hwView(){overlay("✍️ 今日造句",function(sh){var box=el("div");sh.appendChild(box);box.textContent="載入中…";
  pageVocab().then(function(v){if(!v.length){box.textContent="這一頁沒有單字可以造句。";return}
    var s=load(),due=v.filter(function(x){return s.items[x.id]}),rest=v.filter(function(x){return !s.items[x.id]}),k=dkey();
    var pick=due.slice(0,1).concat(pickBy(rest,3-Math.min(1,due.length),"hw-"+k)).slice(0,3);
    box.innerHTML="";box.appendChild(el("div","pr-note","用今天這幾個字各造一句自己的英文（最好跟交易有關）。寫完按「複製批改訊息」，貼到 Grok Bot 聊天，我幫你改。"));
    var tas=[];pick.forEach(function(x,i){var c=el("div","pr-card pr-hw"),ic=icon(x.en);c.innerHTML='<div class="en"><b>'+(i+1)+'. '+(ic?'<span class="vic" aria-hidden="true" style="font-size:1.4em;vertical-align:middle;margin-right:4px">'+esc(ic)+'</span>':"")+esc(x.en)+'</b> <span class="pr-note">'+esc(x.pos)+'　'+esc(x.zh)+'</span></div>'+(x.s?'<div class="pr-note">課文例句：'+esc(x.s)+'</div>':"");
      var ta=el("textarea");ta.rows=2;ta.placeholder="用 "+x.en+" 造一句…";c.appendChild(ta);tas.push(ta);box.appendChild(c)});
    var r=el("div","pr-row"),cb=el("button","pr-b p","📋 複製批改訊息");cb.type="button";r.appendChild(cb);box.appendChild(r);
    cb.onclick=function(){var lines=[];pick.forEach(function(x,i){if(tas[i].value.trim())lines.push((i+1)+". "+x.en+"（"+x.zh+"）："+tas[i].value.trim())});
      if(!lines.length){toast("先寫至少一句");return}
      var msg="【造句批改】\n頁面："+(pick[0].pl||document.title)+"（"+(pick[0].p||location.pathname.split("/").pop())+"）\n日期："+k+"\n單字與我的句子：\n"+lines.join("\n")+"\n請幫我改文法、用字和自然度，說明錯在哪，並給一個更自然的說法。";
      copyText(msg).then(function(){toast("已複製，貼到 Grok Bot 聊天就可以了")})}})})}
/* ---------- 回課文：?hl=句子片段 → 切到正確分頁、捲動並標示該句 ---------- */
var UNITSEL=".mv-s,.sn,.mm-seg,.mm-b";
function findUnit(q){q=nm(q);var us=document.querySelectorAll(UNITSEL+",.mv-pass");for(var i=0;i<us.length;i++){var inf=unitInfo(us[i]);if(inf&&nm(inf.en).indexOf(q)>=0)return us[i]}
  /* 找不到逐句時，改標整則貼文卡 */
  us=document.querySelectorAll(".mv-pass,.mv-post,.pa");for(i=0;i<us.length;i++){var t=nm(nodePlain(us[i]));if(t.indexOf(q)>=0)return us[i].closest(".mv-post")||us[i]}return null}
function openTabs(u){for(var n=0;n<6;n++){var e=u.parentElement,h=null;while(e&&e!==document.body){if(e.hidden){h=e;break}e=e.parentElement}if(!h)return;
  if(h.id&&h.id.indexOf("sec-")===0){var b=document.querySelector('button[data-sec="'+h.id.slice(4)+'"]');if(b)b.click();else h.hidden=false}
  else if(h.classList.contains("mv-pn")){var card=h.closest(".mv-post"),pn=[].slice.call(card.querySelectorAll(":scope > .mv-pn")),i=pn.indexOf(h),tb=card.querySelectorAll(".mv-tabs button");if(tb[i])tb[i].click();else h.hidden=false}
  else h.hidden=false}}
function hlText(q){var tries=0;(function go(){var u=findUnit(q);if(!u){if(++tries<30)setTimeout(go,300);return}
  openTabs(u);setTimeout(function(){document.querySelectorAll(".pr-hl").forEach(function(x){x.classList.remove("pr-hl")});u.classList.add("pr-hl");try{u.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){u.scrollIntoView()}
    setTimeout(function(){u.classList.remove("pr-hl")},9000)},250)})()}
/* ---------- 逐句：練習模式 ---------- */
var rec={cur:null};
function recType(){var T=["audio/mp4","audio/webm;codecs=opus","audio/webm"];if(!window.MediaRecorder)return null;for(var i=0;i<T.length;i++){try{if(MediaRecorder.isTypeSupported(T[i]))return T[i]}catch(e){}}return""}
function unitInfo(u){var en,zh;
  if(u.classList.contains("mv-pass")){var z=u.parentNode&&u.parentNode.querySelector(".mv-zh");return{en:nodePlain(u),zh:z?z.textContent.trim():""}}
  if(u.classList.contains("pa")){en=$(".et",u);zh=$(".zhs",u);return en?{en:nodePlain(en),zh:zh?zh.textContent.trim():""}:null}
  if(u.classList.contains("mv-s")){en=$(".mv-en",u);zh=$(".mv-zh",u);return en&&zh?{en:stripSupNum(en.textContent.replace(/^\s*\d+\.\s*/,"")),zh:zh.textContent}:null}
  if(u.classList.contains("sn")){var z=$(".zhs",u);if(!z)return null;var c=u.cloneNode(true);var zz=c.querySelector(".zhs");zz&&zz.remove();return{en:nodePlain(c),zh:z.textContent}}
  if(u.classList.contains("mm-seg")){var ens=u.querySelectorAll(".mm-en"),zhs=u.querySelectorAll(".mm-zh");return ens.length===1&&zhs.length===1?{en:nodePlain(ens[0]),zh:zhs[0].textContent.trim()}:null}
  en=u.querySelector(":scope > .mm-en");zh=u.querySelector(":scope > .mm-zh");return en&&zh?{en:nodePlain(en),zh:zh.textContent.trim()}:null}
function iconBtn(label,text,extra){var b=el("button",(extra?extra+" ":"")+"mv-act",text);b.type="button";b.setAttribute("aria-label",label);return b}
function buildBar(u,info){var p=location.pathname.split("/").pop()||"index.html",pl=(document.title||"").split("｜")[0];
  var it={k:"s",id:sId(info.en),en:info.en,zh:info.zh,p:p,pl:pl},bar=el("div","pr-bar");
  var acts=u.querySelector(".mv-acts");
  var ta=el("textarea");ta.rows=2;ta.placeholder="先自己翻成中文（也可以只在腦中想），再按「看答案」";bar.appendChild(ta);
  var r1=el("div","pr-row"),sb=el("button","pr-b p","看答案");sb.type="button";r1.appendChild(sb);bar.appendChild(r1);
  var gr=null;
  var lb=iconBtn("定位本句","📍");
  lb.onclick=function(){u.classList.add("pr-hl");u.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){u.classList.remove("pr-hl")},6000)};
  if(acts)acts.appendChild(lb);
  sb.onclick=function(){u.classList.add("pr-rev");sb.hidden=true;gr=gradeRow(it,null);bar.insertBefore(gr,r1.nextSibling);var lc=gr.querySelector("a.pr-b");if(lc)lc.remove();if(!acts){var old=el("button","pr-b","📍 定位本句");old.type="button";old.onclick=lb.onclick;gr.insertBefore(old,gr.firstChild)}};
  /* 錄音：有句旁圖示欄就放進去，其餘按鈕用同一套小圖示 */
  var r2=el("div","pr-acts");
  var rb=iconBtn("錄音","🎙"),mine=iconBtn("我的錄音","▶"),orig=iconBtn("原音","🔊"),alt=iconBtn("交替比較","🔀"),msg=el("span","pr-note");
  mine.title="我的錄音";orig.title="原音";alt.title="交替比較";
  if(acts){acts.appendChild(rb)}else r2.appendChild(rb);
  [mine,orig,alt].forEach(function(b){r2.appendChild(b)});r2.appendChild(msg);bar.appendChild(r2);
  mine.hidden=orig.hidden=alt.hidden=true;var url=null,mr=null,stream=null,au=null,tok=0;
  function playMine(){return new Promise(function(res){if(!url)return res();try{if(au){au.pause()}au=new Audio(url);au.setAttribute("playsinline","");au.onended=res;au.onerror=res;var pr=au.play();if(pr&&pr.catch)pr.catch(res)}catch(e){res()}})}
  function playOrig(){return window.TTS?TTS.play(info.en,1):Promise.resolve()}
  mine.onclick=function(){stopAudio();playMine()};orig.onclick=function(){if(au)au.pause();speak(info.en)};
  alt.onclick=function(){var my=++tok;stopAudio();if(au)au.pause();try{TTS.unlock()}catch(e){}msg.textContent="原音 → 你的錄音";playOrig().then(function(d){if(my!==tok||d===null)return;return playMine()}).then(function(){if(my===tok)msg.textContent="比較看看哪裡不一樣"})};
  rb.onclick=function(){
    if(mr&&mr.state==="recording"){mr.stop();return}
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){msg.textContent="這個瀏覽器不支援錄音（iPhone 請用 Safari，iOS 14.3 以上）";return}
    stopAudio();if(au)au.pause();
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){stream=s;var mt=recType(),chunks=[];try{mr=mt?new MediaRecorder(s,{mimeType:mt}):new MediaRecorder(s)}catch(e){mr=new MediaRecorder(s)}
      mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
      mr.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});rb.textContent="🎙";rb.setAttribute("aria-label","重錄");rb.classList.remove("rec");if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||mt||"audio/mp4"}));mine.hidden=orig.hidden=alt.hidden=false;msg.textContent="錄好了（只存在這個瀏覽器，重新整理就清掉）"};
      mr.start();rb.textContent="⏹";rb.setAttribute("aria-label","停止錄音");rb.classList.add("rec");msg.textContent="錄音中…唸完按停止"}).catch(function(){msg.textContent="需要麥克風權限：請在瀏覽器或 iPhone 設定允許麥克風"})};
  /* 阻擋事件冒泡，避免觸發句子播放／查字 */
  ["click","pointerdown","pointerup","touchstart","touchend","mousedown","mouseup","dblclick","contextmenu"].forEach(function(ev){
    bar.addEventListener(ev,function(e){e.stopPropagation()});
    if(acts)acts.addEventListener(ev,function(e){if(e.target.closest(".mv-act"))e.stopPropagation()})
  });
  return bar}

function scan(){var units=document.querySelectorAll(UNITSEL);
  units.forEach(function(u){if(u.dataset.pr)return;var info=unitInfo(u);if(!info||!info.en||!info.zh)return;u.dataset.pr="1";u.classList.add("pr-u");var bb=buildBar(u,info);if(u.classList.contains("mm-seg"))u.appendChild(bb);else u.after(bb)})}
var obs=null,tm=0;
function setMode(on){document.body.classList.toggle("pr-on",on);try{localStorage.setItem("invPracticeMode",on?"1":"0")}catch(e){}
  if(on){scan();if(!obs){obs=new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(scan,150)});obs.observe(document.body,{childList:true,subtree:true})}}
  else{document.querySelectorAll(".pr-u.pr-rev").forEach(function(u){u.classList.remove("pr-rev")})}}
/* ---------- 浮動按鈕與選單 ---------- */
var pill=null;
function refreshPill(){if(!pill)return;var n=dueList().length;pill.innerHTML="🎯 練習"+(n?'<span class="n">'+n+'</span>':"")}
function menu(){overlay("🎯 練習",function(sh){
  var on=document.body.classList.contains("pr-on");
  var c=el("div","pr-card");c.innerHTML='<div class="lab">逐句練習</div><div class="pr-note">開啟後，每一句的中文會先遮住，你可以先打自己的翻譯、按「看答案」並自評，每句也有🎙錄音可以和原音比較。</div>';
  var r=el("div","pr-row"),t=el("button","pr-b "+(on?"":"p"),on?"關閉練習模式":"開啟練習模式");t.type="button";t.onclick=function(){setMode(!on);document.querySelector(".pr-ov")&&document.querySelector(".pr-ov").remove();document.body.style.overflow="";refreshPill();toast(!on?"練習模式已開啟":"練習模式已關閉")};r.appendChild(t);c.appendChild(r);sh.appendChild(c);
  var r2=el("div","pr-row");[["🔄 反向單字卡",deckView],["✍️ 今日造句",hwView]].forEach(function(x){var b=el("button","pr-b",x[0]);b.type="button";b.onclick=function(){document.querySelector(".pr-ov").remove();document.body.style.overflow="";x[1]()};r2.appendChild(b)});
  var l1=el("a","pr-b","📅 每日功課");l1.href="daily.html";l1.style.textDecoration="none";var l2=el("a","pr-b","🔁 今日複習（"+dueList().length+"）");l2.href="review.html";l2.style.textDecoration="none";r2.appendChild(l1);r2.appendChild(l2);sh.appendChild(r2);
  var sb=el("div");sh.appendChild(sb);statsBox(sb)})}
function init(){try{var pg=location.pathname.split('/').pop()||'index.html';if(/^(lesson\d+|sea-change|race-to-the-bottom|memo-ai|bubble-watch|minervini|ackman|annawong|x-investors|x-reads)\.html$/.test(pg))markRead(pg)}catch(e){}
  try{var m0=/[?&]hl=([^&]+)/.exec(location.search);if(m0)hlText(decodeURIComponent(m0[1]))}catch(e){}
  if(window.PR_NOPILL)return;
  pill=el("button","pr-pill");pill.type="button";pill.setAttribute("aria-label","練習功能");pill.onclick=menu;document.body.appendChild(pill);refreshPill();
  var m=null;try{m=localStorage.getItem("invPracticeMode")}catch(e){}if(m==="1")setMode(true)}
window.PR={markRead:markRead,rate:rate,dueList:dueList,queueAll:queueAll,week:week,streak:streak,addFixed:addFixed,dkey:dkey,statsBox:statsBox,reviewList:reviewList,dailyView:dailyView,itemCard:itemCard,dueCount:function(){return dueList().length},daily:dailyPick,load:load};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
