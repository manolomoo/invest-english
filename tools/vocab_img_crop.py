import json,glob,os
from PIL import Image,ImageChops
A='/cursor/stores/user/grok-bot/agents/4e573909-f5fe-4330-afe4-9087599b858f/assets/'
sheets="""168cb3f8 43625555 77b48203 ea6d8188 cd6edeeb 7423ce5c 5ec193ac ed6cb21f 84c11cad 0d176d51 5e75a07a a81fb571 ff891161 cdb2d889 9b0dbe26 69e48e49 217fa489 489ecd49 70b64c93 2fd2db1b df231a95 9e7e709f 064ad07c 7dfcdb88 d2d2c7b8 2438dc76 8c626d8b 5e8932f5 27d8ead6""".split()
R=json.load(open('rest.json'))
pilot=['🏷️','📉','🏋️','🚀','🛟','💎','🫧','🪞','🏰']
emos=[pilot]+[[e for e,_ in R[i:i+9]] for i in range(0,len(R),9)]
emos[-1]=emos[-1][:3]  # last sheet: only 3 real
os.makedirs('out',exist_ok=True)
def fn(e): return '-'.join('%x'%ord(c) for c in e if ord(c) not in (0xfe0f,0x200d)) if True else ''
m={}
for s,es in zip(sheets,emos):
    p=glob.glob(A+s+'*')[0]
    im=Image.open(p).convert('RGB');W,H=im.size
    for k,e in enumerate(es):
        r,c=divmod(k,3)
        cell=im.crop((c*W//3,r*H//3,(c+1)*W//3,(r+1)*H//3))
        bg=Image.new('RGB',cell.size,(255,255,255))
        d=ImageChops.difference(cell,bg).convert('L').point(lambda v:255 if v>14 else 0)
        bb=d.getbbox() or (0,0)+cell.size
        x0,y0,x1,y1=bb;side=max(x1-x0,y1-y0)*1.12
        cx,cy=(x0+x1)/2,(y0+y1)/2
        box=(int(cx-side/2),int(cy-side/2),int(cx+side/2),int(cy+side/2))
        sq=Image.new('RGB',(int(side),int(side)),(255,255,255)); sq.paste(cell,(-box[0],-box[1]))
        sq=sq.resize((256,256),Image.LANCZOS)
        name=fn(e)+'.webp'
        for q in (82,70,60,50):
            sq.save('out/'+name,'WEBP',quality=q,method=6)
            if os.path.getsize('out/'+name)<=25000:break
        m[e]=name
json.dump(m,open('map.json','w'),ensure_ascii=False)
print(len(m),max(os.path.getsize('out/'+v) for v in m.values()))
