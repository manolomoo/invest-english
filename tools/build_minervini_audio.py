# 用法：
#   python3 tools/build_minervini_audio.py                 # 預設 minervini（例行任務相容）
#   python3 tools/build_minervini_audio.py --source ackman
#   python3 tools/build_minervini_audio.py --source annawong
# 讀 data/{source}.json，為每則貼文的整段課文、各小段（paras）、單字、單字例句、文法教學例句、
# 以及 units（每日功課抽句用）產生 mp3（已存在的不重產）。
# 聲音：en-US-AndrewNeural。檔名雜湊含聲音名稱，換聲音會自動重產；
# 不再被任何貼文用到的舊 mp3 會被刪除。
# 並輸出 {source}-audio.js（window.UNIT_C：字串→mp3 路徑，speech.js 用）。
import argparse,asyncio,hashlib,json,os,re,subprocess,sys,tempfile,edge_tts
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");os.chdir(root)
ap=argparse.ArgumentParser();ap.add_argument("--source",default="minervini");args=ap.parse_args()
src=args.source
data_path=f"data/{src}.json"
audio_dir=f"{src}-audio"
js_path=f"{src}-audio.js"
if not os.path.exists(data_path):
    sys.exit(f"missing {data_path}")
D=json.load(open(data_path,encoding="utf-8"));VOICE="en-US-AndrewNeural";RATE="-5%"
SAY={"P/Es":"P E's","P/E":"P E","tecnicals":"technicals","MinerviniMarkets360":"Minervini Markets 360","(MPA)":"(M P A)"," 🤑":"","...":",","FORESEEABLE FUTURE":"foreseeable future","FORESEEABLE":"foreseeable","Oct strength":"October strength"," 😇🙏":"","11/13 (1)":"November 13th, one,","11/24 (2)":"November 24th, two,","11/25 (1)":"November 25th, one,","12/1 (2)":"December 1st, two,","12/2 (1)":"December 2nd, one,","12/4 (1)":"December 4th, one","on 11/19":"on November 19th","@WeAreLegora Legora":"Legora","@MaxJunestrand":"Max Junestrand","@GavinSBaker":"Gavin Baker","high-ROI":"high R O I","and/or":"and or","on/off":"on-off","Warsh-bot":"Warsh bot","(ie acknowledge":"(that is, acknowledge","If - and only if -":"If, and only if,","criteria' I'm":"criteria, I'm","CPI report":"C P I report","ie  NLP fedspeak":"that is, N L P Fed-speak","taskforces":"task forces","- mentioned “Jackson hole":"He mentioned “Jackson Hole","-the reference":"The reference","- his downplaying equites":"His downplaying of equities","JH speech":"J H speech","•On March 21, 2007":"On March 21st, 2007","•On Oct. 5, 2007":"On October 5th, 2007","•On June 25, 2008":"On June 25th, 2008","March 21, 2007":"March 21st, 2007","Oct. 5, 2007":"October 5th, 2007","June 25, 2008":"June 25th, 2008","@SpaceX":"SpaceX","de globalization":"deglobalization","8.259%":"8.259 percent","$TGTX":"T G T X","$NATL":"N A T L","$ABNB":"Airbnb","in 2027":"in twenty twenty-seven","roughly 25%":"roughly 25 percent","50% discount":"50 percent discount","100% responsibility":"100 percent responsibility","NI ORANGEBOOK <go>":"N I Orange Book, go,","part of 2027":"part of twenty twenty-seven","Most unpredictable part":"The most unpredictable part","on Dec. 2 and":"on December 2nd and","by $26 billion":"by 26 billion dollars","The underlying BIS interim":"The underlying B I S interim","published November 19, 2026":"published November 19th, 2026","regulatory risk in 2027":"regulatory risk in twenty twenty-seven","Like GS, we":"Like G S, we","negative gdp growth":"negative G D P growth","@TheTerminal":"on the Bloomberg Terminal","GPU":"G P U","A100":"A. 100","H200":"H. 200","B200":"B. 200","B300":"B. 300","@silicondata":"Silicon Data","@liquidtrading":"Liquid Trading","fintwit":"Fin-Twit","@KobeissiLetter":"Kobeissi Letter"," esp ":" especially ","companyies":"companies","FHFA":"F H F A","SPS":"S P S","MBS":"M B S","NYSE":"N Y S E","@X":"X","in thee past":"in the past","on thr S&P":"on the S and P","24 hrs":"24 hours","@AndrewCurran_":"Andrew Curran","@biancoresearch":"Bianco Research","S&P 500":"S and P 500","(FTD)":", F. T. D.","FTDs":"F. T. Ds","FTD":"F. T. D.","TPR":"T P R","RPR":"R P R","ESR":"E S R","VCP":"V C P","$63.61B":"63.61 billion dollars","$68B":"68 billion dollars","1994–95":"1994 to 95","Keep in mind,":"Keep in mind:"}
texts=[]
def add(t):
    if t and t not in texts:texts.append(t)
posts=D["posts"]
post_texts=set()
def playable_para(pa):
    if not pa or pa.get("kind") in ("rule","url"):
        return False
    t=(pa.get("en") or "").strip()
    return bool(t) and not t.startswith("http://") and not t.startswith("https://") and not set(t)<={"-"}
for p in posts:
    if p.get("text"):
        add(p["text"]);post_texts.add(p["text"])
    for pa in p.get("paras") or []:
        if playable_para(pa):
            add(pa.get("en"))
    for u in p.get("units") or p.get("sentences") or []:
        add(u.get("en"))
    if p.get("earlier"):add(p["earlier"].get("en"))
    for v in p.get("vocab") or []:
        add(v.get("w"));add(v.get("ex"));add(v.get("form"))
    for g in p.get("grammar") or []:
        for ex in g.get("examples") or []:add(ex.get("en"))
        for dr in g.get("drills") or []:
            for ex in dr.get("examples") or []:add(ex.get("en"))
