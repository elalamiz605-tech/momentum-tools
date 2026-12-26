"""Notify IndexNow only after the production deployment is available."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import re
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HOST = "tools.momentum-habits.com"
ROOT = f"https://{HOST}/"
STATE = Path(".indexnow.json")


def fetch(url, expected=None):
    for attempt in range(5):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "MomentumTools/1.0 (+https://tools.momentum-habits.com/)"})
            with urllib.request.urlopen(request, timeout=15) as response:
                data = response.read()
                if response.status == 200 and (expected is None or data.strip() == expected):
                    return data
        except OSError as exc:
            print(f"::warning::Fetch {url} failed {exc}", flush=True)
            if attempt == 4:
                raise
        time.sleep(5)
    raise RuntimeError(f"Unexpected production response for {url}")


def valid(url):
    return url.startswith(ROOT) and re.fullmatch(r"([a-z0-9-]+/)*", url[len(ROOT):])


def changes(previous, current):
    return sorted(url for url in previous.keys() | current.keys()
                  if previous.get(url) != current.get(url) and valid(url))


def main():
    keyfile, = Path("public").glob("????????????????????????????????.txt")
    key = keyfile.stem
    assert re.fullmatch("[a-f0-9]{32}", key)
    location = ROOT + keyfile.name
    fetch(location, key.encode())
    sitemap = ET.fromstring(fetch(ROOT + "sitemap.xml"))
    urls = [node.text for node in sitemap.findall("{*}url/{*}loc")]
    if not urls or not all(map(valid, urls)):
        raise ValueError("Invalid production sitemap")
    previous = json.loads(STATE.read_text()) if STATE.exists() else {}
    current = {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        pages = pool.map(fetch, urls)
    for url, html in zip(urls, pages):
        # Ignore asset fingerprints in script and stylesheet links.
        normalized = re.sub(rb'/_astro/[^" ]+?\.(js|css)"', rb'/_astro/\1"', html)
        current[url] = hashlib.sha256(normalized).hexdigest()
    batch = changes(previous, current)
    print(f"::notice::Key verified. Sitemap: {len(current)} URLs. Changes: {len(batch)}", flush=True)
    if batch:
        body = dict(host=HOST, key=key, keyLocation=location, urlList=batch)
        request = urllib.request.Request("https://api.indexnow.org/indexnow",
            data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(request, timeout=30) as response:
            print(f"::notice::IndexNow HTTP {response.status}")
            if response.status not in (200, 202):
                raise RuntimeError("Submission not accepted")
    STATE.write_text(json.dumps(current))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"::error::{exc}")
        raise
