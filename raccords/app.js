import {VERSION} from "./version.js";
import {I} from "./icons.js";
import {FITS,TUBES,NPTS,COMBOS,FORMES,CONNS,MEAS,VARIANTS,SIDES,EXOPTS,EXS,CATS,SANS_3D,
  quizForme,quizConn,sidesOf,fitById,pick} from "./data.js";

const $=s=>document.querySelector(s), app=$("#app"), top=$("#top");
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const img=f=>`images/${f.img}.webp`;
const thumb=f=>SANS_3D.includes(f.id)?img(f):`thumbs/${f.id}.webp`;
const dimsTxt=f=>f.dims.join(" × ");

/* ---------- mode 2D / 3D ---------- */
let mode3D=true; try{mode3D=localStorage.getItem("raccords-mode")!=="2d";}catch(e){}
function setMode(m){mode3D=m;try{localStorage.setItem("raccords-mode",m?"3d":"2d");}catch(e){} route();}

/* ---------- viseur 3D (chargé à la demande) ---------- */
let Vp=null; const loadV=()=>Vp||(Vp=import("./viewer3d.js").catch(e=>{console.warn(e);Vp=null;return null;}));
let mountTok=0;
// Place l'image (et le modèle 3D si possible) dans une boîte.
async function mountFit(box,f){
  const tok=++mountTok;
  box.classList.remove("has3d","can3d","touche");
  const im=box.querySelector("img"); im.src=img(f);
  if(SANS_3D.includes(f.id)){ try{(await Vp)?.detach();}catch(e){} return; }
  if(mode3D) box.classList.add("charge");
  const V=await loadV(); if(tok!==mountTok)return; box.classList.remove("charge");
  if(!V||!V.aUnModele(f)){V?.detach();return;}
  box.classList.add("can3d");
  if(mode3D){
    V.attach(box,f,{versPhoto:()=>setMode(false),toucher:()=>box.classList.add("touche")});
  } else V.detach();
}
const BOX=f=>`<div class="imgbox"><img alt="" src="${img(f)}"><span class="hint3d">Glisser = pivoter · pincer = zoomer</span><button class="btn3d" type="button">${I("cube",18)} Voir en 3D</button></div>`;
document.addEventListener("click",e=>{if(e.target.closest(".btn3d"))setMode(true);});

/* ---------- barre du haut ---------- */
function setTop(title,{back=true,mode=false,extra=""}={}){
  top.innerHTML=(back?`<a class="back" href="#/" aria-label="Menu">${I("left",20)} Menu</a>`:"")+`<h1>${title}</h1>`+extra+
    (mode?`<button class="tbtn" id="modeb" aria-label="Basculer 2D/3D">${mode3D?I("image",19)+" 2D":I("cube",19)+" 3D"}</button>`:"");
  if(mode)$("#modeb").onclick=()=>setMode(!mode3D);
}
const view=(html,cls="")=>{app.innerHTML=`<div class="page view ${cls}">${html}</div>`;scrollTo(0,0);};
const FORMULA=`<div class="formula"><span class="chip k1">Forme</span><span class="plus">+</span><span class="chip k2">Dimensions</span><span class="plus">+</span><span class="chip k3">Type de connexion</span><span class="plus">+</span><span class="chip k4">Mâle / Femelle</span></div>`;

