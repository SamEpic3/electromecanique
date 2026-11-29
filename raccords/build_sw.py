# Génère sw.js avec la liste exacte des fichiers à garder hors ligne.
import os,hashlib,json
import datetime
files=[]
for r,d,fs in os.walk("."):
    for f in fs:
        p=os.path.join(r,f)[2:]
        if p in("sw.js","build_sw.py","version.js") or p.startswith("."):continue
        files.append(p)
files.sort()
h=hashlib.sha1()
for f in files: h.update(f.encode()); h.update(open(f,"rb").read())
ver=h.hexdigest()[:10]
label=datetime.date.today().strftime("%Y.%m.%d")+"-"+ver[:5]
open("version.js","w").write(f'export const VERSION="{label}";\n')
files.append("version.js"); files.sort()
open("sw.js","w").write(f'''// Généré par build_sw.py — ne pas modifier à la main.
const CACHE="raccords-{ver}";
const FILES={json.dumps(["./"]+files,ensure_ascii=False)};
self.addEventListener("install",e=>{{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));}});
self.addEventListener("activate",e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("raccords-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));}});
self.addEventListener("message",e=>{{if(e.data==="skip")self.skipWaiting();}});
self.addEventListener("fetch",e=>{{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==="navigate"?caches.match("./index.html"):Response.error())));
}});
''')
print(len(files),"fichiers, version",ver)
