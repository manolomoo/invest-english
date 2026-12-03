#!/usr/bin/env python3
# 用法：python3 tools/build_xreads_audio.py
# 讀 data/x-reads.json，為原文句子、單字、單字例句、文法教學例句產生 mp3（已存在的不重產）。
# 聲音：en-US-AndrewNeural。檔名雜湊含聲音名稱；不再被用到的舊 mp3 會刪除。
# 輸出 x-reads-audio.js（window.UNIT_C：字串→mp3 路徑，speech.js 用）。
import asyncio,hashlib,json,os,subprocess,sys,edge_tts
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");os.chdir(root)
D=json.load(open("data/x-reads.json",encoding="utf-8"));VOICE="en-US-AndrewNeural";RATE="-5%"
SAY={"€20":"20 euro","MMA":"M M A","Duolingo":"Duo lingo","Vinted":"Vin ted","Muay Thai":"Mwai Thai","...":","}
texts=[]
def add(t):
    if t and t not in texts:texts.append(t)
for p in D["posts"]:
    for s in p.get("sentences") or []:add(s.get("en"))
    for v in p.get("vocab") or []:add(v.get("w"));add(v.get("ex"))
    for g in p.get("grammar") or []:
        for ex in g.get("examples") or []:add(ex.get("en"))
os.makedirs("x-reads-audio",exist_ok=True)
def fn(t):return "x-reads-audio/en_"+hashlib.sha1((VOICE+"|"+t).encode()).hexdigest()[:16]+".mp3"
def spoken(t):
    for a,b in SAY.items():t=t.replace(a,b)
    return t
async def one(t,sem):
    out=fn(t)
    if os.path.exists(out) and os.path.getsize(out)>500:return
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
for f in os.listdir("x-reads-audio"):
    if f.endswith(".mp3") and f not in keep:os.remove("x-reads-audio/"+f)
with open("x-reads-audio.js","w") as f:
    f.write("window.UNIT_C=window.UNIT_C||{};\nObject.assign(window.UNIT_C,{\n"+",\n".join(f"  {json.dumps(t,ensure_ascii=False)}: {json.dumps(fn(t))}" for t in texts)+"\n});\n")
print("x-reads audio",len(texts))
