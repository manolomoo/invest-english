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
function doneDay(s,k){var d=s.daily[k];return !!(d&&d.done)}
function streak(){var s=load(),k=dkey(),n=0,d=new Date();if(!doneDay(s,k))d=addDays(d,-1);while(doneDay(s,dkey(d))){n++;d=addDays(d,-1)}return n}
function speak(t){try{if(window.TTS){TTS.unlock&&TTS.unlock();TTS.play(t,1)}else if(window.MW)MW.speak(t)}catch(e){}}
function stopAudio(){try{window.TTS&&TTS.cancel()}catch(e){}}
/* ---------- 樣式 ---------- */
var css=".pr-bar{display:none;margin:6px 0 10px;padding:10px;border:1px dashed var(--ac);border-radius:12px;background:var(--tint);font-size:16px;line-height:1.5;min-width:0}"
+"body.pr-on .pr-bar{display:block}"
+"body.pr-on .pr-u:not(.pr-rev) .mv-zh,body.pr-on .pr-u:not(.pr-rev) .mm-zh,body.pr-on .pr-u:not(.pr-rev) .zhs{display:none!important}"
+"body.pr-on .pr-u.pr-rev .mm-zh,body.pr-on .pr-u.pr-rev .zhs,body.pr-on .pr-u.pr-rev .mv-zh{display:block!important}"
+".pr-bar textarea,.pr-card textarea,.pr-hw textarea{width:100%;box-sizing:border-box;min-height:64px;padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--cd);color:var(--fg);font:inherit;font-size:max(16px,1em);resize:vertical}"
+".pr-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;align-items:center}"
+".pr-b{min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--ln);background:var(--cd);color:var(--fg);font:inherit;font-size:16px;cursor:pointer;-webkit-tap-highlight-color:transparent}"
+".pr-b.p{background:var(--ac);border-color:var(--ac);color:#fff}.pr-b.ok{border-color:var(--ok);color:var(--ok)}.pr-b.bad{border-color:var(--bad);color:var(--bad)}.pr-b.mid{border-color:#c98a00;color:#c98a00}.pr-b.rec{background:var(--bad);border-color:var(--bad);color:#fff}.pr-b[disabled]{opacity:.45}"
+".pr-note{font-size:14px;color:var(--mu)}"
+".pr-pill{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:90;min-height:48px;padding:0 16px;border-radius:24px;border:0;background:var(--ac);color:#fff;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)}"
+".pr-pill .n{background:#fff;color:var(--ac);border-radius:10px;padding:0 6px;margin-left:6px;font-size:14px}"
+".pr-ov{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}"
+".pr-sheet{background:var(--bg);color:var(--fg);width:100%;max-width:640px;max-height:92dvh;overflow:auto;border-radius:18px 18px 0 0;padding:16px max(16px,env(safe-area-inset-right,0px)) calc(20px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box}"
+"@media(min-width:900px){.pr-ov{align-items:center}.pr-sheet{border-radius:18px;max-height:86vh}}"
+".pr-h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.pr-h b{font-size:18px}"
+".pr-card{background:var(--cd);border:1px solid var(--ln);border-radius:14px;padding:14px;margin:10px 0;text-align:left;min-width:0}"
+".pr-card .en{font-size:20px;line-height:1.6;overflow-wrap:anywhere}.pr-card .zh{font-size:19px;line-height:1.6;color:var(--ac);overflow-wrap:anywhere;margin-top:6px}"
+".pr-card .big{font-size:28px;font-weight:800;text-align:center;overflow-wrap:anywhere}.pr-card .ic{font-size:44px;text-align:center}.pr-card .c{text-align:center}"
+".pr-card .lab{font-size:13px;color:var(--mu);margin-bottom:4px}"
+".pr-bar-p{height:14px;border-radius:7px;background:var(--ln);overflow:hidden}.pr-bar-p i{display:block;height:100%;background:var(--ok);width:0}"
+".pr-days{display:flex;gap:4px;margin-top:8px}.pr-days div{flex:1;text-align:center;font-size:12px;color:var(--mu);border-radius:8px;background:var(--cd);border:1px solid var(--ln);padding:4px 0}.pr-days b{display:block;font-size:16px;color:var(--fg)}"
+".pr-toast{position:fixed;left:50%;bottom:calc(80px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:12px;z-index:300;font-size:15px}"
+".pr-chk{display:flex;gap:10px;align-items:center;margin:6px 0;font-size:17px}.pr-chk span{font-size:22px}"
+".pr-list{display:flex;flex-direction:column;gap:6px;margin:8px 0}.pr-li{background:var(--cd);border:1px solid var(--ln);border-radius:10px;padding:8px 10px;font-size:15px;overflow-wrap:anywhere}.pr-li small{color:var(--mu)}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function toast(m){var t=el("div","pr-toast",m);document.body.appendChild(t);setTimeout(function(){t.remove()},1800)}
function icon(w){try{return window.VICON?VICON.get(w)||"":""}catch(e){return""}}
/* ---------- 元件：自評按鈕 ---------- */
var GL={ok:"✅ 對",part:"🟡 部分",wrong:"❌ 錯"};
function gradeRow(it,after,hint){var row=el("div","pr-row"),msg=el("span","pr-note");
  [["ok","ok"],["part","mid"],["wrong","bad"]].forEach(function(g){var b=el("button","pr-b "+g[1],GL[g[0]]);b.type="button";
    b.onclick=function(){var q=rate(it,g[0]);msg.textContent=g[0]==="ok"?(q?"記下了，下次間隔拉長":"很好！"):"已加入複習，"+(q?q.due:"")+" 再考你";
      row.querySelectorAll("button").forEach(function(x){x.classList.remove("p")});b.classList.add("p");if(after)after(g[0]);refreshPill()};row.appendChild(b)});
  row.appendChild(msg);return row}
