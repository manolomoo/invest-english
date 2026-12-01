// node tools/build_sea_data.js  → 產生 sea-change-data.js
// 市場數字一律從 /workspace/marks-lessons-2026-12/sea-change/lesson_embed.json 讀入，不手打。
const fs=require("fs"),path=require("path");
const PACK="/workspace/marks-lessons-2026-12/sea-change";
const CONT="/workspace/marks-lessons-2026-12/content";
const root=path.join(__dirname,"..");
const blocks=JSON.parse(fs.readFileSync(path.join(PACK,"blocks.json"),"utf8"));
const {zh,table_zh}=require(path.join(CONT,"sea_content_zh.js"));
const {notes}=require(path.join(CONT,"sea_content_notes.js"));
const vocab=require(path.join(CONT,"sea_content_vocab.js")).map(r=>({w:r[0],pos:r[1],ipa:r[2],zh:r[3],exp:r[4],ex:r[5],exzh:r[6],b:r[7]}));
const {lex}=require(path.join(CONT,"sea_content_lex.js"));
const {gram}=require(path.join(CONT,"sea_content_gram.js"));
const {summary}=require(path.join(CONT,"sea_summary.js"));
const match=require("./vocab_match.js")(vocab);
const vw={};blocks.forEach((b,i)=>{const t=b.kind==="names"?b.rows.map(r=>r.join(" ")).join(" "):(b.text||"");const l=match(t);vocab.forEach((v,k)=>{if(v.b===i&&!l.includes(k))l.unshift(k)});if(l.length)vw[i]=l});
const E=JSON.parse(fs.readFileSync(path.join(PACK,"lesson_embed.json"),"utf8"));
const L=E.levels_and_returns,keys=["SPX","NDX","SOX","TAIEX"];
const pct=v=>{const x=Number(v);const sign=x>0?"+":x<0?"−":"";const [i,d]=Math.abs(x).toFixed(1).split(".");return sign+i.replace(/\B(?=(\d{3})+(?!\d))/g,",")+"."+d+"%"};
const srcName={SPX:"Yahoo Finance ^GSPC",NDX:"Yahoo Finance ^NDX",SOX:"Yahoo Finance ^SOX",TAIEX:"證交所 FMTQIK＋FinMind；與 Yahoo ^TWII 幾乎一致（本站與《On Bubble Watch》同一份日線）"};
const market={
 asof:E.market_as_of,
 asof_short:"2022-12-13",
 date_note:"Marks 這篇文末日期是 <b>2022 年 12 月 13 日</b>，與 Oaktree 官網條目、官方播客上架日同一天。以下點位與報酬一律用 2022-12-13 收盤起算，是價格指數收盤，<b>未含股息</b>。美股與台股當天都有開市。",
 after_note:"截至 <b>2026-11-27</b>、<b>價格報酬、未含股息</b>。起算日 2022-12-13；3 個月＝"+L.SPX.returns_price["3m"].date_used+"、6 個月＝"+L.SPX.returns_price["6m"].date_used+"、1 年＝"+L.SPX.returns_price["1y"].date_used+"、至今＝"+L.SPX.returns_price.latest.date_used+"。",
 closes:keys.map(k=>({k,name:L[k].name_zh,close:L[k].memo_close,src:srcName[k]})),
 after:keys.map(k=>{const r=L[k].returns_price,d=L[k].max_drawdown_after_memo;return{k,name:L[k].name_zh,m3:pct(r["3m"].return_pct),m6:pct(r["6m"].return_pct),y1:pct(r["1y"].return_pct),now:pct(r.latest.return_pct),dd:pct(d.max_drawdown_pct)+"（"+d.peak_date+"→"+d.trough_date+"）"}}),
 afterDates:{m3:L.SPX.returns_price["3m"].date_used,m6:L.SPX.returns_price["6m"].date_used,y1:L.SPX.returns_price["1y"].date_used,now:L.SPX.returns_price.latest.date_used},
 img:"sea-change-img/charts_4panel-390.png",imgW:390,imgH:915,
 alt:"2021 年起標普 500、那斯達克 100、費城半導體、台灣加權四個指數的收盤線圖，紅虛線標示備忘錄當日 2022-12-13",
 img_src:"四格收盤線圖，紅虛線＝備忘錄當日。資料來源：Yahoo Finance（^GSPC、^NDX、^SOX）；台灣加權為證交所 FMTQIK＋FinMind。點圖可放大。",
 opinion:[
  "圖上可以看到備忘錄之後這些指數走了一段很長的漲勢，中間也有明顯回撤（尤其是半導體與台股）。這只是已經發生的一條價格路徑，不能拿來判斷 Marks 當時「看對或看錯」，也不能當成買賣理由。",
  "投資有虧損風險，過去報酬不代表未來結果。這份整理只供對照原文、看當時市場，不是投資建議。"
 ],
 sources:E.sources.filter(s=>s.url||s.what).map(s=>({id:s.id,what:s.what,url:s.url||""}))
};
const M={
 title:"滄海桑田",en:"Sea Change",date:"2022-12-13",date_zh:"2022 年 12 月 13 日",author:"Howard Marks",
 url:"https://www.oaktreecapital.com/insights/memo/sea-change",
 audio_note:'朗讀：Oaktree 官方播客 <a href="https://www.oaktreecapital.com/insights/memo-podcast/sea-change" target="_blank" rel="noopener noreferrer">The Memo by Howard Marks：Sea Change</a>（2022-12-13，36 分 40 秒，由 <b>LJ Ganser</b> 朗讀，不是 Marks 本人）',
 summary,market,blocks,zh,table_zh:table_zh||{},notes,lex,gram,vw,vocab,figs:{},gaps:{}
};
fs.writeFileSync(path.join(root,"sea-change-data.js"),"window.SEA="+JSON.stringify(M)+";\n");
console.log("ok blocks",blocks.length,"zh",zh.length,"vocab",vocab.length);
if(zh.length!==blocks.length) {console.error("zh length mismatch"); process.exit(1)}
