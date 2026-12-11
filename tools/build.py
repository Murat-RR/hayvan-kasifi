import json,os,hashlib,shutil
def h(p): return hashlib.md5(open(p,"rb").read()).hexdigest()[:8]
s=open("index.src.html").read()
skel=sorted(f[:-7] for f in os.listdir("img") if f.endswith("_sk.jpg"))
voice=[f for f in os.listdir("voice")] if os.path.isdir("voice") else []
fv={f"img/{f}":h(f"img/{f}") for f in os.listdir("img") if f.endswith(".jpg")}
data=(open("data.js").read()+"\nwindow.SKEL="+json.dumps(skel)+";\nwindow.VOICE="+json.dumps({f[:-4]:1 for f in voice if f.endswith(".mp3")})
  +";\nwindow.FV="+json.dumps(fv)+";\nwindow.CREDITS="+json.dumps(json.load(open("credits.json")),ensure_ascii=False)+";")
s=s.replace("/*DATA*/",data)
s=s.replace("/*HOLE*/",open("hole.js").read()).replace("/*RUN*/",open("runner.js").read())
s=s.replace('${esc(BYID[id]?BYID[id].name:id)}','${esc((BYID[id.replace("_sk","")]||{name:id}).name+(id.endswith("_sk")?" (iskelet)":""))}'.replace("endswith","endsWith"))
head='<!doctype html>\n<html lang="tr">\n<head>\n<base href="./">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="icon.png">\n'
open("index.html","w").write(head+s)
page=head+s
# site/ = exactly what goes online
os.makedirs("site",exist_ok=True)
for f in os.listdir("site"):  # keep the git repo, replace everything else
    if f in (".git",".nojekyll"): continue
    q="site/"+f; shutil.rmtree(q) if os.path.isdir(q) else os.remove(q)
for f in ["index.html","sw.js","manifest.json","icon.png"]: shutil.copy(f,"site/"+f)
shutil.copytree("img","site/img")
if voice: shutil.copytree("voice","site/voice")
# one page per game: same app, told which game to open, paths resolved from the site root
for r in ["bilgi","delik","kosu"]:
    os.makedirs("site/"+r,exist_ok=True)
    open(f"site/{r}/index.html","w").write(page.replace('<html lang="tr">',f'<html lang="tr" data-route="{r}">').replace('<base href="./">','<base href="../">',1))
sw=open("site/sw.js").read().replace('const V="hk-v1"','const V="hk-'+h("index.html")+'"');open("site/sw.js","w").write(sw)
print("built",len(s),"site files:",sum(len(fs) for _,_,fs in os.walk("site")))
