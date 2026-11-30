// 與 memo-ai.html／bubble-watch.html 的 hl() 相同的比對規則：回傳某段英文裡出現的單字卡索引（依出現順序、去重）。
module.exports=function(V){
 const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const alts=V.map((v,i)=>({w:v.w.toLowerCase(),i})).sort((a,b)=>b.w.length-a.w.length);
 const find=t=>{t=t.toLowerCase();for(const a of alts)if(t.indexOf(a.w)===0)return a.i;return -1};
 return function(text){
  const out=[];
  String(text).split("**").forEach(p=>{if(!p)return;
   const RX=new RegExp("(^|[^A-Za-z])("+alts.map(a=>reEsc(a.w)).join("|")+")(?:s|es|d|ed|ing)?(?![A-Za-z])","gi");let m;
   while((m=RX.exec(p))){const i=find(p.slice(m.index+m[1].length,RX.lastIndex));if(i>=0&&!out.includes(i))out.push(i)}});
  return out}};
