"""Offline tests. Run after npm run build from the repository root."""
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch, MagicMock
from urllib.error import HTTPError

from scripts import indexnow as ix


def xml(paths):
    return ("<urlset>" + "".join(f"<url><loc>{u}</loc></url>" for u in paths)
            + "</urlset>").encode()


class IndexNow(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.state = Path(tmp.name) / "state.json"
        self.pages = {ix.LOCATION: ix.KEY.encode(), ix.ROOT + "sitemap.xml": xml([ix.ROOT]),
                      ix.ROOT: b"<html>one</html>"}
        self.posts = []

    def fetch(self, url, data=None, missing=False):
        if data is not None:
            self.assertEqual(url, ix.API)
            self.posts.append(json.loads(data))
        elif missing:
            if url in self.pages:
                raise RuntimeError("Still live")
        else:
            return self.pages[url]

    def submit(self):
        return ix.run(True, self.state, self.fetch)

    def test_build_and_replay(self):
        def local(url, **kwargs):
            if url == ix.API:
                return self.fetch(url, **kwargs)
            self.assertTrue(url.startswith(ix.ROOT))
            return (Path("dist") / (url[len(ix.ROOT):] +
                    ("index.html" if url.endswith("/") else ""))).read_bytes()
        first = ix.run(True, self.state, local)
        self.assertEqual(len(first), len(list(Path("dist").rglob("index.html"))))
        self.assertEqual(ix.run(True, self.state, local), [])
        self.assertEqual(self.posts, [dict(host=ix.HOST, key=ix.KEY,
                                         keyLocation=ix.LOCATION, urlList=first)])

    @patch("scripts.indexnow.time.sleep")
    def test_stale_then_current(self, sleep):
        self.submit()
        self.posts.clear()
        new = [ix.ROOT + prefix + "cookies/" for prefix in ("", "fr/", "es/")]
        for url in new:
            self.pages[url] = b"<html>cookies</html>"
        expected = ix.manifest(new + [ix.ROOT])
        sleep.side_effect = lambda _: self.pages.update({
            ix.ROOT + "sitemap.xml": xml([ix.ROOT] + new)})
        for _ in range(2):
            ix.run(True, self.state, self.fetch, expected=expected)
        sleep.assert_called_once_with(10)
        self.assertEqual([p["urlList"] for p in self.posts], [sorted(new)])
        self.assertEqual(len(json.loads(self.state.read_text())), 4)

    @patch("scripts.indexnow.time.sleep")
    def test_same_count_wrong_routes(self, sleep):
        self.submit()
        self.posts.clear()
        original = self.state.read_bytes()
        with self.assertRaisesRegex(RuntimeError, "submission blocked"):
            ix.run(True, self.state, self.fetch, expected=ix.manifest([ix.ROOT + "other/"]))
        self.assertEqual(sleep.call_count, 12)
        self.assertEqual(self.posts, [])
        self.assertEqual(self.state.read_bytes(), original)

    def test_deltas(self):
        old, new = ix.ROOT + "old/", ix.ROOT + "new/"
        self.pages[old] = b"<html>old</html>"
        self.pages[ix.ROOT+"sitemap.xml"] = xml([old, ix.ROOT])
        self.submit()
        self.pages[ix.ROOT+"sitemap.xml"] = xml([new, ix.ROOT])
        self.pages[new] = self.pages[ix.ROOT] = b"<html>new</html>"
        with self.assertRaises(RuntimeError):
            self.submit()
        del self.pages[old]
        self.assertEqual(self.submit(), sorted([ix.ROOT, new, old]))
        self.assertEqual(len(self.posts), 2)

    def test_no_submission(self):
        ix.run(False, self.state, self.fetch)
        self.pages[ix.LOCATION] = b"wrong"
        with self.assertRaises(ValueError):
            self.submit()
        self.assertFalse(self.posts or self.state.exists())

    def test_invalid_urls(self):
        for urls in ([], [ix.ROOT]*2, ["https://preview.pages.dev/"],
                     [ix.ROOT+"../"], [ix.ROOT+"?email=test"], ["http://"+ix.HOST+"/"]):
            with self.assertRaises(ValueError):
                ix.urls_from(xml(urls))

    def test_unchanged_assets(self):
        html = b'<html><script src="/_astro/app.abc.js"></script></html>'
        self.assertEqual(ix.fingerprint(html), ix.fingerprint(html.replace(b"abc", b"xyz")))

    def test_failed_submission_keeps_state(self):
        self.submit()
        previous = self.state.read_bytes()
        self.pages[ix.ROOT] = b"<html>two</html>"
        def reject(url, **kw):
            if url == ix.API:
                raise TimeoutError()
            return self.fetch(url, **kw)
        with self.assertRaises(TimeoutError):
            ix.run(True, self.state, reject)
        self.assertEqual(previous, self.state.read_bytes())

    @patch("scripts.indexnow.time.sleep")
    @patch("scripts.indexnow.urllib.request.build_opener")
    def test_http(self, build, sleep):
        send = build.return_value.open
        def error(code):
            return HTTPError(ix.API, code, "test", {"Retry-After": "5"}, None)
        for code in (200, 202):
            ok = MagicMock()
            ok.__enter__.return_value.status = code
            send.side_effect = [error(429), error(503), ok]
            ix.request(ix.API, b"{}")
            sleep.assert_called_with(5)
        for code in (301, 400, 403, 422):
            send.side_effect = [error(code)]
            with self.assertRaises(HTTPError):
                ix.request(ix.API, b"{}")
        for code in (404, 410):
            send.side_effect = [error(code)]
            ix.request(ix.ROOT, missing=True)
        send.side_effect = [error(500)] * 4
        with self.assertRaises(HTTPError):
            ix.request(ix.API, b"{}")
