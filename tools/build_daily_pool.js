/* 產生 data/marks-pool.json：每日功課／今日複習用的 Howard Marks 句子與單字池。
   執行：node tools/build_daily_pool.js（課文或 memo 資料更新後重跑） */
const vm=require("vm"),fs=require("fs");global.window={};
const run=f=>vm.runInThisContext(fs.readFileSync(f,"utf8"));
const out={sentences:[],words:[]};const seenW=new Set();
const wc=s=>s.trim().split(/\s+/).length;
for(let n=1;n<=10;n++){const f="lesson"+String(n).padStart(2,"0");delete window.WEEK;run(f+"-data.js");const W=window.WEEK,p=f+".html",pl="第 "+n+" 課";
 const flat=[];
 (W.texts||[]).forEach(t=>t.paras.forEach((para,pi)=>para.forEach((sx,si)=>{const z=t.zh&&t.zh[pi]&&t.zh[pi][si];flat.push({en:sx,zh:z||""})})));
 const around=i=>{const o={},a=flat[i-1],b=flat[i+1];if(a&&a.zh){o.pe=a.en;o.pz=a.zh}if(b&&b.zh){o.ne=b.en;o.nz=b.zh}return o};
 flat.forEach((x,i)=>{if(x.zh&&wc(x.en)>=5&&wc(x.en)<=40)out.sentences.push(Object.assign({en:x.en,zh:x.zh,p,pl},around(i)))});
 const ctxOf=ex=>{if(!ex)return null;const k=ex.replace(/[’‘]/g,"'").toLowerCase();const i=flat.findIndex(x=>x.zh&&x.en.replace(/[’‘]/g,"'").toLowerCase().includes(k));return i<0?null:Object.assign({en:flat[i].en,zh:flat[i].zh},around(i))};
 (W.cards||[]).forEach(c=>{if(c.zh&&!seenW.has(c.w.toLowerCase())){seenW.add(c.w.toLowerCase());out.words.push({w:c.w,zh:c.zh,ipa:c.ipa||"",pos:c.pos||"",s:c.ex||"",szh:c.exzh||"",p,pl,ctx:ctxOf(c.ex)})}})}
[["SEA","sea-change","Sea Change"],["RACE","race-to-the-bottom","Race to the Bottom"],["MEMO","memo-ai","AI memo"]].forEach(([k,f,l])=>{run(f+"-data.js");(window[k].vocab||[]).forEach(v=>{if(v.zh&&!seenW.has(v.w.toLowerCase())){seenW.add(v.w.toLowerCase());out.words.push({w:v.w,zh:v.zh,ipa:v.ipa||"",pos:v.pos||"",s:v.ex||"",szh:v.exzh||"",p:f+".html",pl:"Marks｜"+l})}})});
fs.writeFileSync("data/marks-pool.json",JSON.stringify(out));console.log(out.sentences.length,out.words.length);
