import json,sys,time,io,urllib.request,urllib.parse
import subprocess,os,shutil
UA={"User-Agent":"kids-animal-game-prototype/0.1 (personal, non-commercial)"}
def get(u):
    for k in range(6):
        time.sleep(1)
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(10*(k+1)); continue
            raise
queries=json.loads(sys.argv[1]); out=sys.argv[2]
rows=[]
for id,q in queries.items():
    r=json.loads(get("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(dict(action="query",generator="search",gsrnamespace="6",gsrlimit="7",gsrsearch=q+" filetype:bitmap",prop="imageinfo",iiprop="url",iiurlwidth="330",format="json"))))
    pages=sorted(r.get("query",{}).get("pages",{}).values(),key=lambda p:p["index"])
    rows.append((id,[(p["title"][5:],p["imageinfo"][0]["thumburl"]) for p in pages]))
d=out+".d";shutil.rmtree(d,ignore_errors=True);os.makedirs(d);names={};k=0
for id,lst in rows:
    for x in range(7):
        f=f"{d}/{k:03d}.jpg";k+=1
        if x<len(lst):
            t,u=lst[x];names[f"{id}{x}"]=t
            open(f+".src","wb").write(get(u));subprocess.run(["sips","-s","format","jpeg",f+".src","--out",f],capture_output=True);os.remove(f+".src")
        if not os.path.exists(f): subprocess.run(["ffmpeg","-loglevel","error","-f","lavfi","-i","color=white:s=330x250","-frames:v","1",f])
subprocess.run(["ffmpeg","-loglevel","error","-y","-i",f"{d}/%03d.jpg","-vf","scale=330:250:force_original_aspect_ratio=decrease,pad=330:250:(ow-iw)/2:(oh-ih)/2:white,tile=7x"+str(len(rows)),"-frames:v","1",out])
json.dump(names,open(out+".json","w"),ensure_ascii=False,indent=0)
