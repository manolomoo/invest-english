// node tools/build_bubble_data.js [資料包目錄]  → 產生 bubble-data.js，並把 390 版圖複製到 bubble-img/
// 需要 tools/bubble_blocks.json（由 PDF 抽出的 95 個區塊）、tools/bubble_content_*.js。
// 市場數字一律從資料包 lesson_embed.json 讀入，不手打；圖說 caption_zh 原文照放。
const fs=require("fs"),path=require("path");
const PACK=process.argv[2]||"/workspace/marks-lessons/on-bubble-watch";
const root=path.join(__dirname,"..");
const blocks=JSON.parse(fs.readFileSync(path.join(__dirname,"bubble_blocks.json"),"utf8")).map(b=>b.kind==="names"?{kind:"names",rows:b.rows}:{kind:b.kind,text:b.text});
const {zh}=require("./bubble_content_zh.js"),{notes}=require("./bubble_content_notes.js"),vocab=require("./bubble_content_vocab.js").map(r=>({w:r[0],pos:r[1],ipa:r[2],zh:r[3],exp:r[4],ex:r[5],exzh:r[6],b:r[7]}));
const {lex}=require("./bubble_content_lex.js"),{gram}=require("./bubble_content_gram.js");
// 每個區塊的重要單字：vocab 的 b 為準，再加上文字中確實出現的其他卡（依出現順序）
const match=require("./vocab_match.js")(vocab);
const vw={};blocks.forEach((b,i)=>{if(b.kind==="names")return;const l=match(b.text);vocab.forEach((v,k)=>{if(v.b===i&&!l.includes(k))l.unshift(k)});if(l.length)vw[i]=l});
const E=JSON.parse(fs.readFileSync(path.join(PACK,"lesson_embed.json"),"utf8"));
const IC=JSON.parse(fs.readFileSync(path.join(PACK,"inline_charts.json"),"utf8")).charts;
const byId={};IC.forEach(c=>byId[c.id]=c);

// ---- 圖放在含 quote 的區塊之後；同一張圖只放一次 ----
const PLACE=[ // [chart id, block index, mode]  mode: img=放圖；ref=只放圖說（圖已在前面）；hind=事後走勢（預設收合）
 ["tmt_burst",3,"img"],
 ["mag7_concentration",7,"img"],
 ["spx_1973_74",35,"img"],
 ["clicks_eyeballs",43,"ref"],
 ["nvidia_low_30s",57,"img"],
 ["spx_1990s",68,"img"],
 ["lost_decade",69,"img"],
 ["back_to_back_20",71,"img"],
 ["spx_2000_02",71,"img"],
 ["spx_2023_2024",72,"ref"],
 ["post_memo_path",72,"hind"],
 ["optimism_late_2022",74,"img"],
 ["bitcoin_465",79,"img"],
 ["forward_pe_22",84,"img"]
];
const GAPS=[["msci_world_us_share",8],["nifty_fifty_90pct",34],["nifty_fifty_pe",35],["postwar_16x",54],["bank_10y_forecasts",85]];
const SZ=JSON.parse(fs.readFileSync(path.join(__dirname,"bubble_img_sizes.json"),"utf8"));
const figs={},gaps={},shown={};
fs.mkdirSync(path.join(root,"bubble-img"),{recursive:true});
PLACE.forEach(([id,b,mode])=>{const c=byId[id];if(!c)throw new Error("缺圖 "+id);
 if(c.status==="missing_data"||(mode!=="ref"&&!c.chart_file_390))throw new Error("不該放圖 "+id);
 const f=c.chart_file_390,name=f?path.basename(f):null;
 const o={id,mode,status:c.status,cap:c.caption_zh,src:c.sources,alt:"圖："+c.refers_to};
 if(mode==="ref"){const first=PLACE.find(p=>p[0]!==id&&p[2]==="img"&&byId[p[0]].chart_file===c.chart_file);o.same=first[0]}
 else{o.img="bubble-img/"+name;o.w=SZ[name][0];o.h=SZ[name][1];
  fs.copyFileSync(path.join(PACK,f),path.join(root,"bubble-img",name))}
 (figs[b]=figs[b]||[]).push(o)});
GAPS.forEach(([id,b])=>{const c=byId[id];if(c.status!=="missing_data")throw new Error("非缺資料 "+id);(gaps[b]=gaps[b]||[]).push({id,note:"此處原文引用的數據我們沒有獨立資料，不補數字。",cap:c.caption_zh})});
// 主圖
["charts_4panel-390.png"].forEach(n=>fs.copyFileSync(path.join(PACK,n),path.join(root,"bubble-img",n)));

