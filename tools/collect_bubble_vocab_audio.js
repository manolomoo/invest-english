// node tools/collect_bubble_vocab_audio.js > /tmp/bubble-vocab.json && python3 tools/build_audio.py bubble-vocab
// 產生 memo-vocab-audio/*.mp3 與 memo-vocab-audio.js（單字 w 與例句 ex）。
const fs=require("fs"),path=require("path");global.window=global;
eval(fs.readFileSync(path.join(__dirname,"..","bubble-data.js"),"utf8"));
const M=window.BUBBLE,S=new Set();
(M.vocab||[]).forEach(v=>{[v.w,v.ex].forEach(s=>{if(s&&typeof s==="string")S.add(s)})});
console.log(JSON.stringify([...S]));