/* 句子卡：看英文、先遮中文、可打自己的中文、看答案、自評 */
function sentCard(it,after){var c=el("div","pr-card");
  c.innerHTML='<div class="lab">'+esc(it.pl||"")+'</div><div class="en">'+esc(it.en)+'</div>';
  var row=el("div","pr-row"),pb=el("button","pr-b","🔊 聽");pb.type="button";pb.onclick=function(){speak(it.en)};row.appendChild(pb);c.appendChild(row);
  var ta=el("textarea");ta.placeholder="先自己翻成中文（也可以只在腦中想），再按「看答案」";ta.rows=2;c.appendChild(ta);
  var r2=el("div","pr-row"),sb=el("button","pr-b p","看答案");sb.type="button";r2.appendChild(sb);c.appendChild(r2);
  var ans=el("div","zh");ans.hidden=true;ans.textContent=it.zh;c.appendChild(ans);
  sb.onclick=function(){ans.hidden=false;sb.hidden=true;c.appendChild(gradeRow(it,after))};return c}
/* 反向單字卡：看中文（加圖示）想英文，翻面看英文與發音 */
function wordCard(it,after){var c=el("div","pr-card"),ic=icon(it.en);
  c.innerHTML='<div class="lab">'+esc(it.pl||"")+'　看中文，想想英文怎麼說</div>'+(ic?'<div class="ic" aria-hidden="true">'+esc(ic)+'</div>':"")+'<div class="big">'+esc(it.zh)+'</div>'+(it.pos?'<div class="c pr-note">'+esc(it.pos)+'</div>':"");
  var r2=el("div","pr-row"),fb=el("button","pr-b p","翻面看英文");fb.type="button";r2.appendChild(fb);c.appendChild(r2);
  var back=el("div");back.hidden=true;back.innerHTML='<div class="big" style="color:var(--ac)">'+esc(it.en)+'</div>'+(it.ipa?'<div class="c pr-note">'+esc(it.ipa)+'</div>':"")+(it.s?'<div class="en" style="font-size:17px;margin-top:8px">'+esc(it.s)+'</div>':"")+(it.szh?'<div class="pr-note">'+esc(it.szh)+'</div>':"");
  var sp=el("button","pr-b","🔊 發音");sp.type="button";sp.onclick=function(){speak(it.en)};var r3=el("div","pr-row");r3.appendChild(sp);back.appendChild(r3);c.appendChild(back);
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
function mkS(x,pl,p){return{k:"s",id:sId(x.en),en:x.en,zh:x.zh,p:x.p||p,pl:x.pl||pl}}
function mkW(x,pl,p){return{k:"w",id:wId(x.w),en:x.w,zh:x.zh,ipa:x.ipa||"",pos:x.pos||"",s:x.s||"",szh:x.szh||"",p:x.p||p,pl:x.pl||pl}}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function minerviniPool(){return jget("data/minervini.json").then(function(d){var S=[],W=[],seen={};
  d.posts.forEach(function(p){(p.sentences||[]).forEach(function(s){if(s.en&&s.zh&&s.role!=="media"&&s.en.split(/\s+/).length>=5&&s.en.split(/\s+/).length<=40)S.push(mkS(s,"Minervini","minervini.html"))});
    (p.vocab||[]).forEach(function(v){if(!seen[nkey(v.w)]){seen[nkey(v.w)]=1;W.push(mkW({w:v.w,zh:v.zh,pos:v.pos,s:v.ex,szh:v.ex_zh},"Minervini","minervini.html"))}})});
  return{s:S,w:W}}).catch(function(){return{s:[],w:[]}})}
function marksPool(){return jget("data/marks-pool.json").then(function(d){return{s:d.sentences.map(function(x){return mkS(x)}),w:d.words.map(function(x){return mkW(x)})}}).catch(function(){return{s:[],w:[]}})}
function dailyPick(){var s=load(),k=dkey();if(s.daily[k]&&s.daily[k].pick)return Promise.resolve(s.daily[k].pick);
  return Promise.all([minerviniPool(),marksPool()]).then(function(r){var m=r[0],h=r[1],seed="daily-"+k;
    var ss=pickBy(m.s,1,seed).concat(pickBy(h.s,2,seed)),ww=pickBy(m.w,2,seed).concat(pickBy(h.w,3,seed));
    if(ss.length<3)ss=ss.concat(pickBy(h.s.concat(m.s).filter(function(x){return ss.indexOf(x)<0}),3-ss.length,seed+"b"));
    if(ww.length<5)ww=ww.concat(pickBy(h.w.concat(m.w).filter(function(x){return ww.indexOf(x)<0}),5-ww.length,seed+"b"));
    var p={s:ss,w:ww},s2=load();s2.daily[k]=s2.daily[k]||{};s2.daily[k].pick=p;save(s2);return p})}
function dailyMark(id,grade){var s=load(),k=dkey(),d=s.daily[k]=s.daily[k]||{};d.g=d.g||{};d.g[id]=grade;
  if(d.pick){var all=d.pick.s.concat(d.pick.w);d.done=all.every(function(x){return d.g[x.id]})}save(s)}
function dailyView(box){box.innerHTML="";
  dailyPick().then(function(p){var s=load(),k=dkey(),d=s.daily[k]||{},g=d.g||{},all=p.s.concat(p.w);
    var head=el("div","pr-card"),prog=el("div");head.appendChild(prog);box.appendChild(head);
    function upd(){var s2=load(),d2=s2.daily[k]||{},g2=d2.g||{},n=all.filter(function(x){return g2[x.id]}).length;
      prog.innerHTML='<div class="lab">'+k+' 今日進度</div><div style="font-size:24px;font-weight:800">'+n+' / '+all.length+(n===all.length?' ✅ 完成':'')+'</div><div class="pr-bar-p"><i style="width:'+Math.round(n/all.length*100)+'%"></i></div><div class="pr-note" style="margin-top:6px">🔥 連續完成 '+streak()+' 天</div>';var sb=document.getElementById("st");if(sb)statsBox(sb)}
    upd();
    function sect(t,items){box.appendChild(el("h2",null,t));items.forEach(function(it){var c=itemCard(it,function(gr){dailyMark(it.id,gr);upd()});if(g[it.id]){var m=el("div","pr-note","今天已自評："+GL[g[it.id]]);c.appendChild(m)}box.appendChild(c)})}
    sect("① 句子：遮中文，自己翻（"+p.s.length+" 句）",p.s);sect("② 反向單字卡：看中文想英文（"+p.w.length+" 個）",p.w);
    var due=dueList();box.appendChild(el("h2",null,"③ 今日複習（"+due.length+"）"));var rb=el("div");box.appendChild(rb);reviewList(rb,upd)})}
/* ---------- 頁面詞彙（反向單字卡／今日造句） ---------- */
function pageVocab(){var W=window.WEEK,pl=(document.title||"").split("｜")[0],p=location.pathname.split("/").pop()||"index.html";
  function out(a){return a.filter(function(x){return x.en&&x.zh})}
  if(W&&W.cards)return Promise.resolve(out(W.cards.map(function(c){return mkW({w:c.w,zh:c.zh,ipa:c.ipa,pos:c.pos,s:c.ex,szh:c.exzh},pl,p)})));
  var M=window.SEA||window.RACE||window.MEMO;
  if(M&&M.vocab)return Promise.resolve(out(M.vocab.map(function(v){return mkW({w:v.w,zh:v.zh,ipa:v.ipa,pos:v.pos,s:v.ex,szh:v.exzh},pl,p)})));
  if(/minervini|x-reads/.test(p)){return jget("data/"+p.replace(".html","")+".json").then(function(d){var seen={},a=[];d.posts.forEach(function(q){(q.vocab||[]).forEach(function(v){if(!seen[nkey(v.w)]){seen[nkey(v.w)]=1;a.push(mkW({w:v.w,zh:v.zh,pos:v.pos,s:v.ex,szh:v.ex_zh},pl,p))}})});return a}).catch(function(){return[]})}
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
    var tas=[];pick.forEach(function(x,i){var c=el("div","pr-card pr-hw"),ic=icon(x.en);c.innerHTML='<div class="en"><b>'+(i+1)+'. '+(ic?esc(ic)+" ":"")+esc(x.en)+'</b> <span class="pr-note">'+esc(x.pos)+'　'+esc(x.zh)+'</span></div>'+(x.s?'<div class="pr-note">課文例句：'+esc(x.s)+'</div>':"");
      var ta=el("textarea");ta.rows=2;ta.placeholder="用 "+x.en+" 造一句…";c.appendChild(ta);tas.push(ta);box.appendChild(c)});
    var r=el("div","pr-row"),cb=el("button","pr-b p","📋 複製批改訊息");cb.type="button";r.appendChild(cb);box.appendChild(r);
    cb.onclick=function(){var lines=[];pick.forEach(function(x,i){if(tas[i].value.trim())lines.push((i+1)+". "+x.en+"（"+x.zh+"）："+tas[i].value.trim())});
      if(!lines.length){toast("先寫至少一句");return}
      var msg="【造句批改】\n頁面："+(pick[0].pl||document.title)+"（"+(pick[0].p||location.pathname.split("/").pop())+"）\n日期："+k+"\n單字與我的句子：\n"+lines.join("\n")+"\n請幫我改文法、用字和自然度，說明錯在哪，並給一個更自然的說法。";
      copyText(msg).then(function(){toast("已複製，貼到 Grok Bot 聊天就可以了")})}})})}