os.makedirs(audio_dir,exist_ok=True)
def fn(t):return audio_dir+"/en_"+hashlib.sha1((VOICE+"|"+t).encode()).hexdigest()[:16]+".mp3"
def spoken(t):
    t=re.sub(r"https?://\S+","",t or "")
    t=re.sub(r"-{8,}","",t)
    for a,b in SAY.items():t=t.replace(a,b)
    t=re.sub(r"\s+"," ",t).strip()
    return t
def fold_ws(t):
    return re.sub(r"\s+"," ",(t or "").replace("\u2019","'").replace("\u2018","'").replace("\u201c",'"').replace("\u201d",'"')).strip()
def cover_with(text, parts):
    """找到一段連續 parts，空白摺疊後剛好等於 text。"""
    ft=fold_ws(text)
    if not ft: return None
    for i in range(len(parts)):
        acc=""; used=[]
        for j in range(i,len(parts)):
            acc=(acc+" "+parts[j]).strip() if acc else parts[j]
            used.append(parts[j])
            if fold_ws(acc)==ft:
                return used
            if len(fold_ws(acc))>len(ft)+10:
                break
    return None
def concat_clips(parts,out):
    paths=[os.path.abspath(fn(u)) for u in parts]
    if not parts or not all(os.path.exists(x) and os.path.getsize(x)>500 for x in paths):
        return False
    sil=os.path.abspath(os.path.join(audio_dir,"_sil350.mp3"))
    if not os.path.exists(sil):
        subprocess.run(["ffmpeg","-y","-loglevel","error","-f","lavfi","-i","anullsrc=r=24000:cl=mono","-t","0.35","-ac","1","-ar","24000","-b:a","96k",sil],check=True)
    with tempfile.TemporaryDirectory() as td:
        lst=os.path.join(td,"list.txt")
        with open(lst,"w") as f:
            for i,x in enumerate(paths):
                if i: f.write("file '"+sil.replace("'","'\\''")+"'\n")
                f.write("file '"+x.replace("'","'\\''")+"'\n")
        tmp=os.path.abspath(out)+".concat.mp3"
        r=subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",lst,"-c","copy",tmp])
        if r.returncode!=0 or not os.path.exists(tmp) or os.path.getsize(tmp)<500:
            if os.path.exists(tmp):os.remove(tmp)
            return False
        os.replace(tmp,os.path.abspath(out))
    return True
def concat_units(p,out):
    units=[u.get("en") for u in (p.get("units") or []) if u.get("en")]
    return concat_clips(units,out)

async def tts_one(t,out,sem):
    async with sem:
        for n in range(6):
            try:
                sp=spoken(t)
                if n>=2 and sp and sp[-1] not in ".!?": sp=sp[0].upper()+sp[1:]+"."
                await edge_tts.Communicate(sp,VOICE,rate=RATE).save(out+".raw");break
            except Exception:
                if n==5: print("TTS FAILED:", repr(spoken(t))); raise
                await asyncio.sleep(2)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",out+".raw","-ac","1","-ar","24000","-b:a","96k","-f","mp3",out],check=True);os.remove(out+".raw")

async def one(t,sem):
    out=fn(t)
    if os.path.exists(out) and os.path.getsize(out)>500:return
    # 整段或小段：優先把已有的逐句音檔接起來（較長組合句，edge-tts 有時會 NoAudioReceived）
    if t in post_texts:
        for p in posts:
            if p.get("text")==t and concat_units(p,out):
                return
    for p in posts:
        parts=[u.get("en") for u in (p.get("units") or p.get("sentences") or []) if u.get("en")]
        cov=cover_with(t, parts)
        if cov and concat_clips(cov,out):
            return
    await tts_one(t,out,sem)

async def main():
    sem=asyncio.Semaphore(2)
    para_set={pa.get("en") for p in posts for pa in (p.get("paras") or []) if playable_para(pa)}
    s1=[t for t in texts if t not in post_texts and t not in para_set]
    s2=[t for t in texts if t in para_set and t not in post_texts]
    s3=[t for t in texts if t in post_texts]
    for grp in (s1,s2,s3):
        await asyncio.gather(*[one(t,sem) for t in grp])
asyncio.run(main())
keep={os.path.basename(fn(t)) for t in texts}
# keep silence helper out of the published map, delete it after
sil_name="_sil350.mp3"
for f in os.listdir(audio_dir):
    if f.endswith(".mp3") and f not in keep and f!=sil_name:
        os.remove(audio_dir+"/"+f)
if os.path.exists(audio_dir+"/"+sil_name):
    os.remove(audio_dir+"/"+sil_name)
# stamp audio path onto posts (optional, page 用 UNIT_C 對 text)
changed=False
for p in posts:
    if p.get("text"):
        path=fn(p["text"])
        if p.get("audio")!=path:
            p["audio"]=path;changed=True
if changed:
    json.dump(D,open(data_path,"w",encoding="utf-8"),ensure_ascii=False,indent=2)
    open(data_path,"a").write("\n")
with open(js_path,"w") as f:
    f.write("window.UNIT_C=window.UNIT_C||{};\nObject.assign(window.UNIT_C,{\n"+",\n".join(f"  {json.dumps(t,ensure_ascii=False)}: {json.dumps(fn(t))}" for t in texts)+"\n});\n")
print(src,"audio",len(texts),"files",len([x for x in os.listdir(audio_dir) if x.endswith('.mp3')]))
