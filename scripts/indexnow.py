"""IndexNow for the official Momentum Tools production site only."""
from concurrent.futures import ThreadPoolExecutor
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

HOST = "tools.momentum-habits.com"
ROOT = f"https://{HOST}/"
KEY = "997e952cf4e247628a54528d5ed2631c"
LOCATION = ROOT + KEY + ".txt"
API = "https://api.indexnow.org/indexnow"
STATE = Path(".indexnow.json")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def request(url, data=None, missing=False):
    """Never follow redirects. Retry transient HTTP failures with bounded backoff."""
    headers = {"User-Agent": "MomentumTools/1.0 (+" + ROOT + ")"}
    if data is None:
        headers["Cache-Control"] = "no-cache"
    if data is not None:
        headers["Content-Type"] = "application/json; charset=utf-8"
    req = urllib.request.Request(url, data=data, headers=headers)
    opener = urllib.request.build_opener(NoRedirect)
    for attempt in range(4):
        delay = 2 ** (attempt + 1)
        try:
            with opener.open(req, timeout=20) as res:
                if missing:
                    raise RuntimeError(f"Removed URL still live: {url}")
                if data is not None and res.status in (200, 202):
                    print(f"IndexNow HTTP {res.status}", flush=True)
                    return
                if data is None and res.status == 200:
                    return res.read()
                raise RuntimeError(f"Unexpected HTTP {res.status} for {url}")
        except urllib.error.HTTPError as error:
            if missing and error.code in (404, 410):
                return
            transient = error.code in (408, 429, 500, 502, 503, 504)
            if data is None and not missing and error.code == 404:
                transient = True  # Cloudflare propagation
            if not transient or attempt == 3:
                raise
            retry = error.headers.get("Retry-After")
            if retry:
                if not retry.isdigit() or int(retry) > 60:
                    raise  # Leave long waits or HTTP dates to a later run.
                delay = max(delay, int(retry))
        except OSError:
            # A POST timeout may mean the server already received the batch.
            if data is not None or attempt == 3:
                raise
        print(f"Retrying {url} in {delay}s", flush=True)
        time.sleep(delay)


def valid(url):
    return (isinstance(url, str) and url.startswith(ROOT)
            and re.fullmatch(r"([a-z0-9-]+/)*", url[len(ROOT):]) is not None)


def urls_from(xml):
    tree = ET.fromstring(xml)
    nodes = tree.findall("{*}url")
    urls = [node.findtext("{*}loc") for node in nodes]
    if (tree.tag.split("}")[-1] != "urlset" or not urls or len(nodes) != len(tree)
            or any(len(n.findall("{*}loc")) != 1 for n in nodes)
            or not all(map(valid, urls)) or len(urls) != len(set(urls))):
        raise ValueError("Invalid, empty, duplicate or non-production sitemap")
    return urls


def fingerprint(html):
    if b"<html" not in html.lower() or b"</html>" not in html.lower():
        raise ValueError("Incomplete HTML response")
    # Ignore changes to asset hashes, not changes to page markup or metadata.
    normalized = re.sub(rb'/_astro/[^" ]+?\.(js|css)"', rb'/_astro/\1"', html)
    return hashlib.sha256(normalized).hexdigest()


def manifest(urls):
    digest = hashlib.sha256("\n".join(sorted(urls)).encode()).hexdigest()
    return f"{len(urls)}-{digest}"


def production_urls(fetch, expected):
    for attempt in range(13):
        urls = urls_from(fetch(ROOT + "sitemap.xml"))
        if expected is None or manifest(urls) == expected:
            return urls
        print(f"Sitemap mismatch: got {manifest(urls)}, expected {expected}", flush=True)
        if attempt < 12:
            time.sleep(10)
    raise RuntimeError("Production sitemap still differs from build, submission blocked")


def run(submit=False, state=STATE, fetch=request, before_post=None, expected=None):
    if fetch(LOCATION).strip() != KEY.encode():
        raise ValueError("Production key mismatch")
    urls = production_urls(fetch, expected)
    previous = json.loads(state.read_text()) if state.exists() else {}
    if not isinstance(previous, dict) or not all(
        valid(u) and isinstance(v, str) and re.fullmatch("[0-9a-f]{64}", v)
        for u, v in previous.items()
    ) or (state.exists() and not previous):
        raise ValueError("Invalid IndexNow state")
    with ThreadPoolExecutor(max_workers=4) as pool:
        current = dict(zip(urls, map(fingerprint, pool.map(fetch, urls))))
    removed = previous.keys() - current.keys()
    for url in sorted(removed):
        fetch(url, missing=True)
    changed = {url for url in current if previous.get(url) != current[url]}
    batch = sorted(changed | removed)
    print(f"Sitemap {len(urls)}, new {len(current.keys()-previous.keys())}, "
          f"modified {len(changed & previous.keys())}, removed {len(removed)}")
    if len(batch) > 10000:
        raise ValueError("IndexNow request limit exceeded")
    if batch and submit:
        if before_post:
            before_post()
        body = dict(host=HOST, key=KEY, keyLocation=LOCATION, urlList=batch)
        fetch(API, data=json.dumps(body).encode())
        temp = state.with_suffix(".tmp")
        temp.write_text(json.dumps(current, sort_keys=True))
        temp.replace(state)
    return batch


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--submit", action="store_true", help="Production Actions only")
    args = parser.parse_args()
    if args.submit and (os.getenv("GITHUB_REF") != "refs/heads/main"
                        or os.getenv("GITHUB_ACTIONS") != "true"
                        or os.getenv("GITHUB_REPOSITORY") != "elalamiz605-tech/momentum-tools"):
        parser.error("Submission requires the official main workflow")
    import subprocess

    def check_head():
        head = subprocess.check_output(
            ["git", "ls-remote", "--exit-code", "origin", "refs/heads/main"], text=True
        ).split()[0]
        if head != os.environ["GITHUB_SHA"]:
            raise RuntimeError("Superseded deployment, skipping submission")

    expected = os.getenv("EXPECTED_SITEMAP")
    if args.submit and (not expected or not STATE.is_file()):
        parser.error("Submission requires a build manifest and previous IndexNow state")
    run(args.submit, before_post=check_head, expected=expected)
