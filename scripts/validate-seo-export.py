#!/usr/bin/env python3
"""Validate the exported, canonical HTML routes and internal page links."""

import argparse
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
ORIGIN = "https://gochinadesk.com"
LANGS = ("en", "zh", "ja", "ko")
HREFLANGS = ("en", "ja", "ko", "zh-Hans", "x-default")
SAMPLES = ("/en", "/zh", "/ja/visa", "/ko/money",
           "/en/guides/240-hour-transit", "/zh/tools/visa-checker",
           "/ja/cities/beijing", "/ko/food", "/en/tools/china-metro-maps",
           "/en/guides/alipay-wechat-pay")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.in_title = False
        self.canonical = []
        self.hreflang = {}
        self.robots = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "link":
            rel = (a.get("rel") or "").lower()
            if rel == "canonical":
                self.canonical.append(a.get("href", ""))
            if rel == "alternate" and a.get("hreflang"):
                self.hreflang[a["hreflang"]] = a.get("href", "")
        if tag == "meta" and (a.get("name") or "").lower() in ("robots", "googlebot"):
            self.robots.append(a.get("content", ""))
        if tag in ("a", "area") and a.get("href"):
            self.links.append(a["href"])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def path_for_html(file):
    relative = file.relative_to(OUT).as_posix()
    return "/" + relative[:-5]


def redirect_rules():
    file = OUT / "_redirects"
    if not file.exists():
        file = ROOT / "public/_redirects"
    rules = []
    for line in file.read_text().splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[0].startswith("/"):
            pattern = re.escape(parts[0]).replace(r"\*", ".*")
            rules.append((parts[0], re.compile("^" + pattern + "$"), parts[1], parts[2]))
    return rules


def redirect_for(path, rules):
    return next(((source, target, code) for source, pattern, target, code in rules
                 if pattern.fullmatch(path)), None)


def expected_hreflang(path):
    rest = path.split("/", 2)
    suffix = "/" + rest[2] if len(rest) > 2 else ""
    return {"en": ORIGIN + "/en" + suffix,
            "ja": ORIGIN + "/ja" + suffix,
            "ko": ORIGIN + "/ko" + suffix,
            "zh-Hans": ORIGIN + "/zh" + suffix,
            "x-default": ORIGIN + "/en" + suffix}


