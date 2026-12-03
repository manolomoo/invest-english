/* 產生 data/marks-pool.json：每日功課／今日複習用的 Howard Marks 句子與單字池。
   執行：node tools/build_daily_pool.js（課文或 memo 資料更新後重跑） */
const vm=require("vm"),fs=require("fs");global.window={};
const run=f=>vm.runInThisContext(fs.readFileSync(f,"utf8"));
const out={sentences:[],words:[]};const seenW=new Set();
const wc=s=>s.trim().split(/\s+/).length;
for(let n=1;n<=10;n++){const f="lesson"+String(n).padStart(2,"0");delete window.WEEK;run(f+"-data.js");const W=window.WEEK,p=f+".html",pl="第 "+n+" 課";
 (W.texts||[]).forEach(t=>t.paras.forEach((para,pi)=>para.forEach((s,si)=>{const z=t.zh&&t.zh[pi]&&t.zh[pi][si];if(z&&wc(s)>=5&&wc(s)<=40)out.sentences.push({en:s,zh:z,p,pl})})));
 (W.cards||[]).forEach(c=>{if(c.zh&&!seenW.has(c.w.toLowerCase())){seenW.add(c.w.toLowerCase());out.words.push({w:c.w,zh:c.zh,ipa:c.ipa||"",pos:c.pos||"",s:c.ex||"",szh:c.exzh||"",p,pl})}})}
[["SEA","sea-change","Sea Change"],["RACE","race-to-the-bottom","Race to the Bottom"],["MEMO","memo-ai","AI memo"]].forEach(([k,f,l])=>{run(f+"-data.js");(window[k].vocab||[]).forEach(v=>{if(v.zh&&!seenW.has(v.w.toLowerCase())){seenW.add(v.w.toLowerCase());out.words.push({w:v.w,zh:v.zh,ipa:v.ipa||"",pos:v.pos||"",s:v.ex||"",szh:v.exzh||"",p:f+".html",pl:"Marks｜"+l})}})});
fs.writeFileSync("data/marks-pool.json",JSON.stringify(out));console.log(out.sentences.length,out.words.length);