/* ---------- 逐句：練習模式 ---------- */
var rec={cur:null};
function recType(){var T=["audio/mp4","audio/webm;codecs=opus","audio/webm"];if(!window.MediaRecorder)return null;for(var i=0;i<T.length;i++){try{if(MediaRecorder.isTypeSupported(T[i]))return T[i]}catch(e){}}return""}
function unitInfo(u){var en,zh;
  if(u.classList.contains("mv-s")){en=$(".mv-en",u);zh=$(".mv-zh",u);return en&&zh?{en:en.textContent.replace(/^\s*\d+\.\s*/,""),zh:zh.textContent}:null}
  if(u.classList.contains("sn")){var z=$(".zhs",u);if(!z)return null;var c=u.cloneNode(true);var zz=c.querySelector(".zhs");zz&&zz.remove();return{en:c.textContent.trim(),zh:z.textContent}}
  if(u.classList.contains("mm-seg")){var ens=u.querySelectorAll(".mm-en"),zhs=u.querySelectorAll(".mm-zh");return ens.length===1&&zhs.length===1?{en:ens[0].textContent.trim(),zh:zhs[0].textContent.trim()}:null}
  en=u.querySelector(":scope > .mm-en");zh=u.querySelector(":scope > .mm-zh");return en&&zh?{en:en.textContent.trim(),zh:zh.textContent.trim()}:null}
