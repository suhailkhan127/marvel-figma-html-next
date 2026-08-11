#!/usr/bin/env node
/**
 * Node port of scripts/html2jsx.py (this machine has no Python). Same behaviour:
 * convert a Marvel Figma->HTML page into a Next.js App Router page.tsx.
 * Extracts content between </header> and the shared Visit-Us band / <footer>
 * (both rendered globally by MapAndFooter), converts HTML->JSX.
 *
 * Usage:  node scripts/html2jsx.mjs <html-name> <route> [out-src-dir=src/app]
 *   e.g.  node scripts/html2jsx.mjs home home
 *         node scripts/html2jsx.mjs inset treatments/invisalign
 */
import fs from "node:fs";
import path from "node:path";

const VOID = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
const ATTR = {
  "class":"className","for":"htmlFor","srcset":"srcSet","tabindex":"tabIndex","readonly":"readOnly",
  "maxlength":"maxLength","minlength":"minLength","autocomplete":"autoComplete","autofocus":"autoFocus",
  "inputmode":"inputMode","enterkeyhint":"enterKeyHint","spellcheck":"spellCheck","contenteditable":"contentEditable",
  "crossorigin":"crossOrigin","referrerpolicy":"referrerPolicy","allowfullscreen":"allowFullScreen",
  "novalidate":"noValidate","formnovalidate":"formNoValidate","colspan":"colSpan","rowspan":"rowSpan",
  "usemap":"useMap","accesskey":"accessKey","datetime":"dateTime","frameborder":"frameBorder",
  "cellpadding":"cellPadding","cellspacing":"cellSpacing","enctype":"encType","autoplay":"autoPlay",
  "playsinline":"playsInline","fetchpriority":"fetchPriority","maxlength":"maxLength",
  "stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin",
  "stroke-miterlimit":"strokeMiterlimit","stroke-dasharray":"strokeDasharray","stroke-dashoffset":"strokeDashoffset",
  "stroke-opacity":"strokeOpacity","fill-rule":"fillRule","clip-rule":"clipRule","clip-path":"clipPath",
  "fill-opacity":"fillOpacity","stop-color":"stopColor","stop-opacity":"stopOpacity","text-anchor":"textAnchor",
  "viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio","gradientunits":"gradientUnits",
  "gradienttransform":"gradientTransform","xlink:href":"xlinkHref",
};
const DEFAULT_RENAME = { value:"defaultValue", checked:"defaultChecked" };
// Stage-1 .html links -> Next routes (see SITEMAP.md). inset = generic treatment page.
const HREF_MAP = {
  "home.html":"/", "index.html":"/",
  "booking.html":"/book-a-consultation",
  "inset.html":"/treatments",
  "costs.html":"/cost",
  "contact.html":"/contact-us",
  "location.html":"/contact-us/gordon",
  "meet-team.html":"/about-us/meet-our-team",
  "patient-form.html":"/new-patients/patient-form",
  "dentist-referral.html":"/dentist-referrals",
  "blog.html":"/about-us/blog",
  "blog-details.html":"/about-us/blog",
  "thank-you.html":"/thank-you",
};
function rewriteHref(v){
  if(!v || v.startsWith("#") || v.startsWith("tel:") || v.startsWith("mailto:") || v.startsWith("http")) return v;
  const hi=v.indexOf("#"); const file=hi===-1?v:v.slice(0,hi); const hash=hi===-1?"":v.slice(hi);
  if(file in HREF_MAP) return HREF_MAP[file]==="/" && hash ? "/"+hash : HREF_MAP[file]+hash;
  return v;
}
const NUMERIC = new Set(["tabIndex","maxLength","minLength","rowSpan","colSpan","size","span","start","cols","rows"]);
// Boolean attributes — emit bare (JSX bare attr = true); React types reject string values.
const BOOL = new Set(["required","checked","defaultChecked","disabled","selected","readOnly","multiple",
  "autoFocus","autoPlay","controls","loop","muted","playsInline","open","noValidate","hidden","reversed",
  "allowFullScreen","default","itemScope"]);
