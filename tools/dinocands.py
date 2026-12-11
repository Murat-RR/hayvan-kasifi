import json,re,sys,time,urllib.request,urllib.parse
UA={"User-Agent":"kids-animal-game-prototype/0.1 (personal, non-commercial)"}
def api(params):
    params.update(format="json",formatversion="2")
    for k in range(6):
        time.sleep(2)
        try: return json.loads(urllib.request.urlopen(urllib.request.Request("https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params),headers=UA),timeout=30).read())
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(15*(k+1)); continue
            raise
src=open("data.js").read().split("window.DINOS")[1]
for id,wiki in re.findall(r'id:"([^"]+)",wiki:"([^"]+)"',src):
    r=api(dict(action="query",prop="images",imlimit="200",titles=wiki,redirects="1"))
    ims=[i["title"][5:] for i in r["query"]["pages"][0].get("images",[])]
    g=wiki[:6].lower()
    good=[i for i in ims if g in i.lower() and not re.search(r'skelet|skull|mount|fossil|holotype|bone|cast|museum|track|footprint',i,re.I) and re.search(r"restor|life|reconstr|NT|model|paleoart|Steveoc|Nobu|Tamura|Durbed|Lida|PaleoGeekSquared|Fred_Wierum|Fred Wierum|Mapusaurus|BW",i,re.I) and re.search(r"\.(jpe?g|png)$",i,re.I)]
    print(id, json.dumps(good[:12],ensure_ascii=False))
