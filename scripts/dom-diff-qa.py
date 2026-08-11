#!/usr/bin/env python3
"""DOM-diff QA: prove each ported Next page is structurally identical to its
static _HTML source. Compares the <main> region's tag/class skeleton, text
nodes, and image srcs. Drops <script>/<style> on both sides.

Repo-local copy: both markers are "</main>" because in this build the global
footer lives OUTSIDE <main> on both the source and the Next render (MapAndFooter
is rendered after <main> in layout.tsx).

Usage:  python3 scripts/dom-diff-qa.py <dev-port> <route1=name1> <route2=name2> ...
  (route = live Next path; name = _HTML/<name>.html source)
"""
import sys, re, html, urllib.request
from html.parser import HTMLParser

class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.skip=0; s.tags=[]; s.text=[]; s.imgs=[]
    def _rec(s,t,a):
        d=dict(a)
        if t in("img","source"):
            s.imgs.append(re.sub(r'^/','', d.get("src") or d.get("srcset") or ""))
        s.tags.append(f"{t}.{d.get('class','')}")
    def handle_starttag(s,t,a):
        if t in("script","style"): s.skip+=1; return
        if not s.skip: s._rec(t,a)
    def handle_startendtag(s,t,a):
        if t not in("script","style") and not s.skip: s._rec(t,a)
    def handle_endtag(s,t):
        if t in("script","style") and s.skip: s.skip-=1
    def handle_data(s,d):
        if s.skip: return
        x=re.sub(r'\s+',' ',html.unescape(d)).strip()
        if x: s.text.append(x)

def parse(s): p=P(); p.feed(s); return p

def static_main(name):
    h=open(f"_HTML/{name}.html",encoding="utf-8").read()
    st=re.search(r'<main id="main-content"[^>]*>',h).end()
    return h[st:h.find("</main>",st)]

def next_main(port,route):
    url=f"http://localhost:{port}/" + ("" if route=="/" else route)
    h=urllib.request.urlopen(url,timeout=30).read().decode()
    st=h.find('>',h.find('<main id="main-content"'))+1
    return h[st:h.find("</main>",st)]

def main():
    port=sys.argv[1]; pairs=[p.split("=") for p in sys.argv[2:]]
    allok=True
    import difflib
    for route,name in pairs:
        a=parse(static_main(name)); b=parse(next_main(port,route))
        sk,tx,im = a.tags==b.tags, a.text==b.text, a.imgs==b.imgs
        ok=sk and tx and im; allok=allok and ok
        print(f"{'✓' if ok else '✗'} {route:<24} tags {len(a.tags)}/{len(b.tags)} {'OK' if sk else 'DIFF'} | text {len(a.text)}/{len(b.text)} {'OK' if tx else 'DIFF'} | imgs {len(a.imgs)}/{len(b.imgs)} {'OK' if im else 'DIFF'}")
        if not sk:
            for l in [x for x in difflib.unified_diff(a.tags,b.tags,lineterm='') if x[:1] in '+-' and x[:3] not in('---','+++')][:8]: print("    skel:",l)
        if not tx:
            for l in [x for x in difflib.unified_diff(a.text,b.text,lineterm='') if x[:1] in '+-' and x[:3] not in('---','+++')][:8]: print("    text:",l)
        if not im:
            print("    imgs only-static:",sorted(set(a.imgs)-set(b.imgs))[:5]," only-next:",sorted(set(b.imgs)-set(a.imgs))[:5])
    print("\nALL PAGES IDENTICAL:", allok)
    sys.exit(0 if allok else 1)

if __name__=="__main__": main()
