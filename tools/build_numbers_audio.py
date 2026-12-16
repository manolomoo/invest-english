# 英文數字單元：讀 data/numbers.json，為每個 say（念法）產生 mp3（已存在的不重產）。
# 聲音：en-US-AndrewNeural。檔名雜湊含聲音名稱（與 build_minervini_audio.py 同規則）。
# 輸出 numbers-audio.js（window.UNIT_C：say 字串→mp3 路徑，speech.js 用）。TTS 輸入可逐項覆寫（SAY）。
import asyncio,hashlib,json,os,edge_tts
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");os.chdir(root)
D=json.load(open("data/numbers.json",encoding="utf-8"));VOICE="en-US-AndrewNeural";RATE="-5%"
SAY={}  # 若 TTS 把某個念法念錯，在這裡寫入要餵給 TTS 的文字
texts=[]
for s in D["sections"]:
    for it in s["items"]:
        if it["say"] not in texts: texts.append(it["say"])
for q in D["quiz_listen"]+D["quiz_say"]:
    if q["say"] not in texts: texts.append(q["say"])
os.makedirs("numbers-audio",exist_ok=True)
def fn(t):return "numbers-audio/en_"+hashlib.sha1((VOICE+"|"+t).encode()).hexdigest()[:16]+".mp3"
async def main():
    sem=asyncio.Semaphore(4)
    async def one(t):
        p=fn(t)
        if os.path.exists(p) and os.path.getsize(p)>500: return
        async with sem:
            for i in range(3):
                try:
                    await edge_tts.Communicate(SAY.get(t,t),VOICE,rate=RATE).save(p);return
                except Exception as e:
                    print("retry",t,e);await asyncio.sleep(2)
    await asyncio.gather(*[one(t) for t in texts])
asyncio.run(main())
keep={fn(t) for t in texts}
for f in os.listdir("numbers-audio"):
    if "numbers-audio/"+f not in keep: os.remove("numbers-audio/"+f)
bad=[t for t in texts if not(os.path.exists(fn(t)) and os.path.getsize(fn(t))>500)]
with open("numbers-audio.js","w",encoding="utf-8") as f:
    f.write("window.UNIT_C=window.UNIT_C||{};\nObject.assign(window.UNIT_C,"+json.dumps({t:fn(t) for t in texts},ensure_ascii=False,indent=1)+");\n")
print(len(texts),"clips; missing:",bad)
