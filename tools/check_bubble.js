// node tools/check_bubble.js [PDF 路徑]  → 驗證 bubble-data.js 與 bubble-segs.js。
// 給 PDF 路徑時（需要 pdftotext）會逐區塊核對英文原文是否為 PDF 的連續片段（忽略空白、換行連字號與頁首頁尾雜訊，且依序出現）。
const fs=require("fs"),path=require("path"),cp=require("child_process");global.window=global;
const R=p=>path.join(__dirname,"..",p);
eval(fs.readFileSync(R("bubble-data.js"),"utf8"));eval(fs.readFileSync(R("bubble-segs.js"),"utf8"));
const M=window.BUBBLE,S=window.BUBBLE_SEGS;let bad=0;const err=m=>{bad++;console.log("✗",m)};
const B=M.blocks,N=B.length;
if(M.zh.length!==N)err("zh 長度 "+M.zh.length+" ≠ "+N);
M.zh.forEach((z,i)=>{if(!z||!String(z).trim())err("zh 空白 "+i);if(/視頻|信息|軟件|程序|質量|網絡|數據庫|默認|激活|優化/.test(z))err("疑似大陸用語 zh "+i)});
const txt=i=>B[i].kind==="names"?B[i].rows.map(r=>r.join(" ")).join(" "):B[i].text;
// 筆記：引句必為原文片段
let nn=0,pcount=0;
Object.keys(M.notes).forEach(k=>{if(!(k>=0&&k<N))err("notes 索引 "+k);M.notes[k].forEach(([q,t])=>{nn++;if(!txt(k).includes(q))err("說明引句不在區塊 "+k+"："+q);if(!t||t.length<8)err("說明太短 "+k)})});
// 三類（單字片語 lex／文法 gram／概念 notes）：片段皆為原文連續片段；gram 每區塊 ≤3；舊 174 條全數仍在（去標點空白後比對，且只出現在一類）
const LEX=M.lex||{},GR=M.gram||{};let nl=0,ng=0;
[["lex",LEX],["gram",GR]].forEach(([nm,o])=>Object.keys(o).forEach(k=>{if(!(k>=0&&k<N)||B[k].kind==="names")return err(nm+" 索引無效 "+k);if(nm==="gram"&&(o[k].length<1||o[k].length>3))err("gram 條數 "+k);
 o[k].forEach(([q,t])=>{nm==="lex"?nl++:ng++;if(!txt(k).includes(q))err(nm+" 引句不在區塊 "+k+"："+q);if(!t||t.length<8)err(nm+" 說明太短 "+k)})}));
const nz=s=>s.replace(/[\s\p{P}\p{S}]/gu,"");
const L=require("./bubble_legacy_notes.js").notes;let legacy=0,lc={lex:0,gram:0,notes:0};
Object.keys(L).forEach(k=>L[k].forEach(([q,t])=>{legacy++;const hit=[];[["lex",LEX],["gram",GR],["notes",M.notes]].forEach(([nm,o])=>(o[k]||[]).forEach(([a,b])=>{if(nz(a)===nz(q)&&nz(b)===nz(t))hit.push(nm)}));
 if(hit.length!==1)err("舊說明 "+k+"「"+q.slice(0,30)+"」出現在 "+hit.length+" 類");else lc[hit[0]]++}));
if(legacy!==174)err("legacy 條數 "+legacy);
// 重要單字索引
const VW=M.vw||{};let nvb=0;Object.keys(VW).forEach(k=>{nvb++;if(new Set(VW[k]).size!==VW[k].length)err("vw 同段重複 "+k);VW[k].forEach(i=>{if(!(i>=0&&i<M.vocab.length))err("vw 索引無效 "+k+":"+i)})});
M.vocab.forEach((v,i)=>{if(!(VW[v.b]||[]).includes(i))err("vw 缺 vocab.b 對應："+v.w)});
console.log("legacy",legacy,"→",JSON.stringify(lc),"| lex",nl,"gram",ng,"| 有重要單字的區塊",nvb,"有 lex 的區塊",Object.keys(LEX).length,"有 gram 的區塊",Object.keys(GR).length);
B.forEach((b,i)=>{if(b.kind==="p")pcount++});
// 每個英文段（含小標、清單與引文）的中譯都要有；一句話的過渡句與日期可無說明
// 單字卡
const seen=new Set();
M.vocab.forEach(v=>{["w","pos","zh","exp","ex","exzh"].forEach(f=>{if(!v[f])err(v.w+" 缺 "+f)});
 if(typeof v.b!=="number"||v.b<0||v.b>=N)err(v.w+" b 無效");else if(!txt(v.b).includes(v.ex))err("例句不在 block "+v.b+"："+v.w);
 if(!v.ex.toLowerCase().includes(v.w.toLowerCase()))err("例句不含 w："+v.w);
 if(seen.has(v.w.toLowerCase()))err("w 重複 "+v.w);seen.add(v.w.toLowerCase());
 if(/視頻|信息|軟件|程序/.test(v.exp+v.zh+v.exzh))err("疑似大陸用語 "+v.w)});
