// node tools/build_bubble_segs.js → 由 tools/bubble_cuts.json 產生 bubble-segs.js（每段的音檔、區塊與秒數）。
const fs=require("fs"),path=require("path");
const cuts=JSON.parse(fs.readFileSync(path.join(__dirname,"bubble_cuts.json"),"utf8"));
const segs=cuts.map(c=>({id:c.g,file:"bubble-audio/seg"+String(c.g).padStart(2,"0")+".mp3",blocks:c.blocks,dur:c.dur}));
fs.writeFileSync(path.join(__dirname,"..","bubble-segs.js"),"window.BUBBLE_SEGS="+JSON.stringify(segs)+";\n");
console.log("segs",segs.length);