// ---- 市場卡（數字來自 lesson_embed.json）----
const L=E.levels_and_returns,keys=["SPX","NDX","SOX","TAIEX"];
const pct=v=>(v>0?"+":v<0?"−":"")+Math.abs(v).toFixed(1)+"%";
const market={
 asof:E.memo.market_as_of,
 closes:keys.map(k=>({k,name:L[k].name_zh,close:L[k].memo_close,src:k==="TAIEX"?"證交所 FMTQIK＋FinMind；與 Yahoo ^TWII 幾乎一致":"Yahoo Finance "+({SPX:"^GSPC",NDX:"^NDX",SOX:"^SOX"})[k]})),
 after:keys.map(k=>{const r=L[k].returns_price,d=L[k].max_drawdown_after_memo;return{k,name:L[k].name_zh,m3:pct(r["3m"].return_pct),m6:pct(r["6m"].return_pct),y1:pct(r["1y"].return_pct),now:pct(r.latest.return_pct),dd:pct(d.max_drawdown_pct)+"（"+d.peak_date+"→"+d.trough_date.slice(5)+"）"}}),
 afterDates:{m3:L.SPX.returns_price["3m"].date_used,m6:L.SPX.returns_price["6m"].date_used,y1:L.SPX.returns_price["1y"].date_used,now:L.SPX.returns_price.latest.date_used},
 tr:(t=>({m3:pct(t["3m"].return_pct),m6:pct(t["6m"].return_pct),y1:pct(t["1y"].return_pct),now:pct(t.latest.return_pct)}))(E.spx_total_return_after_memo),
 val:E.valuation_short,
 img:"bubble-img/charts_4panel-390.png",imgW:SZ["charts_4panel-390.png"][0],imgH:SZ["charts_4panel-390.png"][1],
 sources:E.sources.filter(s=>s.url&&["yahoo_gspc","yahoo_ndx","yahoo_sox","yahoo_twii","yahoo_sp500tr","factset_0103","multpl_cape","axa_im_0109","oaktree_web","oaktree_pdf"].includes(s.id)).map(s=>({id:s.id,what:s.what,url:s.url}))
};

const summary={
 intro:[
  "這篇備忘錄寫於 2025 年 1 月 2 日，正好是 Marks 25 年前《bubble.com》的週年。他先聲明自己是信用投資人、不是股票或科技專家，所以只談通則。",
  "核心主張：泡沫更像一種心理狀態，而不是一個可以算出來的數字。徵兆是非理性繁榮、對標的的崇拜、害怕錯過（FOMO），以及「價格再高都不嫌高」的信念。",
  "他沒有斷言當時就是泡沫：列出警訊（估值偏高、高度集中、AI 熱潮），也列出反證（倍數「高但不瘋」、沒聽到「再貴也要買」），最後讓讀者自己判斷。"],
 secs:[
  ["開場：25 年前的《bubble.com》",0,"那篇備忘錄「說對了，而且很快就說對了」。這次他要再談泡沫，也先坦白自己不熟科技。"],
  ["七巨頭有多集中",4,"前七大股票占標普 500 的 32–33%，約是五年前的兩倍；美國占 MSCI 世界指數超過 70%（皆為 Marks 引述 Cembalest 的數字）。"],
  ["What Is a Bubble?",9,"泡沫是一種心理狀態；用「多頭市場三階段」看投資人情緒，比單看估值更有用。"],
  ["The New, New Thing",26,"新奇讓人擺脫歷史這條繫繩；沒有人敢說國王沒穿衣服。"],
  ["My Baptism Under Fire",32,"1969 年進花旗，親眼看 Nifty Fifty 本益比從 60–90 倍掉到 6–9 倍，學到「重要的是你付多少錢」。"],
  ["Things Can Only Get Better",40,"創新常被高估，顛覆者也會被顛覆；泡沫裡的人會有「樂透彩券心態」。"],
  ["What’s the Appropriate Price to Pay for a Bright Future?",52,"從本益比與折現講起：輝達的倍數在 30 出頭，意味著投資人在賭它的「持續性」，而歷史上持續很難。"],
  ["Whole Markets",66,"泡沫可能擴及整個市場。1990 年代標普年均報酬超過 20% 之後是連跌三年；現在的警訊與反證並列，結論是自己判斷。"]
 ]};

const M={title:"留意泡沫",en:"On Bubble Watch",date:"2025-01-02",author:"Howard Marks",summary,market,blocks,zh,notes,lex,gram,vw,vocab,figs,gaps};
fs.writeFileSync(path.join(root,"bubble-data.js"),"window.BUBBLE="+JSON.stringify(M)+";\n");
console.log("ok blocks",blocks.length,"vocab",vocab.length,"figs",Object.values(figs).flat().length,"gaps",Object.values(gaps).flat().length);
