#!/usr/bin/env python3
"""Build citation-only TorahScroll pages from Sefaria's dated public export; no edition text."""
import concurrent.futures as cf, csv, hashlib, json, pathlib, re, subprocess, sys
from collections import defaultdict, Counter, deque
from urllib.parse import quote
EXPORT = "https://storage.googleapis.com/sefaria-export/links"
PAGE_SIZE = 60
PORTION_CAP = 3000  # bounded first public release of the archive
# Standard annual-cycle Torah reading coordinates (without holiday maftir).
BOOKS = {
 "Genesis": "bereshit/1:1/6:8 noach/6:9/11:32 lechlecha/12:1/17:27 vayera/18:1/22:24 chayeisara/23:1/25:18 toldot/25:19/28:9 vayetzei/28:10/32:3 vayishlach/32:4/36:43 vayeshev/37:1/40:23 miketz/41:1/44:17 vayigash/44:18/47:27 vayechi/47:28/50:26",
 "Exodus": "shemot/1:1/6:1 vaera/6:2/9:35 bo/10:1/13:16 beshalach/13:17/17:16 yitro/18:1/20:23 mishpatim/21:1/24:18 terumah/25:1/27:19 tetzaveh/27:20/30:10 kitisa/30:11/34:35 vayakhel/35:1/38:20 pekudei/38:21/40:38",
 "Leviticus": "vayikra/1:1/5:26 tzav/6:1/8:36 shmini/9:1/11:47 tazria/12:1/13:59 metzora/14:1/15:33 achreimot/16:1/18:30 kedoshim/19:1/20:27 emor/21:1/24:23 behar/25:1/26:2 bechukotai/26:3/27:34",
 "Numbers": "bamidbar/1:1/4:20 naso/4:21/7:89 behaalotcha/8:1/12:16 shlach/13:1/15:41 korach/16:1/18:32 chukat/19:1/22:1 balak/22:2/25:9 pinchas/25:10/30:1 matot/30:2/32:42 masei/33:1/36:13",
 "Deuteronomy": "devarim/1:1/3:22 vaetchanan/3:23/7:11 eikev/7:12/11:25 reeh/11:26/16:17 shoftim/16:18/21:9 kiteitzei/21:10/25:19 kitavo/26:1/29:8 nitzavim/29:9/30:20 vayelech/31:1/31:30 haazinu/32:1/32:52 vezothaberakhah/33:1/34:12",
}
def point(ref):
 return tuple(map(int, ref.split(":")))
RANGES = {book:[(name,point(a),point(b)) for term in terms.split() for name,a,b in [term.split("/")]] for book,terms in BOOKS.items()}
POS = re.compile(r"^(\d+):(\d+)(?:-(?:(\d+):)?(\d+))?$")
def coords(book, ref):
 m=POS.fullmatch(ref.removeprefix(book+" "))
 if not m: return None
 a,b,c,d=m.groups()
 return (int(a),int(b)),(int(c or a),int(d or b))
def selections(a,b,t,wa,wb,ca,cb):
 for a,b,wa,wb,cb in ((a,b,wa,wb,cb),(b,a,wb,wa,ca)):
  if wa not in RANGES or wb in RANGES or cb in {"Reference","Sheets"} or not (b and wb and cb): continue
  rr=coords(wa,a)
  if not rr or rr[1][0]-rr[0][0]>2: continue
  for slug,lo,hi in RANGES[wa]:
   if rr[0]<=hi and rr[1]>=lo: yield (slug,b),(wb,cb,a,t)
def file(n):
 out={}
 p=subprocess.Popen(["curl","-fLsS","--retry","2","--max-time","180",f"{EXPORT}/links{n}.csv"],stdout=subprocess.PIPE,text=True,encoding="utf-8-sig")
 for i,v in enumerate(csv.reader(p.stdout)):
  if i==0:
   if not v[:2]==["Citation 1","Citation 2"]:raise ValueError(v[:2])
   continue
  if len(v)!=7: continue
  for key,value in selections(*v): out.setdefault(key,value)
 if p.wait()!=0: raise RuntimeError(f"Export shard {n} failed")
 print(f"Processed shard {n}: {len(out)} portion/source pairs",file=sys.stderr,flush=True)
 return out
