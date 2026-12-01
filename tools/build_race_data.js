// node tools/build_race_data.js  → 產生 race-to-the-bottom-data.js
const fs=require("fs"),path=require("path");
const PACK="/workspace/marks-lessons-2026-12/race-to-the-bottom";
const CONT="/workspace/marks-lessons-2026-12/content";
const root=path.join(__dirname,"..");
const blocks=JSON.parse(fs.readFileSync(path.join(PACK,"blocks.json"),"utf8"));
const {zh,table_zh}=require(path.join(CONT,"race_content_zh.js"));
const {notes}=require(path.join(CONT,"race_content_notes.js"));
const vocab=require(path.join(CONT,"race_content_vocab.js")).map(r=>({w:r[0],pos:r[1],ipa:r[2],zh:r[3],exp:r[4],ex:r[5],exzh:r[6],b:r[7]}));
const {lex}=require(path.join(CONT,"race_content_lex.js"));
const {gram}=require(path.join(CONT,"race_content_gram.js"));
const {summary}=require(path.join(CONT,"race_summary.js"));
const match=require("./vocab_match.js")(vocab);
const vw={};blocks.forEach((b,i)=>{const t=b.kind==="names"?b.rows.map(r=>r.join(" ")).join(" "):(b.text||"");const l=match(t);vocab.forEach((v,k)=>{if(v.b===i&&!l.includes(k))l.unshift(k)});if(l.length)vw[i]=l});
const E=JSON.parse(fs.readFileSync(path.join(PACK,"lesson_embed.json"),"utf8"));
const L=E.levels_and_returns,keys=["SPX","NDX","SOX","TAIEX"];
const pct=v=>{const x=Number(v);const sign=x>0?"+":x<0?"−":"";const [i,d]=Math.abs(x).toFixed(1).split(".");return sign+i.replace(/\B(?=(\d{3})+(?!\d))/g,",")+"."+d+"%"};
const srcName={SPX:"Yahoo Finance ^GSPC",NDX:"Yahoo Finance ^NDX",SOX:"Yahoo Finance ^SOX",TAIEX:"證交所 FMTQIK＋FinMind；與 Yahoo ^TWII 幾乎一致（本站與《On Bubble Watch》同一份日線）"};
const market={
 asof:E.market_as_of,
 asof_short:"2007-02-14",
 date_note:"Marks 這篇文末日期是 <b>2007 年 2 月 14 日</b>（情人節），與 Oaktree 官網條目同一天。以下點位與報酬一律用 2007-02-14 收盤起算，是價格指數收盤，<b>未含股息</b>。美股與台股當天都有開市。",
 after_note:"截至 <b>2026-11-27</b>、<b>價格報酬、未含股息</b>。起算日 2007-02-14；3 個月＝"+L.SPX.returns_price["3m"].date_used+"、6 個月＝"+L.SPX.returns_price["6m"].date_used+"、1 年＝"+L.SPX.returns_price["1y"].date_used+"、至今＝"+L.SPX.returns_price.latest.date_used+"。至今橫跨約 19 年，數字會很大，請把它只看成「從那天收到現在的價格變化」，不是這篇備忘錄的績效證明。",
 chart_note:"下圖只畫 <b>2006-01 至 2009-12-31</b>，方便對照金融海嘯前後；圖上的「圖末」報酬是畫到 2009 年底，<b>不是</b>上表的「至今」。倒三角是這段圖裡、備忘錄之後的最大回撤低點。",
 closes:keys.map(k=>({k,name:L[k].name_zh,close:L[k].memo_close,src:srcName[k]})),
 after:keys.map(k=>{const r=L[k].returns_price,d=L[k].max_drawdown_after_memo;return{k,name:L[k].name_zh,m3:pct(r["3m"].return_pct),m6:pct(r["6m"].return_pct),y1:pct(r["1y"].return_pct),now:pct(r.latest.return_pct),dd:pct(d.max_drawdown_pct)+"（"+d.peak_date+"→"+d.trough_date+"）"}}),
 afterDates:{m3:L.SPX.returns_price["3m"].date_used,m6:L.SPX.returns_price["6m"].date_used,y1:L.SPX.returns_price["1y"].date_used,now:L.SPX.returns_price.latest.date_used},
 img:"race-to-the-bottom-img/charts_4panel-390.png",imgW:390,imgH:915,
 alt:"2006–2009 年標普 500、那斯達克 100、費城半導體、台灣加權四個指數的收盤線圖，紅虛線標示備忘錄當日 2007-02-14",
 img_src:"四格收盤線圖（畫到 2009-12-31），紅虛線＝備忘錄當日。資料來源：Yahoo Finance（^GSPC、^NDX、^SOX）；台灣加權為證交所 FMTQIK＋FinMind。點圖可放大。",
 opinion:[
  "這篇寫在金融海嘯爆發前約一年。後續這些指數確實出現大幅回撤，但那是已經發生的歷史路徑，不能用來保證下一次、也不能當成買賣理由。",
  "投資有虧損風險，過去報酬不代表未來結果。這份整理只供對照原文、看當時市場，不是投資建議。"
 ],
 sources:E.sources.filter(s=>s.url||s.what).map(s=>({id:s.id,what:s.what,url:s.url||""}))
};
const M={
 title:"競相探底",en:"The Race to the Bottom",date:"2007-02-14",date_zh:"2007 年 2 月 14 日",author:"Howard Marks",
 url:"https://www.oaktreecapital.com/insights/memo/the-race-to-the-bottom",
 audio_note:"這一篇沒有 Oaktree 官方逐段朗讀（The Memo by Howard Marks 播客沒有這一集）。",
 no_audio_note:"這一篇沒有 Oaktree 官方逐段朗讀。下面仍可中英對照讀原文；單字的發音會用瀏覽器語音或預錄單字音檔，那不是 Marks 或官方播客的聲音。",
 summary,market,blocks,zh,table_zh:table_zh||{},notes,lex,gram,vw,vocab,figs:{},gaps:{}
};
fs.writeFileSync(path.join(root,"race-to-the-bottom-data.js"),"window.RACE="+JSON.stringify(M)+";\n");
console.log("ok blocks",blocks.length,"zh",zh.length,"vocab",vocab.length);
if(zh.length!==blocks.length) {console.error("zh length mismatch"); process.exit(1)}
