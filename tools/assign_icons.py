#!/usr/bin/env python3
"""為網站單字配上 icons.json 裡的圖示；新字先用詞形還原對到既有條目。
   對不上的會列出來，請只在有貼切 emoji 時手動補進 dict/icons.json，再重跑本腳本。
   用法：python3 tools/assign_icons.py
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ICON = ROOT / "dict" / "icons.json"

def nkey(s):
    return re.sub(r"\s+", " ", str(s or "").lower().replace("’", "'").replace("‘", "'")).strip()

def cands(w):
    w = nkey(w)
    o = [w]
    b = re.sub(r"'s$", "", w)
    def p(x):
        if x and len(x) > 1 and x not in o:
            o.append(x)
    p(b)
    if re.search(r"ies$", b): p(b[:-3] + "y")
    if re.search(r"ied$", b): p(b[:-3] + "y")
    if re.search(r"es$", b): p(b[:-2])
    if re.search(r"s$", b): p(b[:-1])
    if re.search(r"ed$", b):
        p(b[:-2]); p(b[:-1])
        if re.search(r"(.)\1ed$", b): p(b[:-3])
    if re.search(r"ing$", b):
        p(b[:-3]); p(b[:-3] + "e")
        if re.search(r"(.)\1ing$", b): p(b[:-4])
    if re.search(r"ier$", b): p(b[:-3] + "y")
    if re.search(r"er$", b):
        p(b[:-2]); p(b[:-1])
    if re.search(r"iest$", b): p(b[:-4] + "y")
    if re.search(r"est$", b):
        p(b[:-3]); p(b[:-2])
    if re.search(r"ly$", b): p(b[:-2])
    return o

def load_js_week(path, key=None):
    text = path.read_text()
    # pull with node for safety
    return text

def collect():
    """Return list of {w, zh, src} from lessons, memos, minervini, and x-reads."""
    import subprocess, tempfile
    script = r'''
const fs=require("fs");const vm=require("vm");
function load(p){const s=fs.readFileSync(p,"utf8");const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(s,ctx);return ctx.window;}
const all=[];
for(let i=1;i<=10;i++){
  const id="lesson"+String(i).padStart(2,"0");
  const w=load(id+"-data.js").WEEK;
  (w.cards||[]).forEach(c=>all.push({src:id,w:c.w,zh:c.zh||""}));
}
for (const [f,k] of [["sea-change-data.js","SEA"],["race-to-the-bottom-data.js","RACE"],["memo-ai-data.js","MEMO"],["bubble-data.js","BUBBLE"]]){
  const D=load(f)[k];
  (D.vocab||[]).forEach(c=>all.push({src:k.toLowerCase(),w:c.w,zh:c.zh||""}));
}
const mj=JSON.parse(fs.readFileSync("data/minervini.json","utf8"));
(mj.posts||[]).forEach(p=>{(p.vocab||[]).forEach(c=>all.push({src:"minervini/"+p.id,w:c.w,zh:c.zh||""}))});
const xj=JSON.parse(fs.readFileSync("data/x-reads.json","utf8"));
(xj.posts||[]).forEach(p=>{(p.vocab||[]).forEach(c=>all.push({src:"x-reads/"+p.id,w:c.w,zh:c.zh||""}))});
const aj=JSON.parse(fs.readFileSync("data/ackman.json","utf8"));
(aj.posts||[]).forEach(p=>{(p.vocab||[]).forEach(c=>all.push({src:"ackman/"+p.id,w:c.w,zh:c.zh||""}))});
const wj=JSON.parse(fs.readFileSync("data/annawong.json","utf8"));
(wj.posts||[]).forEach(p=>{(p.vocab||[]).forEach(c=>all.push({src:"annawong/"+p.id,w:c.w,zh:c.zh||""}))});
process.stdout.write(JSON.stringify(all));
'''
    r = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr)
        raise SystemExit("failed to collect vocab")
    return json.loads(r.stdout)

def lookup(word, table):
    for c in cands(word):
        if c in table:
            return table[c], c
    return None, None

def main():
    data = json.loads(ICON.read_text())
    meta = data.get("_meta")
    table = {nkey(k): v for k, v in data.items() if not str(k).startswith("_") and isinstance(v, str) and v}
    words = collect()
    # unique
    seen = {}
    for x in words:
        k = nkey(x["w"])
        seen.setdefault(k, x)
    added = []
    missing = []
    for k, x in sorted(seen.items(), key=lambda kv: kv[1]["w"].lower()):
        emoji, how = lookup(x["w"], table)
        if emoji:
            if k not in table:
                # auto-add exact form pointing to same emoji (helps phrases)
                data[x["w"]] = emoji
                table[k] = emoji
                added.append((x["w"], emoji, how, x["src"]))
        else:
            missing.append(x)
    if added:
        if meta is not None:
            # keep _meta first: rebuild ordered
            out = {"_meta": meta}
            for kk, vv in data.items():
                if kk == "_meta":
                    continue
                out[kk] = vv
            data = out
        ICON.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    # rebuild js
    subprocess_build = True
    import runpy
    runpy.run_path(str(ROOT / "tools" / "build_icons.py"), run_name="__main__")
    print(f"vocab unique: {len(seen)}; icons: {len(table)}; newly aliased: {len(added)}; unmatched: {len(missing)}")
    if added:
        print("auto-aliased:")
        for w, e, how, src in added:
            print(f"  {e}  {w}  (via {how})  [{src}]")
    if missing:
        print("unmatched (add to dict/icons.json only if the emoji is a clear memory hook; otherwise leave out):")
        for x in missing:
            print(f"  {x['w']}\t{x['zh']}\t[{x['src']}]")
    else:
        print("all collected words have an icon or a stemmed match")

if __name__ == "__main__":
    main()