def layer(work,category):
 for prefix,name in (("Or HaChaim","Or HaChaim · Torah commentary"),("Sefat Emet","Hasidic commentary"),("Kedushat Levi","Hasidic commentary"),("Mei HaShiloach","Hasidic commentary"),("Noam Elimelech","Hasidic commentary")):
  if work.startswith(prefix): return name
 return "Hasidic commentary" if category=="Chasidut" else category
def ordered(rows):
 workq=defaultdict(deque)
 for r in sorted(rows,key=lambda r:(r[0].casefold(),r[1].casefold())):
  workq[r[1]].append(r)
 categories=defaultdict(deque)
 priority=("Or HaChaim","Sefat Emet","Kedushat Levi","Mei HaShiloach","Noam Elimelech","Zohar","Rashi")
 for w in sorted(workq,key=lambda w:(next((i for i,p in enumerate(priority) if w.startswith(p)),len(priority)),w.casefold())):
  categories[layer(w,workq[w][0][2])].append(w)
 groups=sorted(categories,key=lambda k:(k!="Or HaChaim · Torah commentary",k!="Hasidic commentary",k.casefold()))
 while workq:
  for g in groups:
   if not categories[g]: continue
   w=categories[g].popleft()
   yield workq[w].popleft()
   if workq[w]: categories[g].append(w)
   else: del workq[w]
def card(slug,r):
 ref,w,cat,anchor,_=r
 key=hashlib.sha256((slug+"\0"+ref).encode()).hexdigest()[:24]
 return dict(id="ts-linked-"+key,parsha=slug,type="commentary",title=ref,sourceRef=ref,
   sourceUrl="https://www.sefaria.org/"+quote(ref.replace(" ","_").replace(":","."),safe="._-,")+"?lang=bi",
   excerpt="Linked to "+anchor+". Read the source on Sefaria.", attribution=w,
   license="Source citation and link only; no edition text reproduced.",tradition=layer(w,cat))
def dump(path,d):
 path.parent.mkdir(parents=True,exist_ok=True)
 path.write_text(json.dumps(d,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
def main():
 dest=pathlib.Path(sys.argv[1])
 assert sum(map(len,RANGES.values()))==54
 allrows={}
 with cf.ThreadPoolExecutor(max_workers=4) as pool:
  for rows in pool.map(file,range(13)):
   for k,v in rows.items(): allrows.setdefault(k,v)
 portions=defaultdict(list)
 for (slug,ref),rel in allrows.items(): portions[slug].append((ref,*rel))
 assert len(portions)==54 and min(map(len,portions.values()))>0
 totals={}
 for slug,rows in sorted(portions.items()):
  selected=list(__import__('itertools').islice(ordered(rows),PORTION_CAP))
  arr=[card(slug,r) for r in selected]
  p=(len(arr)+PAGE_SIZE-1)//PAGE_SIZE
  assert len({v['id'] for v in arr})==len(arr)
  index=dict(schemaVersion=1,count=len(arr),pageSize=PAGE_SIZE,pages=p,availableCount=len(rows))
  for i in range(p):dump(dest/slug/f"{i+1}.json",dict(schemaVersion=1,cards=arr[i*PAGE_SIZE:(i+1)*PAGE_SIZE]))
  dump(dest/slug/"index.json",index)
  totals[slug]=dict(count=len(arr),availableCount=len(rows),works=len({r[1] for r in selected}),
   orHaChaim=sum(r[1]=="Or HaChaim on "+r[3].split()[0] for r in selected),
   traditions=dict(Counter(layer(r[1],r[2]) for r in selected)))
 dump(dest/"index.json",dict(schemaVersion=1,portions=totals))
 print(json.dumps({k:v["count"] for k,v in totals.items()},sort_keys=True))
if __name__=="__main__":main()
