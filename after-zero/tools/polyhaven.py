#!/usr/bin/env python3
"""Download Poly Haven assets (CC0) for the Blender pipeline.

usage: polyhaven.py <dest_dir> <asset> [<asset> ...] [--res 1k] [--fmt blend|gltf]
HDRIs are fetched as .hdr; models/textures as .blend (with textures) by default.
"""
import json, os, sys, urllib.request

API = "https://api.polyhaven.com"
UA = {"User-Agent": "after-zero-pipeline/1.0"}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA)) as r:
        return r.read()


def fetch(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = get(url)
    with open(path + ".part", "wb") as f:
        f.write(data)
    os.replace(path + ".part", path)


def download(dest, asset, res="1k", fmt="blend"):
    files = json.loads(get(f"{API}/files/{asset}"))
    adir = os.path.join(dest, asset)
    if "hdri" in files:
        e = files["hdri"][res]["hdr"]
        fetch(e["url"], os.path.join(adir, f"{asset}_{res}.hdr"))
        return os.path.join(adir, f"{asset}_{res}.hdr")
    e = files[fmt][res][fmt]
    main = os.path.join(adir, os.path.basename(e["url"]))
    fetch(e["url"], main)
    for rel, inc in e.get("include", {}).items():
        fetch(inc["url"], os.path.join(adir, rel))
    return main


if __name__ == "__main__":
    args = sys.argv[1:]
    res, fmt = "1k", "blend"
    if "--res" in args:
        i = args.index("--res"); res = args[i + 1]; del args[i:i + 2]
    if "--fmt" in args:
        i = args.index("--fmt"); fmt = args[i + 1]; del args[i:i + 2]
    dest, assets = args[0], args[1:]
    for a in assets:
        print(a, "->", download(dest, a, res, fmt), flush=True)