const IMG_URL_RE = /url\((["']?)\.{0,2}\/?images\//g;

const ENT = { amp:"&", lt:"<", gt:">", quot:'"', apos:"'", nbsp:" ", reg:"®", copy:"©", trade:"™",
  times:"×", mdash:"—", ndash:"–", hellip:"…", rsquo:"’", lsquo:"‘", rdquo:"”", ldquo:"“",
  deg:"°", eacute:"é", middot:"·", bull:"•" };
function decodeEntities(s){
  return s.replace(/&#x([0-9a-fA-F]+);/g,(_,h)=>String.fromCodePoint(parseInt(h,16)))
          .replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(parseInt(d,10)))
          .replace(/&([a-zA-Z]+);/g,(m,n)=> (n in ENT ? ENT[n] : m));
}
const camelCss = p => (p=p.trim(), p.startsWith("--") ? p : p.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()));
const jsstr = v => '"'+String(v).replace(/"/g,'\\"')+'"';
function styleToObj(s){
  const out=[];
  for(const part of s.split(";")){
    if(!part.includes(":")) continue;
    const i=part.indexOf(":"); let k=part.slice(0,i), v=part.slice(i+1).trim();
    v=v.replace(IMG_URL_RE,"url($1/images/");
    out.push(`${camelCss(k)}: ${jsstr(v)}`);
  }
  return "{{ "+out.join(", ")+" }}";
}
function parseAttrs(str, tag){
  // tokenize name(=value)? pairs
  const re=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(\s*=\s*("([^"]*)"|'([^']*)'|[^\s"'>]+))?/g;
  let m, s="";
  while((m=re.exec(str))){
    let name=m[1]; if(!name) continue;
    let hasVal=m[2]!==undefined;
    let val = m[4]!==undefined ? m[4] : (m[5]!==undefined ? m[5] : (hasVal ? m[3].trim() : null));
    let kl=name.toLowerCase();
    if(["input","textarea","select"].includes(tag) && kl in DEFAULT_RENAME) kl=DEFAULT_RENAME[kl];
    else if(kl in ATTR) kl=ATTR[kl];
    if(BOOL.has(kl)){ s+=` ${kl}`; continue; }
    if(val===null){ s+=` ${kl}`; continue; }
    if(kl==="style"){ s+=` style=${styleToObj(val)}`; continue; }
    if(NUMERIC.has(kl) && /^-?\d+$/.test(val.trim())){ s+=` ${kl}={${parseInt(val,10)}}`; continue; }
    if(["src","srcSet","data-src"].includes(kl) && val.startsWith("images/")) val="/"+val;
    if(kl==="href") val=rewriteHref(val);
    s+=` ${kl}=${jsstr(decodeEntities(val))}`;
  }
  return s;
}
function convert(html){
  const out=[]; let i=0, skip=0;
  while(i<html.length){
    const lt=html.indexOf("<", i);
    if(lt===-1){ pushText(html.slice(i)); break; }
    if(lt>i) pushText(html.slice(i, lt));
    if(html.startsWith("<!--", lt)){ const e=html.indexOf("-->", lt); i=(e===-1?html.length:e+3); continue; }
    const gt=html.indexOf(">", lt);
    if(gt===-1){ pushText(html.slice(lt)); break; }
    let raw=html.slice(lt+1, gt).trim();
    i=gt+1;
    if(raw.startsWith("/")){ // end tag
      const tag=raw.slice(1).trim().toLowerCase();
      if(tag==="script"||tag==="style"){ if(skip) skip--; continue; }
      if(skip||VOID.has(tag)) continue;
      out.push(`</${tag}>`); continue;
    }
    let selfClose=raw.endsWith("/"); if(selfClose) raw=raw.slice(0,-1).trim();
    const sp=raw.search(/\s/); const tag=(sp===-1?raw:raw.slice(0,sp)).toLowerCase();
    const attrStr=sp===-1?"":raw.slice(sp+1);
    if(tag==="script"||tag==="style"){ if(!selfClose) skip++; continue; }
    if(skip) continue;
    const a=parseAttrs(attrStr, tag);
    if(VOID.has(tag)||selfClose) out.push(`<${tag}${a} />`);
    else out.push(`<${tag}${a}>`);
  }
  function pushText(t){ if(skip) return; out.push(decodeEntities(t).replace(/{/g,"&#123;").replace(/}/g,"&#125;")); }
  return out.join("");
}
function extractMain(html){
  const hm=html.search(/<\/header>/); const start = hm===-1?0:hm+"</header>".length;
  // Strip only the SHARED global band (class exactly "visit section", rendered by
  // MapAndFooter) + the footer. Page-specific "visit--plain" content is kept.
  const cands=[html.indexOf('<section class="visit section"',start), html.indexOf("<footer",start)].filter(x=>x!==-1);
  const end=cands.length?Math.min(...cands):html.length;
  return html.slice(start,end);
}
function metaOf(html){
  const t=/(<title>)([\s\S]*?)(<\/title>)/.exec(html);
  const title=decodeEntities((t?t[2]:"").replace(/\s+/g," ").trim());
  const d=/<meta name="description" content="([^"]*)"/.exec(html);
  return [title, decodeEntities(d?d[1]:"")];
}
const pascal = r => (r.split(/[-/]/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join("")||"Page");

const [name, route, outdir="src/app"] = process.argv.slice(2);
if(!name||route===undefined){ console.error("usage: node scripts/html2jsx.mjs <html-name> <route> [out-src-dir]"); process.exit(1); }
const html=fs.readFileSync(`_HTML/${name}.html`,"utf8");
const jsx=convert(extractMain(html)).trim();
const [title,desc]=metaOf(html);
let outpath, comp;
if(["","." ,"home","/"].includes(route)){ outpath=`${outdir}/page.tsx`; comp="HomePage"; }
else { fs.mkdirSync(`${outdir}/${route}`,{recursive:true}); outpath=`${outdir}/${route}/page.tsx`; comp=pascal(route)+"Page"; }
fs.writeFileSync(outpath,
`import type { Metadata } from "next";

export const metadata: Metadata = {
  title: ${jsstr(title)},
  description: ${jsstr(desc)},
};

export default function ${comp}() {
  return (
    <>
      ${jsx}
    </>
  );
}
`);
console.log(`  wrote ${outpath}  (${jsx.length} chars) — ${title}`);
