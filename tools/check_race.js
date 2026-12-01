// node tools/check_race.js  → 驗證 race-to-the-bottom-data.js（本課無官方朗讀分段）
const fs=require("fs"),path=require("path");global.window=global;
const R=p=>path.join(__dirname,"..",p);
eval(fs.readFileSync(R("race-to-the-bottom-data.js"),"utf8"));
eval(fs.readFileSync(R("race-to-the-bottom-segs.js"),"utf8"));
const M=window.RACE,S=window.RACE_SEGS||[];let bad=0;const err=m=>{bad++;console.log("✗",m)};
const B=M.blocks,N=B.length;
if(M.zh.length!==N)err("zh 長度 "+M.zh.length+" ≠ "+N);
M.zh.forEach((z,i)=>{if(!z||!String(z).trim())err("zh 空白 "+i);if(/視頻|信息|軟件|程序|質量|網絡|數據庫|默認|激活|優化/.test(z))err("疑似大陸用語 zh "+i)});
const txt=i=>{
  const b=B[i];
  if(b.kind==="names")return b.rows.map(r=>r.join(" ")).join(" ");
  if(b.kind==="table")return [b.text,b.caption,(b.cols||[]).join(" "),(b.rows||[]).map(r=>[r.label,r.mid,r.right].join(" ")).join(" ")].join(" ");
  return b.text||"";
};
let nn=0,pcount=0;
Object.keys(M.notes||{}).forEach(k=>{if(!(k>=0&&k<N))err("notes 索引 "+k);M.notes[k].forEach(([q,t])=>{nn++;if(!txt(k).includes(q))err("說明引句不在區塊 "+k+"："+q);if(!t||t.length<8)err("說明太短 "+k)})});
const LEX=M.lex||{},GR=M.gram||{};let nl=0,ng=0;
[["lex",LEX],["gram",GR]].forEach(([nm,o])=>Object.keys(o).forEach(k=>{if(!(k>=0&&k<N)||B[k].kind==="names")return err(nm+" 索引無效 "+k);if(nm==="gram"&&(o[k].length<1||o[k].length>3))err("gram 條數 "+k);
 o[k].forEach(([q,t])=>{nm==="lex"?nl++:ng++;if(!txt(k).includes(q))err(nm+" 引句不在區塊 "+k+"："+q);if(!t||t.length<8)err(nm+" 說明太短 "+k)})}));
const VW=M.vw||{};let nvb=0;Object.keys(VW).forEach(k=>{nvb++;if(new Set(VW[k]).size!==VW[k].length)err("vw 同段重複 "+k);VW[k].forEach(i=>{if(!(i>=0&&i<M.vocab.length))err("vw 索引無效 "+k+":"+i)})});
M.vocab.forEach((v,i)=>{if(!(VW[v.b]||[]).includes(i))err("vw 缺 vocab.b 對應："+v.w)});
B.forEach((b,i)=>{if(b.kind==="p")pcount++});
const seen=new Set();
M.vocab.forEach(v=>{["w","pos","zh","exp","ex","exzh"].forEach(f=>{if(!v[f])err(v.w+" 缺 "+f)});
 if(typeof v.b!=="number"||v.b<0||v.b>=N)err(v.w+" b 無效");else if(!txt(v.b).includes(v.ex))err("例句不在 block "+v.b+"："+v.w);
 if(!v.ex.toLowerCase().includes(v.w.toLowerCase()))err("例句不含 w："+v.w);
 if(seen.has(v.w.toLowerCase()))err("w 重複 "+v.w);seen.add(v.w.toLowerCase());
 if(/視頻|信息|軟件|程序/.test(v.exp+v.zh+v.exzh))err("疑似大陸用語 "+v.w)});
if(M.vocab.length<30||M.vocab.length>40)err("vocab 數量 "+M.vocab.length);
if(!M.no_audio_note)err("缺 no_audio_note");
if(S.length)err("Race 不應有官方朗讀分段，實際有 "+S.length);
try{global.UNIT_C={};eval(fs.readFileSync(R("race-to-the-bottom-vocab-audio.js"),"utf8"));
 M.vocab.forEach(v=>{[v.w,v.ex].forEach(t=>{const f=UNIT_C[t];if(!f)err("缺單字/例句音檔對照："+t);else if(!fs.existsSync(R(f)))err("音檔不存在 "+f)})})}catch(e){err("讀不到 race-to-the-bottom-vocab-audio.js "+e.message)}
if(!M.market||!fs.existsSync(R(M.market.img)))err("缺市場圖 "+((M.market||{}).img));
["closes","after","date_note","sources","chart_note"].forEach(k=>{if(!M.market[k])err("market 缺 "+k)});
if(!/19/.test(M.market.after_note||""))err("至今說明應標出約 19 年");
console.log("blocks",N,"p",pcount,"notes",nn,"lex",nl,"gram",ng,"vocab",M.vocab.length,"segs",S.length);
console.log(bad?bad+" 個問題":"全部通過");process.exit(bad?1:0);