function buildBar(u,info){var p=location.pathname.split("/").pop()||"index.html",pl=(document.title||"").split("｜")[0];
  var it={k:"s",id:sId(info.en),en:info.en,zh:info.zh,p:p,pl:pl},bar=el("div","pr-bar");
  var ta=el("textarea");ta.rows=2;ta.placeholder="先自己翻成中文（也可以只在腦中想），再按「看答案」";bar.appendChild(ta);
  var r1=el("div","pr-row"),sb=el("button","pr-b p","看答案");sb.type="button";r1.appendChild(sb);bar.appendChild(r1);
  var gr=null;sb.onclick=function(){u.classList.add("pr-rev");sb.hidden=true;gr=gradeRow(it,null);bar.insertBefore(gr,r1.nextSibling)};
  /* 錄音 */
  var r2=el("div","pr-row"),rb=el("button","pr-b","🎙 錄音"),mine=el("button","pr-b","▶ 我的錄音"),orig=el("button","pr-b","▶ 原音"),alt=el("button","pr-b","🔁 交替比較"),msg=el("span","pr-note");
  [rb,mine,orig,alt].forEach(function(b){b.type="button";r2.appendChild(b)});r2.appendChild(msg);bar.appendChild(r2);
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
      mr.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});rb.textContent="🎙 重錄";rb.classList.remove("rec");if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||mt||"audio/mp4"}));mine.hidden=orig.hidden=alt.hidden=false;msg.textContent="錄好了（只存在這個瀏覽器，重新整理就清掉）"};
      mr.start();rb.textContent="⏹ 停止錄音";rb.classList.add("rec");msg.textContent="錄音中…唸完按停止"}).catch(function(){msg.textContent="需要麥克風權限：請在瀏覽器或 iPhone 設定允許麥克風"})};
  /* 阻擋事件冒泡，避免觸發句子播放／查字 */
  ["click","pointerdown","pointerup","touchstart","touchend","mousedown","mouseup","dblclick","contextmenu"].forEach(function(ev){bar.addEventListener(ev,function(e){e.stopPropagation()})});
  return bar}
function scan(){var units=document.querySelectorAll(".mv-s,.sn,.mm-seg,.mm-b");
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
function init(){if(window.PR_NOPILL)return;
  pill=el("button","pr-pill");pill.type="button";pill.setAttribute("aria-label","練習功能");pill.onclick=menu;document.body.appendChild(pill);refreshPill();
  var m=null;try{m=localStorage.getItem("invPracticeMode")}catch(e){}if(m==="1")setMode(true)}
window.PR={rate:rate,dueList:dueList,queueAll:queueAll,week:week,streak:streak,addFixed:addFixed,dkey:dkey,statsBox:statsBox,reviewList:reviewList,dailyView:dailyView,itemCard:itemCard,dueCount:function(){return dueList().length},daily:dailyPick,load:load};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
