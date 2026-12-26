"""Makes the files the site loads, data/{ar,en,ur,bn}.json, from data/content.json.

  python3 tools/build.py          write the four files
  python3 tools/build.py --check  only check: the content is complete and the four files are up to date

data/content.json is generated elsewhere and is never edited here. This script, in order:
  1. applies tools/corrections.json, and stops if the text a correction was made for has changed;
  2. gives every verse one English translation, word for word, from tools/quran-en.json;
  3. checks that nothing a page needs is missing;
  4. leaves out what no page shows, stores each piece of evidence once, and keeps one language per file.
Uses only the Python standard library.
"""
import copy
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ROOT / "data/content.json"
LANGS = ("ar", "en", "ur", "bn")
KEY = "english_rwwad"
# Kept in the source for the editors; no page shows them.
UNUSED = {"illustration", "motion", "translit_source", "meaning_source", "source", "tafsir_ar", "grade", "review", "starter",
          "key", "order", "connects_to_next", "numbering", "text_en", "times_evidence", "reciter", "description"}
# Kinds of activity that js/activities.js can show. The others wait in the source until they are written.
ACTIVITIES = {"build_pillars", "match", "daily_action", "order_steps", "next_position", "listen_pick"}
MARK = re.compile(r"\[\d+\]")


def lessons(d):
    return [l for s in d["sections"] for l in s["lessons"]]


def objects(o):
    """Every dict inside o, the outermost first."""
    if isinstance(o, dict):
        yield o
        for v in o.values():
            yield from objects(v)
    elif isinstance(o, list):
        for v in o:
            yield from objects(v)


def verses(d):
    """((surah, ayah), the object that holds its meaning, the evidence it belongs to) for every verse on the site."""
    for e in objects(d):
        if e.get("kind") == "quran":
            first = int(re.match(r"\d+", str(e["ayah"]))[0])
            for i, a in enumerate(e["ayat"]):
                yield (e["surah"], first + i), a, e
    for l in lessons(d):
        if l["template"] == "surah":
            for i in l["items"]:
                yield (l["surah"], i["ayah"]), i["recite"][0], None


# 1. Corrections

def step(o, key):
    return o[int(key)] if isinstance(o, list) else o.get(key)


def correct(d):
    c = json.loads((ROOT / "tools/corrections.json").read_text("utf-8"))
    by_id = {l["id"]: l for l in lessons(d)}
    by_id.update({i["id"]: i for l in lessons(d) for i in l["items"] if "id" in i})
    stale = []

    def put(o, key, old, new, name):
        now = o.get(key)
        if now == old:
            o[key] = copy.deepcopy(new)
        elif now != new:
            stale.append(name)

    for f in c["fixes"]:
        *way, last = f["path"].split(".")
        o = by_id.get(f["id"])
        for k in way:
            o = step(o, k) if o else None
        if o is None:
            stale.append(f"{f['id']} {f['path']}")
        else:
            put(o, last, f["from"], f["to"], f"{f['id']} {f['path']}")
    for e in objects(d):
        if e.get("kind") != "hadith":
            continue
        t = c["translations"]["byUrl"].get(e["url"])
        if t and not e.get("meaning"):
            e["meaning"], e["own"] = dict(t), list(t)
        for x in c["explanations"]:
            if e["url"] == x["url"] and e.get("explanation"):
                put(e["explanation"], "en", x["from"], x["to"], "explanation of " + x["url"])
    for a in c["add"]:
        items = by_id[a["lesson"]]["items"]
        if a["item"]["id"] not in by_id:
            items.insert([i["id"] for i in items].index(a["after"]) + 1, copy.deepcopy(a["item"]))
    # One spelling of the fathatan before a final alif in the site's own Arabic. Verses and hadiths are not in fields named "ar" beside "en".
    for o in objects(d):
        if isinstance(o.get("ar"), str) and "en" in o:
            o["ar"] = o["ar"].replace("اً", "ًا")
    if stale:
        sys.exit("The content changed under these corrections; look at them again in tools/corrections.json:\n  " + "\n  ".join(stale))


# 2. One English translation of the Quran

def quran_en(d):
    table = json.loads((ROOT / "tools/quran-en.json").read_text("utf-8"))["verses"]
    plain = lambda s: re.sub(r"\s+", " ", MARK.sub("", s)).strip(" .;,")
    missing = []
    for (s, a), v, e in verses(d):
        t = table.get(f"{s}:{a}")
        if not t:
            missing.append(f"{s}:{a}")
            continue
        now = v["meaning"].get("en", "")
        now = plain(now if isinstance(now, str) else now["text"])
        if now and now != plain(t["text"]) and now in plain(t["text"]):
            continue  # an excerpt of this same translation, chosen for the lesson
        v["meaning"]["en"] = dict(t) if t["footnotes"] else t["text"]
        if v.get("full_verse_languages") and "en" not in v["full_verse_languages"]:
            v["full_verse_languages"].append("en")
        if e and "english_saheeh" in e["url"]:
            e["url"] = e["url"].replace("english_saheeh", KEY)
    if missing:
        sys.exit("Run tools/fetch_quran_en.py; these verses are not in tools/quran-en.json: " + ", ".join(missing))