if(M.vocab.length<30||M.vocab.length>40)err("vocab 數量 "+M.vocab.length);
// 單字卡音檔對照
try{global.UNIT_C={};eval(fs.readFileSync(R("bubble-vocab-audio.js"),"utf8"));
 M.vocab.forEach(v=>{[v.w,v.ex].forEach(t=>{const f=UNIT_C[t];if(!f)err("缺單字/例句音檔對照："+t);else if(!fs.existsSync(R(f)))err("音檔不存在 "+f)})})}catch(e){err("讀不到 bubble-vocab-audio.js "+e.message)}
// 段落與音檔
const cnt=new Array(N).fill(0);
S.forEach(s=>{if(!s.blocks||!s.blocks.length)err("seg 空 "+s.id);if(!fs.existsSync(R(s.file)))err("缺音檔 "+s.file);s.blocks.forEach((b,j)=>{if(!(b>=0&&b<N))err("seg block 超出 "+b);else cnt[b]++;if(j&&b!==s.blocks[j-1]+1)err("seg "+s.id+" 不連續")})});
cnt.forEach((c,i)=>{if(c!==1)err("block "+i+" 被覆蓋 "+c+" 次")});
// 圖：檔案存在、alt、尺寸；不重複放同一張圖；缺資料不放圖
const imgs=new Set();let nf=0;
Object.keys(M.figs).forEach(k=>M.figs[k].forEach(f=>{nf++;if(f.mode!=="ref"){if(!fs.existsSync(R(f.img)))err("缺圖 "+f.img);if(imgs.has(f.img))err("同圖重複 "+f.img);imgs.add(f.img);if(!f.alt||!f.w||!f.h)err("圖缺 alt/尺寸 "+f.id)}if(!f.cap)err("圖缺圖說 "+f.id)}));
// PDF 逐字核對
const pdf=process.argv[2];
if(pdf){
 let t=cp.execFileSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8",maxBuffer:1e8});
 t=t.replace(/© 2025 Oaktree Capital Management, L\.P\.\s*All Rights Reserved/g,"").replace(/Follow us:/g,"").replace(/^\s*\d{1,2}\s*$/gm,"").replace(/‘‘/g,"“").replace(/’’/g,"”");
 const ns=s=>s.replace(/\s+/g,"");const P=ns(t);let at=0,okc=0;
 B.forEach((b,i)=>{
  if(b.kind==="names"){b.rows.forEach(r=>r.forEach(c=>{if(!P.includes(ns(c)))err("PDF 找不到名單 "+c)}));return}
  const x=ns(b.text),j=P.indexOf(x,at);
  if(j<0){const j2=P.indexOf(x);err("區塊 "+i+" 不是 PDF 連續片段"+(j2>=0?"（但順序不對）":"")+"："+b.text.slice(0,50))}else{at=j+x.length;okc++}});
 console.log("PDF 逐字核對通過區塊",okc,"/",N-B.filter(b=>b.kind==="names").length)}
// 單字配圖（bubble-vocab-img.js）：鍵必為單字、檔案存在且 ≤40KB、有出處 title；歷史照片圖說須含西元年份
eval(fs.readFileSync(R("bubble-vocab-img.js"),"utf8"));
Object.keys(window.BUBBLE_VIMG).forEach(w=>{const m=window.BUBBLE_VIMG[w];
 if(!M.vocab.some(v=>v.w===w))err("配圖對不到單字 "+w);
 const f=R(m.f);if(!fs.existsSync(f))err("圖檔不存在 "+m.f);else if(fs.statSync(f).size>40000)err("圖檔超過 40KB "+m.f);
 if(!m.t||!m.alt)err("配圖缺 title/alt "+w);
 if(m.c&&!/\d{4}/.test(m.c))err("圖說沒有年份 "+w)});
console.log("blocks",N,"p",pcount,"notes",nn,"vocab",M.vocab.length,"segs",S.length,"figs",nf);
console.log(bad?bad+" 個問題":"全部通過");process.exit(bad?1:0);