/* ---------- MENU ---------- */
let installEv=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEv=e;if(location.hash.replace("#","")in{"":1,"/":1})route();});
function pageMenu(){
  setTop("Raccords",{back:false});
  const items=[["criteres","list","Critères d'identification","Les 4 éléments d'un nom de raccord","#f2a54133"],
    ["lecture","book","Exemple de lecture","Comment écrire la désignation, cas par cas","#4fb3d933"],
    ["tubes","swap","Adaptateurs tube × NPT","Quelle taille de tube va avec quel NPT?","#7bc96f33"],
    ["galerie","gallery","Galerie des raccords","Les 22 raccords en 3D, avec leur identification","#e86a9233"],
    ["quiz","target","Quiz","Identifie le raccord, trouve l'erreur","#ffd84d33"]];
  const ios=/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone, standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  view(`<div class="hero"><div class="kicker">Électromécanique · Conduits étanches</div><h2>Identification des raccords</h2>
    <p class="mut">Comment nommer un raccord pour que tout le monde reçoive la bonne pièce?</p>${FORMULA}</div>
    <nav class="menu">${items.map(([h,i,t,s,c])=>`<a href="#/${h}"><span class="ico" style="background:${c}">${I(i,26)}</span><span><b>${t}</b><small>${s}</small></span><span class="arrow">${I("right",22)}</span></a>`).join("")}</nav>
    ${standalone?"":installEv?`<div class="install">${I("download",20)} Installe l'app sur ton téléphone : elle fonctionne même sans réseau.<br><button class="btn" id="inst">Installer</button></div>`
      :ios?`<div class="install">${I("download",20)} Pour installer : bouton <b>Partager</b> ${I("share",16)} puis <b>Sur l'écran d'accueil</b>.</div>`:""}`);
  app.firstElementChild.insertAdjacentHTML("beforeend",`<p class="ver">Version ${VERSION}</p>`);
  const b=$("#inst"); if(b)b.onclick=async()=>{installEv.prompt();await installEv.userChoice;installEv=null;route();};
}

/* ---------- CRITÈRES ---------- */
function pageCriteres(){
  setTop("Critères d'identification");
  view(`<h2>Les 4 critères</h2><p class="lead">Un raccord s'identifie toujours avec ces quatre éléments, dans cet ordre.</p>
  <div class="crit">
   <div class="card b1"><h3>1. Forme</h3><ul><li>Ce que fait le raccord</li><li>Té, coude 90° / 45°, manchon, union, mamelon, réduit, bouchon, capuchon, adaptateur…</li></ul></div>
   <div class="card b2"><h3>2. Dimensions</h3><ul><li>Diamètre <b>nominal</b></li><li>Si plusieurs diamètres différents : <b>les spécifier tous</b></li></ul></div>
   <div class="card b3"><h3>3. Type de connexion</h3><ul><li>NPT (fileté conique), cuivre soudé, SAE (évasé), compression, évasé inversé…</li><li>Peut être différent à chaque bout</li></ul></div>
   <div class="card b4"><h3>4. Mâle ou femelle</h3><ul><li><b>Mâle</b> : filet à l'extérieur, il entre dans l'autre pièce</li><li><b>Femelle</b> : filet à l'intérieur, il reçoit l'autre pièce</li><li>À spécifier <b>pour chaque connexion</b> (raccords de tube : côté NPT seulement)</li></ul>
</div>
  </div>`,"wide");
}

/* ---------- EXEMPLE DE LECTURE ---------- */
function pageLecture(){
  setTop("Exemple de lecture");
  const R=[["Un seul diamètre","On l'écrit une fois : <b>Coude 90° 1/2 po</b>"],
   ["Diamètres différents","Tous, du plus gros au plus petit : <b>3/4 × 1/2</b>"],
   ["Té réduit","Passage × passage × dérivation : <b>3/4 × 3/4 × 1/2</b>"],
   ["Coude","Toujours donner l'angle : <b>Coude 90°</b> ou <b>Coude 45°</b>",1],
   ["Raccord de tube (SAE, évasé inversé, compression)","Genre du côté NPT seulement : <b>Adaptateur 3/8 SAE × 1/4 NPT M</b>"],
   ["Adaptateur","Taille et genre <b>des deux côtés</b>, même si le diamètre est pareil, et toujours la forme : <b>Adaptateur 1/2 cuivre soudé F × 1/2 NPT M</b>",1],
   ["Adaptateur ou réduit?","<b>Réduit</b> : même connexion des deux côtés, seul le diamètre change. <b>Adaptateur</b> : le type de connexion change.",1]];
  view(`<h2>Exemple de lecture</h2><p class="lead">On lit toujours dans le même ordre :</p>
  <div class="example"><div class="formula"><span class="chip k1">Réduit</span><span class="chip k2">1/2 × 3/8 po</span><span class="chip k3">NPT</span><span class="chip k4">M × F</span></div>
   <div class="legend"><span><i style="background:var(--c1)"></i>Forme</span><span><i style="background:var(--c2)"></i>Dimensions</span><span><i style="background:var(--c3)"></i>Connexion</span><span><i style="background:var(--c4)"></i>Mâle / femelle</span></div></div>
  <div class="rules">${R.map(([s,h,w])=>`<div class="rule${w?" warn":""}"><div class="sit">${s}</div><div class="how">${h}</div></div>`).join("")}</div>
  <p class="note">Les règles surlignées en orangé sont les oublis les plus fréquents.</p>
  <p style="margin-top:16px"><a class="btn" href="#/galerie">Voir les raccords ${I("arrow",18)}</a></p>`);
}

/* ---------- TUBE × NPT ---------- */
let tMode="tube", tSel=null, tHit=null;
const tubeOf=n=>COMBOS.filter(c=>c[1]===n), nptOf=t=>COMBOS.filter(c=>c[0]===t);
function pageTubes(){
  setTop("Adaptateurs tube × NPT");
  const by=tMode==="tube"; const list=tSel===null?[]:(by?nptOf(tSel):tubeOf(tSel));
  const chips=(by?TUBES:NPTS).map(v=>`<button class="${v===tSel?"on":""}" data-v="${v}">${v}</button>`).join("");
  const res=tSel===null?`<p class="mut">Choisis une taille ci-dessus pour voir les adaptateurs qui existent.</p>`:
    `<div class="tres"><h3>${by?`Tube <b>${tSel} po</b> (Ø extérieur) → ${list.length} choix de NPT`:`NPT <b>${tSel} po</b> → ${list.length} choix de tube`}</h3>`+
    list.map(([t,n,r])=>`<div class="pair${(by?n:t)===tHit?" hit":""}"><div class="p t"><small>Tube</small><b>${t} po</b></div><span class="x">×</span><div class="p n"><small>NPT mâle</small><b>${n} po</b></div><span class="ref">Réf. ${r}</span></div>`).join("")+`</div>`;
  const hs=by?TUBES.indexOf(tSel):-1, hc=!by?NPTS.indexOf(tSel):-1;
  let cells=`<div class="corner">Tube ↓<br>NPT →</div>`+NPTS.map((n,j)=>`<div class="h ch${hc===j?" on":""}" data-c="${n}">${n}</div>`).join("");
  TUBES.forEach((t,i)=>{cells+=`<div class="h rh${hs===i?" on":""}" data-r="${t}">${t}</div>`;
    NPTS.forEach(n=>{const c=COMBOS.find(x=>x[0]===t&&x[1]===n);
      const hit=c&&tSel!==null&&((by&&t===tSel)||(!by&&n===tSel));
      cells+=c?`<div class="c y${hit?" hit":""}" data-r="${t}" data-c="${n}" role="button" aria-label="Tube ${t} × NPT ${n}"></div>`:`<div class="c${tSel!==null&&((by&&t===tSel)||(!by&&n===tSel))?" dim":""}"></div>`;});});
  view(`<h2>Quelle taille de tube va avec quel NPT?</h2>
   <p class="lead">Adaptateurs mâles tube × NPT. Pars de ce que tu connais.</p>
   <div class="seg" id="tseg"><button data-m="tube" class="${by?"on":""}">Je pars du tube</button><button data-m="npt" class="${by?"":"on"}">Je pars du NPT</button></div>
   <div class="chips" id="tchips">${chips}</div>${res}
   <h3 style="margin:22px 0 4px;font-size:1rem">Vue d'ensemble</h3><p class="mut" style="font-size:.88rem">Chaque point vert = un adaptateur qui existe. Touche un point ou une taille.</p>
   <div class="mx" id="mx" style="grid-template-columns:2.6em repeat(${NPTS.length},1fr)">${cells}</div>
   <p class="note">Tube : diamètre extérieur en pouces. NPT : diamètre nominal en pouces.</p>`);
  $("#tseg").onclick=e=>{const b=e.target.closest("button");if(!b)return;tMode=b.dataset.m;tSel=null;tHit=null;pageTubes();};
  $("#tchips").onclick=e=>{const b=e.target.closest("button");if(!b)return;tSel=b.dataset.v;tHit=null;pageTubes();};
  $("#mx").onclick=e=>{const el=e.target.closest("[data-r],[data-c]");if(!el)return;
    const r=el.dataset.r,c=el.dataset.c;
    if(el.classList.contains("y")){tMode="tube";tSel=r;tHit=c;}
    else if(r&&!c){tMode="tube";tSel=r;tHit=null;} else if(c&&!r){tMode="npt";tSel=c;tHit=null;} else return;
    pageTubes();};
}

/* ---------- GALERIE ---------- */
let gCat="all", gNames=true;
function pageGalerie(){
  setTop("Galerie",{mode:true});
  const ids=gCat==="all"?FITS.map(f=>f.id):CATS.find(c=>c.id===gCat).ids;
  const tiles=FITS.map((f,i)=>({f,i})).filter(o=>ids.includes(o.f.id));
  view(`<h2>Les raccords</h2><div class="gtools">
   <div class="fchips" id="fch">${[["all","Tous"],...CATS.map(c=>[c.id,c.nom])].map(([k,n])=>`<button data-k="${k}" class="${k===gCat?"on":""}">${n}</button>`).join("")}</div>
   <label class="sw"><input type="checkbox" id="gn" ${gNames?"checked":""}> Afficher les noms (décoche pour t'exercer)</label></div>
   <div class="grid">${tiles.map(({f,i})=>`<a class="tile" href="#/raccord/${f.id}"><span class="im"><span class="n">#${i+1}</span><img loading="lazy" alt="" src="${mode3D?thumb(f):img(f)}"></span><span class="cap${gNames?"":" hid"}">${gNames?esc(f.full(f.dims)):"Touche pour voir"}</span></a>`).join("")}</div>`,"wide");
  $("#fch").onclick=e=>{const b=e.target.closest("button");if(b){gCat=b.dataset.k;pageGalerie();}};
  $("#gn").onchange=e=>{gNames=e.target.checked;pageGalerie();};
}

/* ---------- FICHE D'UN RACCORD ---------- */
function pageRaccord(id){
  const i=FITS.findIndex(f=>f.id===id); if(i<0){location.hash="#/galerie";return;}
  const f=FITS[i], P=FITS[(i+FITS.length-1)%FITS.length], N=FITS[(i+1)%FITS.length];
  setTop(`Raccord ${i+1} / ${FITS.length}`,{extra:"",mode:true});
  $(".back").href="#/galerie"; $(".back").innerHTML=I("left",20)+" Galerie";
  const dims=f.dims.map((d,k)=>esc(d)+(f.dimLab?` <small>(${esc(f.dimLab[k])})</small>`:"")).join(" × ");
  view(`<div class="detail">${BOX(f)}<div class="detail-info">
    <div class="crow r1"><span class="lab">Forme</span><span class="val">${esc(f.forme)}</span></div>
    <div class="crow r2"><span class="lab">Dimensions</span><span class="val">${dims}</span></div>
    <div class="crow r3"><span class="lab">Connexion</span><span class="val">${esc(f.conn)}</span></div>
    <div class="crow r4"><span class="lab">Mâle / Femelle</span><span class="val">${esc(f.mf)}</span></div>
    <div class="full"><small>Identification complète</small>${esc(f.full(f.dims))}</div>
    <p class="tip">${I("bulb",18)} ${esc(f.note)}</p>
    <div class="pager"><a class="btn alt" href="#/raccord/${P.id}">${I("left",18)} Préc.</a><span>${i+1} / ${FITS.length}</span><a class="btn alt" href="#/raccord/${N.id}">Suiv. ${I("right",18)}</a></div></div></div>`,"wide");
  mountFit($(".imgbox"),f);
}

/* ---------- QUIZ ---------- */
let qAns=[],qItems=[],qPos=0,qGood=0,qTotal=0,qNeed=4,qCur=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function curFit(){const f=qCur.k==="ex"?fitById(EXS[qCur.i].fit):FITS[qCur.i];return Object.assign({},f,{dims:qCur.dims});}
function qStart(){
  const fits=shuffle(FITS.map((_,i)=>({k:"fit",i}))), exs=shuffle(EXS.map((_,i)=>({k:"ex",i})));
  qItems=[]; const step=fits.length/exs.length; let e=0;
  fits.forEach((f,i)=>{qItems.push(f); while(e<exs.length&&(i+1)>=step*(e+1))qItems.push(exs[e++]);});
  while(e<exs.length)qItems.push(exs[e++]);
  qItems.forEach(it=>{const id=it.k==="ex"?EXS[it.i].fit:FITS[it.i].id,f=fitById(id);it.dims=(VARIANTS[id]?pick(VARIANTS[id]):f.dims).slice();});
  qAns=qItems.map(()=>({})); qPos=0;
}
function pageQuiz(){
  setTop("Quiz",{mode:true,extra:`<button class="tbtn warn" id="qreset" aria-label="Recommencer">${I("reset",22)}</button>`});
  if(!qItems.length)qStart();
  view(`<div class="quiz"><div class="imgbox qimgbox" id="qbox"><img alt="" src=""><span class="hint3d">Glisser = pivoter · pincer = zoomer</span><button class="btn3d" type="button">${I("cube",18)} Voir en 3D</button></div>
   <div class="qmain"><div class="qprog"><i id="qp"></i></div><div class="qtitle" id="qtitle"></div>
    <div id="qfit"><div class="qblock"><div class="t" style="color:var(--c1)">Forme</div><div class="opts" id="qo1"></div></div>
     <div class="qblock"><div class="t" style="color:var(--c3)">Type de connexion</div><div class="opts" id="qo2"></div></div>
     <div class="qblock"><div class="t" style="color:var(--c2)">Dimensions <span class="mut" style="font-weight:500">(selon les mesures)</span></div><div id="qdims"></div></div>
     <div class="qblock"><div class="t" style="color:var(--c4)">Mâle / Femelle</div><div id="qmf"></div></div></div>
    <div id="qex"><div class="qblock"><div class="t">Désignation écrite par un élève :</div><div class="exbad" id="exbad"></div></div>
     <div class="qblock"><div class="t">Quelle est l'erreur?</div><div class="opts" id="qx"></div></div><div class="exfix" id="exfix"></div></div>
    <div class="qans" id="qans"></div></div>
   <div class="qbar"><button class="btn alt" id="qprev" aria-label="Précédent">${I("left",22)}</button><div class="score" id="qscore"></div><button class="btn" id="qnext">Suivant ${I("right",18)}</button></div></div>`,"wide");
  $("#qnext").onclick=()=>{if(qPos+1>=qItems.length){showEnd();return;}qPos++;qShow();};
  $("#qprev").onclick=()=>{if(qPos>0){qPos--;qShow();}};
  $("#qreset").onclick=()=>{if(confirm("Recommencer le quiz?")){qStart();pageQuiz();}};
  qShow();
}
function scoreTxt(){qGood=0;qTotal=0;qAns.forEach(a=>Object.values(a).forEach(v=>{qTotal++;if(v.o===v.good)qGood++;}));
  $("#qscore").innerHTML=`Question ${qPos+1}/${qItems.length}<br>Score ${qGood}/${qTotal}`;$("#qp").style.width=((qPos+1)/qItems.length*100)+"%";}
function qShow(){
  qCur=qItems[qPos]; const isEx=qCur.k==="ex";
  $("#qans").textContent=""; $("#qfit").style.display=isEx?"none":""; $("#qex").style.display=isEx?"":"none";
  $("#qtitle").textContent=isEx?"Trouve l'erreur!":"Identifie le raccord!";
  if(isEx)showEx(EXS[qCur.i]);else showFit(curFit());
  $("#qprev").disabled=qPos===0; scrollTo(0,0); checkDone(false); scoreTxt();
  mountFit($("#qbox"),curFit());
}
function checkDone(fresh){
  const a=qAns[qPos]; const ready=Object.keys(a).length>=qNeed; $("#qnext").classList.toggle("ready",ready);
  if(!ready)return;
  if(qCur.k==="ex"){$("#exfix").classList.add("on");showCorrection(EXS[qCur.i],fresh);}
  else{const f=curFit();$("#qans").innerHTML=I("check",18)+" "+esc(f.full(f.dims));}
  if(fresh&&Object.values(a).every(v=>v.o===v.good))confetti();
}
function diffWords(a,b){
  const A=a.split(" "),B=b.split(" "),n=A.length,m=B.length;
  const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];let i=0,j=0;
  while(i<n&&j<m){if(A[i]===B[j]){out.push(["=",A[i]]);i++;j++;}else if(L[i+1][j]>=L[i][j+1])out.push(["-",A[i++]]);else out.push(["+",B[j++]]);}
  while(i<n)out.push(["-",A[i++]]);while(j<m)out.push(["+",B[j++]]);
  return out;
}
function showCorrection(x,fresh){
  const f=curFit(),box=$("#exbad"),bad=x.bad?x.bad(f.dims):f.full(f.dims);
  box.classList.toggle("anim",!!fresh);
  if(!x.bad){box.innerHTML=esc(bad)+`<span class="stamp">${I("check",16)} CORRECT</span>`;return;}
  let k=0;box.innerHTML=diffWords(bad,f.full(f.dims)).map(([op,w])=>{
    if(op==="=")return esc(w);const d=(0.15+0.18*(k++))+"s";
    return `<span class="${op==="-"?"del":"ins"}" style="--d:${d}">${esc(w)}</span>`;}).join(" ");
}
function showEx(x){
  const f=curFit(); qNeed=1;
  $("#exbad").textContent=x.bad?x.bad(f.dims):f.full(f.dims); $("#exbad").classList.remove("anim");
  const fx=$("#exfix"); fx.classList.remove("on");
  fx.innerHTML=`Bonne désignation : <span class="good">${esc(f.full(f.dims))}</span><div class="why">${I("bulb",18)} ${esc(x.why)}</div>`;
  fill("qx",Object.values(EXOPTS),EXOPTS[x.ans]);
}
function showFit(f){
  fill("qo1",FORMES,quizForme(f)); fill("qo2",CONNS,quizConn(f));
  const dbox=$("#qdims"),mbox=$("#qmf"); dbox.innerHTML="";mbox.innerHTML="";
  const sides=sidesOf(f),multi=sides.length>1,L="ABCD";
  sides.forEach((s,i)=>{
    const M=MEAS[s.type];
    s.name=(multi?`Côté ${L[i]}`:"")+(s.n>1?(multi?` (×${s.n})`:`Toutes les connexions (×${s.n})`):"");
    const row=document.createElement("div");row.className="dside";
    row.innerHTML=`<span class="dmeas">${s.name?`<b style="color:var(--txt)">${s.name}</b> · `:""}${M.lab} — ${M.how} : <b>${M.v[s.nom]}</b></span><span class="opts" id="qd${i}"></span>`;
    dbox.appendChild(row); fill("qd"+i,M.order.map(k=>k+" po"),s.nom+" po");
  });
  const GEN={"npt-m":"Mâle","npt-f":"Femelle","cu":"Femelle"};
  const asked=sides.map((s,i)=>({s,i})).filter(o=>GEN[o.s.type]);
  const same=!f.forme.startsWith("Adaptateur")&&asked.every(o=>GEN[o.s.type]===GEN[asked[0].s.type]);
  const mfRows=same?[{label:asked.length===1&&asked[0].s.n===1?(sides.length>1?`Côté ${L[asked[0].i]} (${MEAS[asked[0].s.type].lab})`:"La connexion"):"Toutes les connexions",good:GEN[asked[0].s.type]}]
    :asked.map(o=>({label:`Côté ${L[o.i]} (${MEAS[o.s.type].lab})`,good:GEN[o.s.type]}));
  if(sides.some(s=>s.type==="tube"))mfRows[0].label=`Côté ${L[asked[0].i]} (NPT)`;
  mfRows.forEach((m,j)=>{const row=document.createElement("div");row.className="dside";
    row.innerHTML=`<span class="dmeas" style="border-color:var(--c4)"><b style="color:var(--txt)">${m.label}</b></span><span class="opts" id="qm${j}"></span>`;
    mbox.appendChild(row);fill("qm"+j,["Mâle","Femelle"],m.good);});
  qNeed=2+sides.length+mfRows.length;
}
function mark(box,o,good){[...box.children].forEach(c=>{c.disabled=true;if(c.textContent===good)c.classList.add("ok");else if(c.textContent===o)c.classList.add("bad");});}
function fill(id,list,good){
  const box=document.getElementById(id);box.innerHTML="";
  list.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o;
    b.onclick=()=>{qAns[qPos][id]={o,good};mark(box,o,good);
      const hit=[...box.children].find(c=>c.textContent===o);if(hit)hit.classList.add("anim");
      if(navigator.vibrate)navigator.vibrate(o===good?15:[30,40,30]);
      checkDone(true);scoreTxt();};
    box.appendChild(b);});
  const prev=qAns[qPos]&&qAns[qPos][id];if(prev)mark(box,prev.o,good);
}
function showEnd(){
  scoreTxt();const ov=$("#endov");ov.classList.add("on");
  const pct=qTotal?Math.round(qGood/qTotal*100):0,el=$("#endscore");
  $("#endpct").textContent="";$("#endmsg").innerHTML="";
  const t0=performance.now(),dur=1400;
  (function step(now){const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);
    el.textContent=`${Math.round(qGood*e)} / ${qTotal}`;
    if(p<1)requestAnimationFrame(step);else{
      $("#endpct").textContent=`${pct} % de bonnes réponses`;
      $("#endmsg").innerHTML=pct>=90?I("trophy",30)+" Expert des raccords!":pct>=75?I("star",30)+" Très bien!":pct>=50?I("thumb",30)+" Pas mal, révise les pièges!":I("wrench",30)+" On recommence?";
      if(pct>=75){confetti(220);setTimeout(()=>confetti(160),500);}}})(t0);
}
$("#endagain").onclick=()=>{$("#endov").classList.remove("on");qStart();if(location.hash==="#/quiz")pageQuiz();else location.hash="#/quiz";};
$("#endreview").onclick=()=>{$("#endov").classList.remove("on");qPos=0;qShow();};
$("#endov").querySelector("a").onclick=()=>$("#endov").classList.remove("on");

/* ---------- confettis ---------- */
const cv=$("#confetti"),cx=cv.getContext("2d");let bits=[],raf=null;
function confetti(n=140){
  cv.width=innerWidth;cv.height=innerHeight;
  const cols=["#f2a541","#4fb3d9","#7bc96f","#e86a92","#ffffff","#ffd84d"];
  for(let i=0;i<n;i++)bits.push({x:innerWidth*(.2+Math.random()*.6),y:innerHeight*.5,vx:(Math.random()-.5)*14,vy:-Math.random()*17-5,
    s:6+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[i%cols.length],life:0});
  if(!raf)raf=requestAnimationFrame(tick);
}
function tick(){
  cx.clearRect(0,0,cv.width,cv.height);
  bits.forEach(b=>{b.vy+=.45;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;b.life++;
    cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore();});
  bits=bits.filter(b=>b.y<cv.height+40&&b.life<240);
  raf=bits.length?requestAnimationFrame(tick):(cx.clearRect(0,0,cv.width,cv.height),null);
}

/* ---------- routeur ---------- */
function route(){
  const h=location.hash.replace(/^#\/?/,"").split("/"); mountTok++;
  Vp&&Vp.then(V=>V&&V.detach());
  switch(h[0]){
    case "criteres":pageCriteres();break; case "lecture":pageLecture();break; case "tubes":pageTubes();break;
    case "galerie":pageGalerie();break; case "raccord":pageRaccord(h[1]);break; case "quiz":pageQuiz();break;
    default:pageMenu();
  }
}
addEventListener("hashchange",route); route();

/* ---------- PWA : hors ligne + mises à jour ---------- */
if("serviceWorker" in navigator){
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(reg=>{
    reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{
      if(w.state==="installed"&&navigator.serviceWorker.controller){const t=$("#toast");
        t.hidden=false;t.innerHTML=`<span>Nouvelle version disponible</span><button class="btn" id="upd">Mettre à jour</button>`;
        $("#upd").onclick=()=>{w.postMessage("skip");};}});});
  }).catch(()=>{}));
  let rl=false;const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(rl||!had)return;rl=true;location.reload();});
}

/* ---------- pas de zoom de la page (le zoom du modèle 3D reste actif) ---------- */
["gesturestart","gesturechange","gestureend"].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));
document.addEventListener("touchmove",e=>{if(e.touches.length>1&&!e.target.closest("canvas.v3d"))e.preventDefault();},{passive:false});
addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault();},{passive:false});
