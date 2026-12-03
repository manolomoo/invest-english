#!/usr/bin/env python3
"""產生 dict/lex.json（音標、詞性、詞形→原形）。資料來源 ECDICT（MIT）stardict.db，只取本站出現過的字。
用法：python3 tools/build_lex.py /path/to/stardict.db"""
import re,glob,json,sqlite3,os,sys
toks=set()
files=[f for f in glob.glob('*') if f.endswith(('.html','.js'))]+glob.glob('data/*.json')+glob.glob('memo-src/*')
for f in files:
    if os.path.isfile(f):
        try:t=open(f,encoding='utf8').read()
        except Exception:continue
        toks|=set(w.lower() for w in re.findall(r"[A-Za-z][A-Za-z'’-]*",t))
for k in json.load(open('dict/en-zh.json')):toks|=set(re.findall(r"[a-z]+",k))
c=sqlite3.connect(sys.argv[1])
row=lambda w:c.execute("select word,phonetic,translation,exchange from stardict where word=?",(w,)).fetchone()
def pos(tr):
    ps=[]
    for l in (tr or '').split('\n'):
        m=re.match(r'^\s*([a-z]+)\.',l)
        if m and m.group(1)+'.' not in ps:ps.append(m.group(1)+'.')
    return ' '.join(ps[:4])
def ent(w):
    r=row(w)
    return [(r[1] or '').replace('ә','ə'),pos(r[2])] if r else None
out={};lem={}
for w in sorted(toks):
    r=row(w)
    if not r:continue
    ex=dict(x.split(':',1) for x in (r[3] or '').split('/') if ':' in x)
    if ex.get('0') and ex['0']!=w and row(ex['0']):
        lem[w]=ex['0'];e=ent(ex['0'])
        if e:out[ex['0']]=e
    e=ent(w)
    if e and (e[0] or e[1]):out[w]=e
json.dump({"e":out,"l":lem},open('dict/lex.json','w'),ensure_ascii=False,separators=(',',':'))
