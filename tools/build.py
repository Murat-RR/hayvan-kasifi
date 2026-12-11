# Builds the game. Run inside game/.
#   python3 ../tools/build.py v2   -> site/v2/  (preview; saves under "hk2_", own offline cache)
#   python3 ../tools/build.py root -> site/     (the live site; v1 lives here until v2 is promoted)
# The root build keeps site/.git and the v2/ folder; the v2 build touches only site/v2/.
import json,os,hashlib,shutil,sys
target=(sys.argv[1] if len(sys.argv)>1 else "v2")
assert target in ("v2","root"),"target: v2 or root"
OUT="site" if target=="root" else "site/v2"
SP="hk_" if target=="root" else "hk2_"      # storage prefix: v2 never touches v1's saved progress
CP="hk-" if target=="root" else "hk2-"      # offline cache prefix

def h(p): return hashlib.md5(open(p,"rb").read()).hexdigest()[:8]
s=open("index.src.html").read()
skel=sorted(f[:-7] for f in os.listdir("img") if f.endswith("_sk.jpg"))
voice=[f for f in os.listdir("voice")] if os.path.isdir("voice") else []
fv={f"img/{f}":h(f"img/{f}") for f in os.listdir("img") if f.endswith(".jpg")}
data=(open("data.js").read()+"\nwindow.SKEL="+json.dumps(skel)+";\nwindow.VOICE="+json.dumps({f[:-4]:1 for f in voice if f.endswith(".mp3")})
  +";\nwindow.FV="+json.dumps(fv)+";\nwindow.CREDITS="+json.dumps(json.load(open("credits.json")),ensure_ascii=False)+";")
s=s.replace("/*DATA*/",data)
s=s.replace("/*HOLE*/",open("hole.js").read()).replace("/*RUN*/",open("runner.js").read())
s=s.replace('${esc(BYID[id]?BYID[id].name:id)}','${esc((BYID[id.replace("_sk","")]||{name:id}).name+(id.endsWith("_sk")?" (iskelet)":""))}')
head=(f'<!doctype html>\n<html lang="tr" data-sp="{SP}">\n<head>\n<base href="./">\n'
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n'
      '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="icon.png">\n')
page=head+s
open("index.html","w").write(page)

os.makedirs(OUT,exist_ok=True)
for f in os.listdir(OUT):  # replace everything except the git repo and (for root) the v2 preview
    if f in (".git",".nojekyll") or (target=="root" and f=="v2"): continue
    q=OUT+"/"+f; shutil.rmtree(q) if os.path.isdir(q) else os.remove(q)
open(OUT+"/index.html","w").write(page)
for f in ["sw.js","manifest.json","icon.png"]: shutil.copy(f,OUT+"/"+f)
shutil.copytree("img",OUT+"/img")
if voice: shutil.copytree("voice",OUT+"/voice")
# one page per game: same app, told which game to open, paths resolved from this version's folder
for r in ["bilgi","delik","kosu"]:
    os.makedirs(f"{OUT}/{r}",exist_ok=True)
    open(f"{OUT}/{r}/index.html","w").write(page.replace(f'<html lang="tr" data-sp="{SP}">',f'<html lang="tr" data-sp="{SP}" data-route="{r}">').replace('<base href="./">','<base href="../">',1))
sw=open(OUT+"/sw.js").read().replace('const V="hk-v1"',f'const V="{CP}'+h(OUT+"/index.html")+'"').replace('ks.filter(k=>k!==V)',f'ks.filter(k=>k!==V&&k.startsWith("{CP}"))')
open(OUT+"/sw.js","w").write(sw)
print("built",target,"->",OUT,len(s),"bytes")
