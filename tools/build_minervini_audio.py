# 用法：
#   python3 tools/build_minervini_audio.py                 # 預設 minervini（例行任務相容）
#   python3 tools/build_minervini_audio.py --source ackman
#   python3 tools/build_minervini_audio.py --source minervini
# 讀 data/{source}.json，為每則貼文的原文句子、單字、單字例句、文法教學例句產生 mp3（已存在的不重產），
# 聲音：en-US-AndrewNeural（男聲、對話式；Multilingual 版對含粗話的句子會間歇失敗，所以不用）。
# 檔名雜湊含聲音名稱，換聲音會自動重產；不再被任何貼文用到的舊 mp3 會被刪除。
# 並輸出 {source}-audio.js（window.UNIT_C：字串→mp3 路徑，speech.js 用）。
import argparse,asyncio,hashlib,json,os,subprocess,sys,edge_tts
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");os.chdir(root)
ap=argparse.ArgumentParser();ap.add_argument("--source",default="minervini");args=ap.parse_args()
src=args.source
data_path=f"data/{src}.json"
audio_dir=f"{src}-audio"
js_path=f"{src}-audio.js"
if not os.path.exists(data_path):
    sys.exit(f"missing {data_path}")
D=json.load(open(data_path,encoding="utf-8"));VOICE="en-US-AndrewNeural";RATE="-5%"
SAY={"P/Es":"P E's","P/E":"P E","tecnicals":"technicals","MinerviniMarkets360":"Minervini Markets 360","(MPA)":"(M P A)"," 🤑":"","...":","}   # 念法替換（只影響發音，不影響 key）
texts=[]
def add(t):
    if t and t not in texts:texts.append(t)
for p in D["posts"]:
    for s in p["sentences"]:add(s["en"])
    if p.get("earlier"):add(p["earlier"]["en"])
    for v in p["vocab"]:add(v["w"]);add(v["ex"])
    for g in p.get("grammar") or []:
        for ex in g.get("examples") or []:add(ex.get("en"))
os.makedirs(audio_dir,exist_ok=True)
def fn(t):return audio_dir+"/en_"+hashlib.sha1((VOICE+"|"+t).encode()).hexdigest()[:16]+".mp3"
def spoken(t):
    for a,b in SAY.items():t=t.replace(a,b)
    return t
async def one(t,sem):
    out=fn(t)
    if os.path.exists(out):return
    async with sem:
        for n in range(4):
            try:
                await edge_tts.Communicate(spoken(t),VOICE,rate=RATE).save(out+".raw");break
            except Exception:
                if n==3:raise
                await asyncio.sleep(2)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",out+".raw","-ac","1","-ar","24000","-b:a","96k","-f","mp3",out],check=True);os.remove(out+".raw")
async def main():
    sem=asyncio.Semaphore(4);await asyncio.gather(*[one(t,sem) for t in texts])
asyncio.run(main())
keep={os.path.basename(fn(t)) for t in texts}
for f in os.listdir(audio_dir):
    if f.endswith(".mp3") and f not in keep:os.remove(audio_dir+"/"+f)
with open(js_path,"w") as f:
    f.write("window.UNIT_C=window.UNIT_C||{};\nObject.assign(window.UNIT_C,{\n"+",\n".join(f"  {json.dumps(t,ensure_ascii=False)}: {json.dumps(fn(t))}" for t in texts)+"\n});\n")
print(src,"audio",len(texts))

# After adding new vocab, also run: python3 tools/assign_icons.py
# (matches new words to dict/icons.json and rebuilds dict/icons.js)
