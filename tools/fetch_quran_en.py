"""Collects the English meaning (Rowwad, QuranEnc.com) of every verse the site uses, word for word, into tools/quran-en.json.

Needed only when data/content.json gains a verse that is not in that file yet:  python3 tools/fetch_quran_en.py
"""
import json
import pathlib
import re
import urllib.request

from build import KEY, ROOT, SOURCE, verses

API = "https://quranenc.com/api/v1/translation/aya/{}/{}/{}"


def main():
    out = {}
    wanted = sorted({v[0] for v in verses(json.loads(SOURCE.read_text("utf-8")))} | {(2, 255)})
    for surah, ayah in wanted:
        ask = urllib.request.Request(API.format(KEY, surah, ayah), headers={"User-Agent": "verse-fetch/1.0"})
        with urllib.request.urlopen(ask, timeout=30) as r:
            x = json.load(r)["result"]
        out[f"{surah}:{ayah}"] = {"text": x["translation"].strip(), "footnotes": re.sub(r"\s*\n\s*", "\n", x["footnotes"] or "").strip()}
    path = ROOT / "tools/quran-en.json"
    path.write_text(json.dumps({"source": KEY, "verses": out}, ensure_ascii=False, indent=1) + "\n", "utf-8")
    print(len(out), "verses")


if __name__ == "__main__":
    main()
