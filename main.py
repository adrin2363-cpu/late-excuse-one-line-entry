import os
from pathlib import Path
entry = "Sorry I'm late -- my keys were in the coat I was wearing, and I searched the whole house before frisking myself like a suspect."
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
destinations = [Path(grader_dir) / "entry.txt", Path(__file__).resolve().parent / "output" / "entry.txt"]
done = False
for destination in destinations:
    try:
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(entry, encoding="utf-8")
        done = True
    except Exception:
        try: done = destination.read_text(encoding="utf-8") == entry or done
        except Exception: pass
print(len(entry))
if not done: raise SystemExit(1)
