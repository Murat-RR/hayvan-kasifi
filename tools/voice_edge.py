# Turns every line the game says (game/lines.json) into a natural Turkish voice clip: game/voice/<id>.mp3
# Uses the free Turkish voices of Microsoft Edge's read-aloud (package "edge-tts"). Clips already made are skipped.
#   python3 voice_edge.py            -> Emel (female voice)
#   python3 voice_edge.py ahmet      -> Ahmet (male voice)
import asyncio, json, os, sys
try:
    import edge_tts
except ImportError:
    sys.exit("edge-tts is not installed. Run first:  pip3 install --user edge-tts")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = "tr-TR-AhmetNeural" if (len(sys.argv) > 1 and sys.argv[1].lower() == "ahmet") else "tr-TR-EmelNeural"
OUT = os.path.join(ROOT, "game", "voice")
os.makedirs(OUT, exist_ok=True)
lines = json.load(open(os.path.join(ROOT, "game", "lines.json"), encoding="utf-8"))
todo = [(k, t) for k, t in lines.items() if not os.path.exists(os.path.join(OUT, k + ".mp3"))]
print(f"{len(lines)} lines, {len(todo)} to make, voice {VOICE}")

done = 0
async def one(sem, k, t):
    global done
    async with sem:
        for attempt in range(4):
            try:
                tmp = os.path.join(OUT, k + ".part")
                await edge_tts.Communicate(t, VOICE, rate="+6%").save(tmp)
                os.replace(tmp, os.path.join(OUT, k + ".mp3"))
                break
            except Exception as e:
                if attempt == 3: print("failed:", t, e)
                await asyncio.sleep(2 * (attempt + 1))
        done += 1
        if done % 100 == 0: print(done, "/", len(todo))

async def main():
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*(one(sem, k, t) for k, t in todo))
    print("Bitti! Claude'a 'ses hazır' yazabilirsin.")

asyncio.run(main())
