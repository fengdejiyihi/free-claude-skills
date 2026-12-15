#!/usr/bin/env python3
"""Download this Skill's showcase assets from AI Relay (standard library only).

Reads assets.json next to this script's parent folder, downloads every file that is
missing or has the wrong sha256 to its path inside the Skill folder, and checks each
sha256. Safe to run again: files already correct are skipped.

    python3 scripts/fetch_assets.py            # from the Skill folder
    python3 scripts/fetch_assets.py --check    # only report what is missing
"""
import hashlib, json, os, sys, tempfile, time, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(HERE) if os.path.basename(HERE) == "scripts" else HERE


def sha256_of(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def safe_target(rel):
    if not rel or rel.startswith(("/", ".")) or "\\" in rel or any(p in ("", ".", "..") or p.startswith(".") for p in rel.split("/")):
        raise SystemExit(f"assets.json: unsafe path {rel!r}")
    full = os.path.realpath(os.path.join(SKILL, rel))
    if not full.startswith(os.path.realpath(SKILL) + os.sep):
        raise SystemExit(f"assets.json: path escapes the Skill folder: {rel!r}")
    return full


def download(url, key, dest, want_sha, want_bytes):
    headers = {"User-Agent": "skill-fetch-assets/1"}
    if key:
        headers["Authorization"] = f"Bearer {key}"
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    for attempt in range(4):
        fd, tmp = tempfile.mkstemp(dir=os.path.dirname(dest), prefix=".part-")
        try:
            h = hashlib.sha256()
            n = 0
            with os.fdopen(fd, "wb") as out, urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=120) as r:
                for chunk in iter(lambda: r.read(1 << 20), b""):
                    out.write(chunk)
                    h.update(chunk)
                    n += len(chunk)
            if h.hexdigest() != want_sha or n != want_bytes:
                raise ValueError(f"sha256/size mismatch ({n} bytes)")
            os.replace(tmp, dest)
            return
        except urllib.error.HTTPError as e:
            os.path.exists(tmp) and os.remove(tmp)
            body = e.read().decode("utf-8", "replace")[:400]
            if e.code in (401, 402, 403, 404):
                raise SystemExit(f"{url}: HTTP {e.code}: {body}\nReinstall the Skill from AI Relay to get a fresh assets.json (the key is tied to your account).")
            if attempt == 3:
                raise SystemExit(f"{url}: HTTP {e.code}: {body}")
            time.sleep(int(e.headers.get("retry-after") or 2 ** attempt))
        except Exception as e:  # network hiccup or bad content: retry
            os.path.exists(tmp) and os.remove(tmp)
            if attempt == 3:
                raise SystemExit(f"{url}: {e}")
            time.sleep(2 ** attempt)


def main():
    check_only = "--check" in sys.argv
    path = os.path.join(SKILL, "assets.json")
    if not os.path.exists(path):
        print("No assets.json: nothing to fetch.")
        return
    with open(path, encoding="utf-8") as f:
        m = json.load(f)
    if m.get("bundled"):
        print("Assets are bundled in this folder.")
    key = m.get("key")
    base = (m.get("base_url") or "").rstrip("/")
    slug = m.get("skill") or os.path.basename(SKILL)
    todo = []
    for it in m.get("files", []):
        dest = safe_target(it["path"])
        if os.path.isfile(dest) and os.path.getsize(dest) == it["bytes"] and sha256_of(dest) == it["sha256"]:
            continue
        todo.append(it)
    total = sum(it["bytes"] for it in todo)
    print(f"{len(m.get('files', [])) - len(todo)} assets ok, {len(todo)} to download ({total / 1e6:.1f} MB).")
    if check_only:
        for it in todo:
            print("  missing:", it["path"])
        sys.exit(1 if todo else 0)
    for i, it in enumerate(todo, 1):
        url = it.get("url") or (f"{base}/skills/{slug}/assets/{it['sha256']}" if base else None)
        if not url:
            raise SystemExit("assets.json has no download URL. Install the Skill from AI Relay to get one.")
        print(f"[{i}/{len(todo)}] {it['path']}")
        download(url, key, safe_target(it["path"]), it["sha256"], it["bytes"])
    print("All assets present and verified.")


if __name__ == "__main__":
    main()
