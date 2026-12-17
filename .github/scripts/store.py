"""Aggiorna la vetrina (store/latest.json) e i pulsanti di download (downloads.json) da una Release.

Release con tag `theme-*` o `bots-*`  -> vetrina nell'app e banner:
    titolo della release = nome del prodotto
    prima riga del testo = descrizione breve
    riga `ko-fi: https://ko-fi.com/...` = link al prodotto (opzionale)
    primo file immagine allegato = banner (webp/png/jpg, max 2 MB)
Release con tag `v*`                  -> pulsanti di download (exe, AppImage, deb, apk) con SHA256.
Una release eliminata o non pubblicata svuota la voce corrispondente.
"""
import hashlib, json, os, re, urllib.request
from pathlib import Path

ev = json.load(open(os.environ["GITHUB_EVENT_PATH"]))
rel, action = ev["release"], ev["action"]
tag = rel["tag_name"]
live = action in ("published", "edited", "released") and not rel.get("draft")
KOFI = "https://ko-fi.com/daxlia"
IMG = re.compile(r"\.(webp|png|jpe?g)$", re.I)
SAFE = re.compile(r"^[a-z0-9._-]+$")


def fetch(url, limit):
    with urllib.request.urlopen(url, timeout=120) as r:
        data = r.read(limit + 1)
    if len(data) > limit:
        raise SystemExit(f"file troppo grande: {url}")
    return data


def sha256_stream(url):
    h = hashlib.sha256()
    with urllib.request.urlopen(url, timeout=600) as r:
        while chunk := r.read(1 << 20):
            h.update(chunk)
    return h.hexdigest()


def store(kind):
    p = Path("store/latest.json")
    data = json.loads(p.read_text()) if p.exists() else {}
    for old in Path("store").glob(f"{kind}-*"):
        old.unlink()
    item = {"name": "", "tagline": "", "url": KOFI, "image": ""}
    if live:
        lines = [l.strip() for l in (rel.get("body") or "").splitlines() if l.strip()]
        url = next((l.split(":", 1)[1].strip() for l in lines if l.lower().startswith("ko-fi:")), KOFI)
        if not url.startswith("https://ko-fi.com/"):
            url = KOFI
        tagline = next((l for l in lines if not l.lower().startswith("ko-fi:")), "")
        item.update(name=rel["name"] or tag, tagline=tagline[:200], url=url)
        asset = next((a for a in rel["assets"] if IMG.search(a["name"])), None)
        if asset:
            ext = asset["name"].rsplit(".", 1)[1].lower()
            fname = re.sub(r"[^a-z0-9._-]", "-", f"{tag}.{ext}".lower())
            assert SAFE.match(fname)
            Path("store", fname).write_bytes(fetch(asset["browser_download_url"], 2 * 1024 * 1024))
            item["image"] = fname
    data["theme" if kind == "theme" else "bots"] = item
    p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")


def downloads():
    p = Path("downloads.json")
    data = json.loads(p.read_text())
    if not live or rel.get("prerelease"):
        return
    data["version"] = tag.lstrip("v")
    rules = {"windows": r"setup.*\.exe$|\.exe$", "linux-appimage": r"\.AppImage$", "linux-deb": r"\.deb$", "android": r"\.apk$"}
    for it in data["items"]:
        a = next((x for x in rel["assets"] if re.search(rules[it["id"]], x["name"], re.I)), None)
        if not a:
            continue
        digest = (a.get("digest") or "").removeprefix("sha256:")
        it.update(file=a["name"], url=a["browser_download_url"], size=a["size"], sha256=digest or sha256_stream(a["browser_download_url"]))
    p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")


if tag.startswith("theme-"):
    store("theme")
elif tag.startswith("bots-"):
    store("bots")
elif re.match(r"^v\d", tag):
    downloads()
