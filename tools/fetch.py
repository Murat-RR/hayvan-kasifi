import json, re, sys, io, urllib.request, urllib.parse, os
import subprocess
UA={"User-Agent":"kids-animal-game-prototype/0.1 (personal, non-commercial)"}
import time
def get(url):
    for i in range(6):
        try:
            time.sleep(1.2)
            return urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(10*(i+1)); continue
            raise
    raise Exception("rate limited")
def api(params):
    params.update(format="json",formatversion="2")
    return json.loads(get("https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)))
def lead(title):
    r=api(dict(action="query",prop="pageimages",piprop="name|thumbnail",pithumbsize="960",titles=title,redirects="1"))
    p=r["query"]["pages"][0]
    return p.get("pageimage"), p.get("thumbnail",{}).get("source")
def fileinfo(fname):
    r=api(dict(action="query",prop="imageinfo",iiprop="url",iiurlwidth="960",titles="File:"+fname))
    p=r["query"]["pages"][0]; ii=p.get("imageinfo",[{}])[0]
    return ii.get("thumburl")
def save(id,url):
    tmp=f"img/{id}.tmp";open(tmp,"wb").write(get(url))
    subprocess.run(["sips","-s","format","jpeg","-s","formatOptions","low","-Z","640",tmp,"--out",f"img/{id}.jpg"],check=True,capture_output=True);os.remove(tmp)
src=open("data.js").read()
items=re.findall(r'id:"([^"]+)",(?:grp:"[^"]*",)?wiki:"([^"]+)"',src)
override=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
credits=json.load(open("credits.json")) if os.path.exists("credits.json") else {}
for id,wiki in items:
    if override and id not in override: continue
    if not override and os.path.exists(f"img/{id}.jpg"): continue
    try:
        if id in override:
            fname=override[id]; url=fileinfo(fname)
        else:
            fname,url=lead(wiki)
        save(id,url); credits[id]=fname; print("OK",id,fname)
    except Exception as e:
        print("FAIL",id,wiki,e)
json.dump(credits,open("credits.json","w"),ensure_ascii=False,indent=1)
