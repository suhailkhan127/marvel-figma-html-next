#!/usr/bin/env python3
"""Convert a bespoke Figma->HTML page into a Next.js App Router page.tsx.
Parser-based (NOT regex) for correctness.

Adapted from the Lincoln/tio-figma-step2 converter for the Marvel build: this
build has NO <main> element — page content sits between </header> and the shared
Visit-Us band / <footer> (both rendered globally by MapAndFooter). So we extract
everything between </header> and the first of the Visit band or the footer.

Usage:  python3 scripts/html2jsx.py <html-name> <route> <out-src-dir>
  e.g.  python3 scripts/html2jsx.py home home src/app          # -> src/app/page.tsx (root)
        python3 scripts/html2jsx.py inset treatments/invisalign src/app
"""
import sys, re, os, html as htmlmod
from html.parser import HTMLParser

HEADER_END_RE = r'</header>'

VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}

ATTR = {
    "class":"className","for":"htmlFor","srcset":"srcSet","tabindex":"tabIndex",
    "readonly":"readOnly","maxlength":"maxLength","minlength":"minLength",
    "autocomplete":"autoComplete","autofocus":"autoFocus","inputmode":"inputMode",
    "enterkeyhint":"enterKeyHint","spellcheck":"spellCheck","contenteditable":"contentEditable",
    "crossorigin":"crossOrigin","referrerpolicy":"referrerPolicy","allowfullscreen":"allowFullScreen",
    "novalidate":"noValidate","formnovalidate":"formNoValidate","colspan":"colSpan","rowspan":"rowSpan",
    "usemap":"useMap","accesskey":"accessKey","datetime":"dateTime","frameborder":"frameBorder",
    "marginwidth":"marginWidth","marginheight":"marginHeight","allowtransparency":"allowTransparency",
    "cellpadding":"cellPadding","cellspacing":"cellSpacing","srclang":"srcLang","enctype":"encType",
    "acceptcharset":"acceptCharset","autoplay":"autoPlay","playsinline":"playsInline",
    "fetchpriority":"fetchPriority",
    "stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin",
    "stroke-miterlimit":"strokeMiterlimit","stroke-dasharray":"strokeDasharray","stroke-dashoffset":"strokeDashoffset",
    "stroke-opacity":"strokeOpacity","fill-rule":"fillRule","clip-rule":"clipRule","clip-path":"clipPath",
    "fill-opacity":"fillOpacity","stop-color":"stopColor","stop-opacity":"stopOpacity",
    "text-anchor":"textAnchor","font-family":"fontFamily","font-size":"fontSize","font-weight":"fontWeight",
    "letter-spacing":"letterSpacing","color-interpolation-filters":"colorInterpolationFilters",
    "baseline-shift":"baselineShift","dominant-baseline":"dominantBaseline","vector-effect":"vectorEffect",
    "viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio","gradientunits":"gradientUnits",
    "gradienttransform":"gradientTransform","patternunits":"patternUnits","patterncontentunits":"patternContentUnits",
    "spreadmethod":"spreadMethod","clippathunits":"clipPathUnits","maskunits":"maskUnits",
    "maskcontentunits":"maskContentUnits","startoffset":"startOffset","textlength":"textLength",
    "lengthadjust":"lengthAdjust","stddeviation":"stdDeviation","xlink:href":"xlinkHref",
    "tablevalues":"tableValues","numoctaves":"numOctaves","basefrequency":"baseFrequency",
}
DEFAULT_RENAME = {"value":"defaultValue","checked":"defaultChecked"}
NUMERIC = {"tabIndex","maxLength","minLength","rowSpan","colSpan","size","span","start","cols","rows"}

IMG_URL_RE = re.compile(r'url\((["\']?)\.{0,2}/?images/')

def camel_css(p):
    p=p.strip()
    return p if p.startswith("--") else re.sub(r"-([a-z])", lambda m:m.group(1).upper(), p)

def jsstr(v): return '"'+v.replace('"','\\"')+'"'

def style_to_obj(s):
    out=[]
    for part in s.split(";"):
        if ":" not in part: continue
        k,v=part.split(":",1)
        v=IMG_URL_RE.sub(r'url(\1/images/', v.strip())  # images/ or ../images/ -> /images/
        out.append(f'{camel_css(k)}: {jsstr(v)}')
    return "{{ "+", ".join(out)+" }}"

class Conv(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out=[]; self.skip=0
    def _attrs(self, tag, attrs):
        s=""
        for k,v in attrs:
            kl=k.lower()
            if tag in ("input","textarea","select") and kl in DEFAULT_RENAME: kl=DEFAULT_RENAME[kl]
            elif kl in ATTR: kl=ATTR[kl]
            if v is None: s+=f" {kl}"
            elif kl=="style": s+=f" style={style_to_obj(v)}"
            elif kl in NUMERIC and v.strip().lstrip("-").isdigit(): s+=f" {kl}={{{int(v)}}}"
            else:
                if kl in ("src","srcSet","data-src") and v.startswith("images/"): v="/"+v
                s+=f" {kl}={jsstr(v)}"
        return s
    def handle_starttag(self, tag, attrs):
        if tag in ("script","style"): self.skip+=1; return
        if self.skip: return
        a=self._attrs(tag,attrs)
        self.out.append(f"<{tag}{a} />" if tag in VOID else f"<{tag}{a}>")
    def handle_startendtag(self, tag, attrs):
        if tag in ("script","style") or self.skip: return
        self.out.append(f"<{tag}{self._attrs(tag,attrs)} />")
    def handle_endtag(self, tag):
        if tag in ("script","style"):
            if self.skip: self.skip-=1
            return
        if self.skip or tag in VOID: return
        self.out.append(f"</{tag}>")
    def handle_data(self, data):
        if self.skip: return
        self.out.append(data.replace("{","&#123;").replace("}","&#125;"))
    def handle_comment(self, data): pass

def extract_main(html):
    m=re.search(HEADER_END_RE, html)
    start=m.end()
    ends=[i for i in (
        html.find('<!-- ===== VISIT', start),
        html.find('<section class="visit', start),
        html.find('<footer', start),
    ) if i!=-1]
    end=min(ends) if ends else len(html)
    return html[start:end]

def meta_of(html):
    t=re.search(r"<title>(.*?)</title>", html, re.S)
    title=htmlmod.unescape(re.sub(r"\s+"," ",(t.group(1) if t else "")).strip())
    d=re.search(r'<meta name="description" content="([^"]*)"', html)
    return title, htmlmod.unescape(d.group(1) if d else "")

def pascal(route): return "".join(w.capitalize() for w in re.split(r"[-/]",route) if w) or "Page"

def main():
    name, route, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
    html=open(f"_HTML/{name}.html",encoding="utf-8").read()
    c=Conv(); c.feed(extract_main(html)); jsx="".join(c.out).strip()
    title,desc=meta_of(html)
    if route in ("", ".", "home", "/"):
        outpath=f"{outdir}/page.tsx"; comp="HomePage"
    else:
        os.makedirs(f"{outdir}/{route}",exist_ok=True); outpath=f"{outdir}/{route}/page.tsx"; comp=pascal(route)+"Page"
    open(outpath,"w",encoding="utf-8").write(
f'''import type {{ Metadata }} from "next";

export const metadata: Metadata = {{
  title: {jsstr(title)},
  description: {jsstr(desc)},
}};

export default function {comp}() {{
  return (
    <>
      {jsx}
    </>
  );
}}
''')
    print(f"  wrote {outpath}  ({len(jsx)} chars) — {title}")

if __name__=="__main__": main()