def audit():
    pages = {}
    for file in OUT.rglob("*.html"):
        if (file.name.startswith("._") or file.name == "404.html"
                or re.fullmatch(r"(?:yandex|google|BingSiteAuth)[^/]*\.html", file.name, re.I)):
            continue
        path = path_for_html(file)
        parser = PageParser()
        parser.feed(file.read_text(encoding="utf-8"))
        pages[path] = parser
    rules = redirect_rules()
    tree = ET.parse(OUT / "sitemap.xml")
    sitemap = [node.text for node in tree.findall(".//{*}loc") if node.text and node.tag.endswith("loc")]
    # The sitemap also contains hreflang alternate <xhtml:link> nodes, which are not <loc>.
    issues = []
    counts = Counter()
    sitemap_paths = []
    for url in sitemap:
        u = urlsplit(url)
        path = unquote(u.path)
        sitemap_paths.append(path)
        if u.scheme + "://" + u.netloc != ORIGIN or u.query or u.fragment or path.endswith("/"):
            issues.append({"kind": "sitemap_url", "url": url})
        page = pages.get(path)
        if not page:
            issues.append({"kind": "sitemap_missing_html", "url": url})
            continue
        if redirect_for(path, rules):
            issues.append({"kind": "sitemap_redirect", "url": url})
        if page.canonical != [url]:
            issues.append({"kind": "sitemap_canonical", "url": url, "actual": page.canonical})
        if any("noindex" in r.lower() for r in page.robots):
            issues.append({"kind": "sitemap_noindex", "url": url, "robots": page.robots})
    for path, number in Counter(sitemap_paths).items():
        if number > 1:
            issues.append({"kind": "sitemap_duplicate", "path": path, "count": number})

    for path, page in pages.items():
        if path.split("/")[1] not in LANGS:
            issues.append({"kind": "unprefixed_html", "path": path})
            continue
        if redirect_for(path, rules):
            issues.append({"kind": "exported_redirect_source", "path": path})
        indexable = not any("noindex" in r.lower() for r in page.robots)
        if indexable and path not in sitemap_paths:
            issues.append({"kind": "indexable_missing_sitemap", "path": path})
        if page.canonical != [ORIGIN + path]:
            issues.append({"kind": "canonical", "path": path, "actual": page.canonical})
        expected = expected_hreflang(path)
        if page.hreflang != expected:
            issues.append({"kind": "hreflang", "path": path, "actual": page.hreflang})
        if not page.robots:
            issues.append({"kind": "missing_robots", "path": path})
        for raw in page.links:
            u = urlsplit(raw)
            if u.scheme and u.scheme not in ("http", "https"):
                continue
            if u.netloc and u.netloc not in ("gochinadesk.com", "www.gochinadesk.com"):
                continue
            if not u.path and not u.netloc:
                continue
            target = unquote(u.path)
            if not target.startswith("/"):
                continue
            # Static assets and downloadable files are not HTML page routes.
            if re.search(r"\.[a-zA-Z0-9]{2,8}$", target):
                continue
            counts["internal_links"] += 1
            reason = None
            if redirect_for(target, rules):
                reason = "redirect"
            elif target.endswith("/"):
                reason = "trailing_slash"
            elif target not in pages:
                reason = "missing_html"
            if reason:
                issues.append({"kind": "bad_link", "from": path, "to": target,
                               "raw": raw, "reason": reason})
    # Check link-like literals in source too, including references hidden behind UI state.
    source_refs = 0
    patterns = (
        re.compile(r'\bhref\s*\(\s*[^,]+,\s*["\'](/[^"\']*)["\']'),
        re.compile(r'\bhref\s*=\s*["\'](/[^"\']*)["\']'),
        re.compile(r'\bhref\s*:\s*["\'](/[^"\']*)["\']'),
        re.compile(r'\bpath\s*:\s*["\'](/[^"\']*)["\']'),
        re.compile(r'\]\((/[^\s)]+)\)'),
    )
    source_root = ROOT / "src"
    for file in source_root.rglob("*"):
        if not file.is_file() or file.name.startswith("._") or file.suffix not in (".ts", ".tsx", ".md", ".mdx"):
            continue
        body = file.read_text(encoding="utf-8")
        for pattern in patterns:
            for match in pattern.finditer(body):
                raw = match.group(1)
                path = unquote(urlsplit(raw).path)
                if path == "/" and pattern is patterns[3]:
                    continue  # Breadcrumb path, expanded by href()/absUrl().
                if re.search(r"\.[a-zA-Z0-9]{2,8}$", path):
                    continue
                source_refs += 1
                direct = pattern in (patterns[1], patterns[2], patterns[4])
                valid = path in pages if direct else (path in pages or any("/" + l + path in pages for l in LANGS))
                if (not valid or (path != "/" and path.endswith("/"))
                        or (direct and redirect_for(path, rules))):
                    issues.append({"kind": "bad_source_ref", "file": str(file.relative_to(ROOT)),
                                   "line": body.count("\n", 0, match.start()) + 1, "path": path})
    for file in (source_root / "data").rglob("*.ts"):
        if file.name.startswith("._"):
            continue
        body = file.read_text(encoding="utf-8")
        for match in re.finditer(r'\brelated\s*:\s*\[([^\]]+)\]', body):
            for slug in re.findall(r'["\']([^"\']+)["\']', match.group(1)):
                source_refs += 1
                if "/en/guides/" + slug not in pages:
                    issues.append({"kind": "bad_related_slug", "file": str(file.relative_to(ROOT)), "slug": slug})
    for source, _, target, code in rules:
        if "*" in source:
            issues.append({"kind": "wildcard_redirect", "source": source})
        elif ":" not in target and target not in pages:
            issues.append({"kind": "redirect_missing_target", "source": source, "target": target})
        elif ":" not in target and redirect_for(target, rules):
            issues.append({"kind": "redirect_chain", "source": source, "target": target})
    samples = []
    for path in SAMPLES:
        page = pages.get(path)
        samples.append({"path": path, "html_200": bool(page),
                        "title": page.title if page else "",
                        "canonical": page.canonical if page else [],
                        "hreflang_complete": page.hreflang == expected_hreflang(path) if page else False,
                        "robots": page.robots if page else []})
    return {"html_pages": len(pages), "sitemap_urls": len(sitemap), "source_refs": source_refs,
            "redirect_rules": len(rules), "internal_links": counts["internal_links"],
            "issue_counts": dict(Counter(x["kind"] for x in issues)),
            "issues": issues, "samples": samples}


if __name__ == "__main__":
    argp = argparse.ArgumentParser()
    argp.add_argument("--json", action="store_true")
    args = argp.parse_args()
    result = audit()
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"HTML: {result['html_pages']}; sitemap: {result['sitemap_urls']}; "
              f"internal links: {result['internal_links']}; redirects: {result['redirect_rules']}")
        print("Issues:", result["issue_counts"])
        for issue in result["issues"][:100]:
            print(json.dumps(issue, ensure_ascii=False))
        print("Samples:")
        for sample in result["samples"]:
            print(json.dumps(sample, ensure_ascii=False))
    raise SystemExit(bool(result["issues"]))
