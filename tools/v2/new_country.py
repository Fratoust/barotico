"""Crée les pages d'un nouveau pays (EN, FR, ES) à partir des pages d'un pays existant.
Menus, sitemap.xml et llms.txt : à compléter ensuite.
Usage : BAROTICO_ROOT=... python3 new_country.py <clé> <slug> <clé modèle> <slug modèle>   (serveur local sur le port 8766)
Ensuite : prer_fr_all.py <slug>, static_all.py, allc.py <slug>."""
import sys,os,re,json,html,glob
from playwright.sync_api import sync_playwright
import prer2
R=prer2.ROOT; K,SL,MK,MS=sys.argv[1:5]
SUB=["","government/","figures/","parties/","vote/","media/"]
e=lambda s:html.escape(s,quote=False).replace('"','&quot;')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto("http://localhost:8766/en/"+MS+"/",wait_until="networkidle")
    pg.add_script_tag(url=f"/countries/{K}.js")
    info=pg.evaluate("""k=>{ingest(k);const out={};for(const L of ['en','fr','es']){lang=L;out[L]={name:cname(k,L),ids:PARTIES[k].map(p=>p.id),s:{}};for(const s of ['','government','figures','parties','vote','media','watch'])out[L].s[s]=seoMeta(k,s,L);out[L].p=Object.fromEntries(PARTIES[k].map(p=>[p.id,seoMeta(k,'party',L,p.id)]))}return out}""",K)
    b.close()
new=[]
for L in ("en","fr","es"):
    X=info[L]
    pages=[(s,X["s"][s.strip("/")],s) for s in SUB]+[(f"parties/{i}/",X["p"][i],None) for i in X["ids"]]
    for path,m,ms in pages:
        src=f"{R}/{L}/{MS}/{ms}index.html" if ms is not None else sorted(glob.glob(f"{R}/{L}/{MS}/parties/*/index.html"))[0]
        mp=os.path.relpath(os.path.dirname(src),R)+"/"
        h=open(src,encoding="utf8").read(); i=h.index("</head>"); hd,bd=h[:i],h[i:]
        np_=f"{L}/{SL}/{path}"
        for l2 in ("en","fr","es"): hd=hd.replace("https://barotico.com/"+l2+mp[2:],"https://barotico.com/"+l2+np_[2:])
        t,d=m["title"],m["desc"]
        hd=re.sub(r"<title>.*?</title>",lambda _:f"<title>{e(t)}</title>",hd,flags=re.S)
        for at in ('name="description"','property="og:description"','name="twitter:description"'): hd=re.sub(r'<meta %s content="[^"]*">'%at,lambda _:f'<meta {at} content="{e(d)}">',hd)
        for at in ('property="og:title"','name="twitter:title"'): hd=re.sub(r'<meta %s content="[^"]*">'%at,lambda _:f'<meta {at} content="{e(t)}">',hd)
        U="https://barotico.com/"; crumbs=[("Barotico",f"{U}{L}/"),(X["name"],f"{U}{L}/{SL}/")]
        if path.startswith("parties/") and path!="parties/": crumbs+=[(X["s"]["parties"]["crumb"],f"{U}{L}/{SL}/parties/"),(m["crumb"],U+np_)]
        elif path: crumbs.append((m["crumb"],U+np_))
        ld=[{"@context":"https://schema.org","@type":"WebPage","name":t,"description":d,"url":U+np_,"inLanguage":L,"isPartOf":{"@type":"WebSite","name":"Barotico","url":U},"about":{"@type":"Country","name":info["en"]["name"]}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":n+1,"name":a,"item":u} for n,(a,u) in enumerate(crumbs)]}]
        hd=re.sub(r'<script type="application/ld\+json">.*?</script>',lambda _:'<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False,separators=(",",":"))+"</script>",hd,flags=re.S)
        bd=bd.replace(f"countries/{MK}.js",f"countries/{K}.js")
        bd=re.sub(r'(<span data-t="nav_countries">Pays : )[^<]*',lambda g:g.group(1)+X["name"],bd)
        f=f"{R}/{np_}index.html"; os.makedirs(os.path.dirname(f),exist_ok=True); open(f,"w",encoding="utf8").write(hd+bd); new.append(np_+"index.html")
    w=f"{R}/{L}/{MS}/watch/index.html"
    if os.path.exists(w):  # simple page de redirection
        os.makedirs(f"{R}/{L}/{SL}/watch",exist_ok=True); open(f"{R}/{L}/{SL}/watch/index.html","w",encoding="utf8").write(open(w,encoding="utf8").read().replace(f"/{L}/{MS}/",f"/{L}/{SL}/"))
print(len(new),"pages créées")
prer2.render(new,True)
