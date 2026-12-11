"""Hayvan Kâşifi voice clips.
Key: put the API key in ~/.hayvan_kasifi_key (one line). Never inside the game folder.
  python3 tools/voice.py google voices            # list Turkish voices
  python3 tools/voice.py google sample V1 V2 ...  # sample clips per voice -> samples/
  python3 tools/voice.py google all VOICE         # every line -> game/voice/
Same commands with 'eleven' instead of 'google' (voice = ElevenLabs voice id)."""
import json,sys,os,time,base64,urllib.request,urllib.error
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY=open(os.path.expanduser("~/.hayvan_kasifi_key")).read().strip()
SAMPLES=["Merhaba! Ben Hayvan Kâşifi. Velosiraptor, Pakisefalosorus, Ornitorenk.","Bu bir Altın Aslan Tamarini.",
 "Hoppala! Bu Leopar.","Pakisefalosorus bitki yerdi: ot, yaprak, meyve.","Harika!","Kar Leoparı hangisi?"]
def req(url,data=None,headers={},method=None):
    for k in range(5):
        try:
            r=urllib.request.Request(url,data=json.dumps(data).encode() if data is not None else None,headers={"Content-Type":"application/json",**headers},method=method)
            return urllib.request.urlopen(r,timeout=60).read()
        except urllib.error.HTTPError as e:
            body=e.read().decode(errors="replace")
            if e.code in (429,500,503): time.sleep(5*(k+1)); continue
            raise SystemExit(f"HTTP {e.code}: {body[:400]}")
    raise SystemExit("too many retries")
def g_voices():
    v=json.loads(req(f"https://texttospeech.googleapis.com/v1/voices?languageCode=tr-TR&key={KEY}"))["voices"]
    for x in v: print(x["name"],x["ssmlGender"])
def g_say(text,voice):
    body={"input":{"text":text},"voice":{"languageCode":"tr-TR","name":voice},"audioConfig":{"audioEncoding":"MP3","sampleRateHertz":24000}}
    if "Chirp" not in voice: body["audioConfig"]["speakingRate"]=0.92
    return base64.b64decode(json.loads(req(f"https://texttospeech.googleapis.com/v1/text:synthesize?key={KEY}",body))["audioContent"])
def e_voices():
    for x in json.loads(req("https://api.elevenlabs.io/v1/voices",headers={"xi-api-key":KEY}))["voices"]:
        print(x["voice_id"],x["name"],x.get("labels",{}))
def e_say(text,voice):
    return req(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_64",
      {"text":text,"model_id":"eleven_multilingual_v2","language_code":"tr","voice_settings":{"stability":0.55,"similarity_boost":0.75,"style":0.35,"speed":0.92}},
      headers={"xi-api-key":KEY})
prov,cmd=sys.argv[1],sys.argv[2]
say={"google":g_say,"eleven":e_say}[prov]
if cmd=="voices": {"google":g_voices,"eleven":e_voices}[prov]()
elif cmd=="sample":
    os.makedirs(f"{ROOT}/samples",exist_ok=True)
    for v in sys.argv[3:]:
        open(f"{ROOT}/samples/{prov}-{v[:24]}.mp3","wb").write(b"".join(say(t,v) for t in SAMPLES)); print("sample",v)
elif cmd=="all":
    v=sys.argv[3];out=f"{ROOT}/game/voice";os.makedirs(out,exist_ok=True)
    lines=json.load(open(f"{ROOT}/game/lines.json"));todo=[(h,t) for h,t in lines.items() if not os.path.exists(f"{out}/{h}.mp3")]
    for i,(h,t) in enumerate(todo):
        open(f"{out}/{h}.mp3","wb").write(say(t,v))
        if i%50==0: print(i,"/",len(todo),flush=True)
    print("done",len(lines))