# 3. Checks

def check(d):
    bad, ids = [], set()
    ls = lessons(d)
    known = {l["id"] for l in ls}

    def need(o, name, langs=LANGS):
        lost = [x for x in langs if not (isinstance(o, dict) and o.get(x))]
        if lost:
            bad.append(f"{name}: missing {', '.join(lost)}")

    def sound(o, name):
        for x in objects(o):
            for k in ("file", "full", "fajr_full"):
                f = x.get(k)
                if isinstance(f, str) and f.startswith("audio/") and not (ROOT / f.split("?")[0]).exists():
                    bad.append(f"{name}: no such file {f}")

    for l in ls:
        name = l["id"]
        if name in ids:
            bad.append(f"{name}: two lessons with this number")
        ids.add(name)
        need(l["title"], f"{name} title")
        if l.get("summary"):
            need(l["summary"], f"{name} summary")
        if l.get("note"):
            need(l["note"], f"{name} note")
        sound(l, name)
        for i in l["items"]:
            at = f"{name} item {i.get('id', i.get('ayah'))}"
            for k in ("text", "heading", "title"):
                if i.get(k):
                    need(i[k], f"{at} {k}")
            if l["template"] == "dhikr" and len(l["items"]) > 1:
                need(i.get("title"), f"{at} title")
            for x in i.get("links") or []:
                if x.count(".") == 1 and x not in known:
                    bad.append(f"{at}: links to lesson {x}, which does not exist")
            for r in i.get("recite") or []:
                if r.get("ar"):
                    need(r.get("meaning"), f"{at} meaning", LANGS[1:])
                    if l["template"] != "surah" and not r.get("translit"):
                        bad.append(f"{at}: no transliteration")
                    if re.search(r"-\s*أَ?و:", r["ar"]):
                        bad.append(f"{at}: the narrator's doubt is inside the text to recite")
        for a in l.get("activities") or []:
            if a["type"] == "match" and len({p["a"]["en"] for p in a["data"]["pairs"]}) < len(a["data"]["pairs"]):
                bad.append(f"{name}: the same question twice in an activity")
    sound(d["adhans"], "adhans")
    for g in d["glossary"]:
        need(g["term"], "glossary term")
        need(g["definition"], "glossary " + str(g["term"].get("en")))
    for e in objects(d):
        if e.get("kind") == "hadith" and e.get("display") != "ref_only" and not e.get("explanation"):
            need(e.get("meaning"), f"translation of {e['ref']} {e['url']}", LANGS[1:])
        if "kind" in e and not str(e.get("url") or "https://").startswith("https://"):
            bad.append(f"{e['ref']}: the link is not https")
    return sorted(set(bad))


# 4. One file per language

def one_language(o, lang):
    if isinstance(o, list):
        return [one_language(x, lang) for x in o]
    if not isinstance(o, dict):
        return o
    if o and set(o) <= set(LANGS):
        # The Arabic page has no translation of Arabic texts, so there the rest is dropped.
        pick = lang if o.get(lang) else None if lang == "ar" and "ar" not in o else "en" if o.get("en") else next(iter(o))
        return {pick: o[pick]} if pick else {}
    return {k: one_language(v, lang) for k, v in o.items() if k not in UNUSED and v not in (None, [], {})}


def split(d, lang):
    d = copy.deepcopy(d)
    pool, seen = [], {}

    def refs(list_):
        out = []
        for e in list_:
            e = {k: v for k, v in e.items() if k not in ("id", "link")}
            if e["kind"] == "quran":
                for k in ("text_ar", "meaning", "full_verse_languages"):
                    e.pop(k, None)  # the same text is in "ayat"
            x = one_language(e, lang)
            key = json.dumps(x, ensure_ascii=False, sort_keys=True)
            if key not in seen:
                seen[key] = len(pool)
                pool.append(x)
            out.append(seen[key])
        return out

    for o in [x for x in objects(d)]:
        if isinstance(o.get("evidence"), list):
            o["evidence"] = refs(o["evidence"])
    for x in d["leaves"]:
        x["evidence"] = refs([x["evidence"]])[0]
    for l in lessons(d):
        if l.get("note"):
            n = l["note"]
            l["note"] = {"text": {k: n[k] for k in LANGS}, **{k: n[k] for k in ("recite", "evidence") if k in n}}
        l["activities"] = [a for a in l["activities"] if a["type"] in ACTIVITIES]
    out = one_language({k: v for k, v in d.items()}, lang)
    out["evidence"] = pool
    return json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n"


def main():
    d = json.loads(SOURCE.read_text("utf-8"))
    correct(d)
    quran_en(d)
    bad = check(d)
    if bad:
        sys.exit("The content is not complete:\n  " + "\n  ".join(bad))
    old = []
    for lang in LANGS:
        path, text = ROOT / f"data/{lang}.json", split(d, lang)
        if "--check" not in sys.argv:
            path.write_text(text, "utf-8")
        elif not path.exists() or path.read_text("utf-8") != text:
            old.append(path.name)
    if old:
        sys.exit("Run python3 tools/build.py; out of date: " + ", ".join(old))
    print("The content is complete and the four files are up to date.")


if __name__ == "__main__":
    main()
