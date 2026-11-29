// Données de l'app de révision des raccords (reprises de la présentation).
// FITS : un raccord par entrée. dims = tailles par défaut; full(dims) = désignation complète.
export const FITS = [
  {id:"coude90", img:"Coude_90", forme:"Coude 90°",
   dims:["1/2 po"], conn:"NPT × NPT", mf:"Femelle × Femelle",
   full:d=>`Coude 90° ${d[0]} NPT F × F`, note:"Même diamètre aux deux bouts : on ne l'écrit qu'une fois."},
  {id:"coude45", img:"Coude_45", forme:"Coude 45°",
   dims:["1/2 po"], conn:"NPT × NPT", mf:"Femelle × Femelle",
   full:d=>`Coude 45° ${d[0]} NPT F × F`, note:"L'angle fait partie de la forme."},
  {id:"te", img:"T_", forme:"Té",
   dims:["1/2 po","1/2 po","1/2 po"], dimLab:["passage","passage","dérivation"], conn:"NPT × NPT × NPT", mf:"Femelle × Femelle × Femelle",
   full:d=>(d[0]===d[1]&&d[1]===d[2]?`Té ${d[0]} NPT F × F × F`:`Té ${d[0]} × ${d[1]} × ${d[2]} NPT F × F × F`),
   note:"Té réduit : on donne les 2 bouts du passage, puis la dérivation (ex. 3/4 × 3/4 × 1/2)."},
  {id:"manchon", img:"Manchon", forme:"Manchon",
   dims:["1/2 po"], conn:"NPT × NPT", mf:"Femelle × Femelle",
   full:d=>`Manchon ${d[0]} NPT F × F`, note:"Sert à joindre deux tuyaux filetés en ligne droite."},
  {id:"union", img:"Union", forme:"Union",
   dims:["1/2 po"], conn:"NPT × NPT", mf:"Femelle × Femelle",
   full:d=>`Union ${d[0]} NPT F × F`, note:"Contrairement au manchon, l'union se démonte sans tourner les tuyaux."},
  {id:"mamcourt", img:"Mamelon_court", forme:"Mamelon court",
   dims:["1/2 po"], conn:"NPT × NPT", mf:"Mâle × Mâle",
   full:d=>`Mamelon court ${d[0]} NPT M × M`, note:"Mamelon « serré » : filet sur toute la longueur."},
  {id:"mamlong", img:"Mamelon_long", forme:"Mamelon long",
   dims:["1/2 po","4 po"], dimLab:["diamètre","longueur"], conn:"NPT × NPT", mf:"Mâle × Mâle",
   full:d=>`Mamelon ${d[0]} × ${d[1]} NPT M × M`, note:"Pour un mamelon, on précise aussi la longueur."},
  {id:"reduit", img:"R_duit", forme:"Réduit (bague de réduction)",
   dims:["1/2 po","3/8 po"], dimLab:["extérieur","intérieur"], conn:"NPT × NPT", mf:"Mâle × Femelle",
   full:d=>`Réduit ${d[0]} × ${d[1]} NPT M × F`, note:"Deux diamètres différents : on les donne tous, le plus gros en premier."},
  {id:"bouchon", img:"Bouchon", forme:"Bouchon",
   dims:["1/2 po"], conn:"NPT", mf:"Mâle",
   full:d=>`Bouchon ${d[0]} NPT M`, note:"Bouchon = entre DANS le raccord (mâle). Tête carrée pour la clé."},
  {id:"capuchon", img:"Capuchon", forme:"Capuchon",
   dims:["1/2 po"], conn:"NPT", mf:"Femelle",
   full:d=>`Capuchon ${d[0]} NPT F`, note:"Capuchon = se visse PAR-DESSUS le tuyau (femelle)."},
  // --- Cuivre soudé ---
  {id:"cu_manchon", img:"Manchon_cuivre", forme:"Manchon",
   dims:["1/2 po"], conn:"Cuivre soudé × Cuivre soudé", mf:"Femelle × Femelle",
   full:d=>`Manchon ${d[0]} cuivre soudé C × C (F × F)`, note:"Le petit point (arrêt) à l'intérieur empêche le tuyau d'aller plus loin que la moitié."},
  {id:"cu_union", img:"Union_cuivre", forme:"Union",
   dims:["1/2 po"], conn:"Cuivre soudé × Cuivre soudé", mf:"Femelle × Femelle",
   full:d=>`Union ${d[0]} cuivre soudé C × C (F × F)`, note:"Permet de démonter la ligne sans couper ni dessouder."},
  {id:"cu_reduit", img:"Reduit_cuivre", forme:"Réduit (manchon de réduction)",
   dims:["3/4 po","1/2 po"], dimLab:["gros bout","petit bout"], conn:"Cuivre soudé × Cuivre soudé", mf:"Femelle × Femelle",
   full:d=>`Réduit ${d[0]} × ${d[1]} cuivre soudé C × C (F × F)`, note:"Deux diamètres : le plus gros en premier."},
  {id:"cu_coude90", img:"Coude_90_cuivre", forme:"Coude 90°",
   dims:["1/2 po"], conn:"Cuivre soudé × Cuivre soudé", mf:"Femelle × Femelle",
   full:d=>`Coude 90° ${d[0]} cuivre soudé C × C (F × F)`, note:"C (cup) = coupelle qui reçoit le tuyau = femelle."},
  {id:"cu_coude45", img:"Coude_45_cuivre", forme:"Coude 45°",
   dims:["1/2 po"], conn:"Cuivre soudé × Cuivre soudé", mf:"Femelle × Femelle",
   full:d=>`Coude 45° ${d[0]} cuivre soudé C × C (F × F)`, note:"Même forme qu'en acier, mais la connexion change tout."},
  {id:"cu_capuchon", img:"Capuchon_cuivre", forme:"Capuchon",
   dims:["1/2 po"], conn:"Cuivre soudé", mf:"Femelle",
   full:d=>`Capuchon ${d[0]} cuivre soudé C (F)`, note:"Se soude PAR-DESSUS le bout du tuyau."},
  {id:"adcuivreF", img:"Adaptateur_cuivre_FPT", forme:"Adaptateur",
   dims:["1/2 po","1/2 po"], dimLab:["cuivre soudé","NPT"], conn:"Cuivre soudé × NPT", mf:"Femelle × Femelle",
   full:d=>`Adaptateur ${d[0]} cuivre soudé C (F) × ${d[1]} NPT F`,
   note:"À comparer avec l'adaptateur NPT mâle : même forme, autre genre de filet."},
  // --- Adaptateurs de tube ---
  {id:"adcomp", img:"Adaptateur_compression", forme:"Adaptateur (connecteur)",
   dims:["3/8 po DE","1/4 po"], dimLab:["tube (compression)","NPT"], conn:"Compression × NPT", mf:"Mâle (côté NPT)", qmf:"Mâle",
   full:d=>`Adaptateur ${d[0]} compression × ${d[1]} NPT M`,
   note:"Raccord de tube : on nomme seulement le genre du côté NPT. Côté compression, la dimension = diamètre extérieur du tube."},
  {id:"adcuivre", img:"Adaptateur_cuivre", forme:"Adaptateur",
   dims:["1/2 po","1/2 po"], dimLab:["cuivre soudé","NPT"], conn:"Cuivre soudé × NPT", mf:"Femelle × Mâle",
   full:d=>`Adaptateur ${d[0]} cuivre soudé C (F) × ${d[1]} NPT M`,
   note:"Adaptateur : on donne la taille et le genre des DEUX côtés, même si c'est le même diamètre."},
  {id:"adsae", img:"Adaptateur_SAE", forme:"Adaptateur",
   dims:["3/8 po","1/4 po"], dimLab:["évasé SAE","NPT"], conn:"SAE 45° (évasé) × NPT", mf:"Mâle (côté NPT)", qmf:"Mâle",
   full:d=>`Adaptateur ${d[0]} SAE × ${d[1]} NPT M`,
   note:"Raccord de tube : le côté SAE est toujours mâle, on nomme seulement le genre du côté NPT."},
  {id:"coude45sae", img:"Coude_45_SAE", forme:"Coude 45°",
   dims:["3/8 po","1/4 po"], dimLab:["évasé SAE","NPT"], conn:"SAE 45° (évasé) × NPT", mf:"Mâle (côté NPT)", qmf:"Mâle",
   full:d=>`Coude 45° ${d[0]} SAE × ${d[1]} NPT M`,
   note:"Un coude peut aussi être un adaptateur : on nomme la forme, puis chaque connexion."},
  {id:"adinv", img:"Adaptateur_inverted", forme:"Adaptateur",
   dims:["3/8 po","1/4 po"], dimLab:["évasé inversé","NPT"], conn:"Évasé inversé (inverted flare) × NPT", mf:"Mâle (côté NPT)", qmf:"Mâle",
   full:d=>`Adaptateur ${d[0]} évasé inversé × ${d[1]} NPT M`,
   note:"Raccord de tube : l'évasé inversé est toujours femelle, on nomme seulement le genre du côté NPT."},
];

export const TUBES=["1/8","3/16","1/4","5/16","3/8","7/16","1/2","5/8","3/4"];
export const NPTS=["1/8","1/4","3/8","1/2","3/4"];
export const COMBOS=[["1/8","1/8","48x2"],["3/16","1/8","48x3"],["1/4","1/8","48x4"],["1/4","1/4","48x4x4"],
 ["5/16","1/8","48x5"],["5/16","1/4","48x5x4"],["3/8","1/8","48x6x2"],["3/8","1/4","48x6"],["3/8","3/8","48x6x6"],
 ["3/8","1/2","48x6x8"],["7/16","1/4","48x7"],["1/2","1/4","48x8x4"],["1/2","3/8","48x8"],["1/2","1/2","48x8x8"],
 ["5/8","3/8","48x10x6"],["5/8","1/2","48x10"],["3/4","1/2","48x12"],["3/4","3/4","48x12x12"]];

export const FORMES=["Coude 90°","Coude 45°","Té","Manchon","Union","Mamelon court","Mamelon long","Réduit","Bouchon","Capuchon","Adaptateur"];
export const CONNS=["NPT seulement","Cuivre soudé seulement","Cuivre soudé × NPT","SAE × NPT","Évasé inversé × NPT","Compression × NPT"];
export const MFS=["Mâle","Femelle","Mâle × Mâle","Femelle × Femelle","Mâle × Femelle","Femelle × Mâle","Femelle × Femelle × Femelle"];
export function quizForme(f){return f.forme.startsWith("Adaptateur")?"Adaptateur":f.forme.startsWith("Réduit")?"Réduit":f.forme;}
export function quizConn(f){return !f.conn.includes("NPT")?"Cuivre soudé seulement":f.conn.includes("Évasé inversé")?"Évasé inversé × NPT":f.conn.includes("Cuivre")?"Cuivre soudé × NPT":f.conn.includes("SAE")?"SAE × NPT":f.conn.includes("Compression")?"Compression × NPT":"NPT seulement";}
export function quizMf(f){return f.qmf||f.mf;}

// --- Mesures pour la question des dimensions ---
// Diamètre extérieur du filet NPT mâle, diamètre intérieur approx. du filet NPT femelle,
// diamètre intérieur d'un raccord de cuivre soudé (= D.E. du tuyau), D.E. du tube.
export const MEAS={
  "npt-m":{order:["1/8","1/4","3/8","1/2","3/4","1"],lab:"NPT",how:"Ø extérieur mesuré",
    v:{"1/8":"0,405 po","1/4":"0,540 po","3/8":"0,675 po","1/2":"0,840 po","3/4":"1,050 po","1":"1,315 po"}},
  "npt-f":{order:["1/8","1/4","3/8","1/2","3/4","1"],lab:"NPT",how:"Ø intérieur mesuré",
    v:{"1/8":"0,34 po","1/4":"0,44 po","3/8":"0,58 po","1/2":"0,70 po","3/4":"0,92 po","1":"1,16 po"}},
  "cu":{order:["1/4","3/8","1/2","3/4","1"],lab:"Cuivre soudé",how:"Ø intérieur mesuré",
    v:{"1/4":"3/8 po","3/8":"1/2 po","1/2":"5/8 po","3/4":"7/8 po","1":"1 1/8 po"}},
  "tube":{order:["1/4","5/16","3/8","1/2","5/8","3/4"],lab:"Tube",how:"Ø extérieur du tube",
    v:{"1/4":"0,250 po","5/16":"0,313 po","3/8":"0,375 po","1/2":"0,500 po","5/8":"0,625 po","3/4":"0,750 po"}},
};
// Tailles possibles dans le quiz (pièces qui existent et qui ressemblent à l'image)
export const P=s=>s+" po";
export const SAME=(list,n=1)=>list.map(s=>Array(n).fill(P(s)));
export const NPT_STD=["1/4","3/8","1/2","3/4","1"], CU_STD=["3/8","1/2","3/4","1"];
export const VARIANTS={
  coude90:SAME(NPT_STD), coude45:SAME(NPT_STD), manchon:SAME(NPT_STD), union:SAME(NPT_STD),
  te:SAME(NPT_STD,3), bouchon:SAME(NPT_STD), capuchon:SAME(NPT_STD), mamcourt:SAME(NPT_STD),
  mamlong:[["1/4","3"],["3/8","4"],["1/2","3"],["1/2","4"],["1/2","6"],["3/4","4"],["3/4","6"],["1","6"]].map(([a,b])=>[P(a),P(b)]),
  reduit:[["3/8","1/4"],["1/2","3/8"],["3/4","1/2"],["1","3/4"]].map(v=>v.map(P)),
  cu_manchon:SAME(CU_STD,1), cu_union:SAME(CU_STD), cu_coude90:SAME(CU_STD), cu_coude45:SAME(CU_STD), cu_capuchon:SAME(CU_STD),
  cu_reduit:[["1/2","3/8"],["3/4","1/2"],["1","3/4"]].map(v=>v.map(P)),
  adcuivre:[["3/8","3/8"],["1/2","1/2"],["3/4","3/4"],["1","1"],["1/2","3/4"]].map(v=>v.map(P)),
  adcuivreF:SAME(["3/8","1/2","3/4","1"],2),
  adsae:[["1/4","1/8"],["1/4","1/4"],["5/16","1/8"],["5/16","1/4"],["3/8","1/4"],["3/8","3/8"],["1/2","3/8"],["1/2","1/2"],["5/8","1/2"],["3/4","1/2"]].map(v=>v.map(P)),
  coude45sae:[["1/4","1/4"],["3/8","1/4"],["3/8","3/8"],["1/2","3/8"],["1/2","1/2"]].map(v=>v.map(P)),
  adinv:[["1/4","1/8"],["1/4","1/4"],["5/16","1/4"],["3/8","1/4"],["3/8","3/8"],["1/2","3/8"],["1/2","1/2"]].map(v=>v.map(P)),
  adcomp:[["1/4","1/8"],["1/4","1/4"],["3/8","1/4"],["3/8","3/8"],["1/2","3/8"],["1/2","1/2"]].map(([a,b])=>[P(a)+" DE",P(b)]),
};
export const pick=a=>a[Math.floor(Math.random()*a.length)];
// Côtés de chaque raccord : [type, index de la dimension]
export const SIDES={
  coude90:[["npt-f",0],["npt-f",0]], coude45:[["npt-f",0],["npt-f",0]],
  te:[["npt-f",0],["npt-f",1],["npt-f",2]], manchon:[["npt-f",0],["npt-f",0]], union:[["npt-f",0],["npt-f",0]],
  mamcourt:[["npt-m",0],["npt-m",0]], mamlong:[["npt-m",0],["npt-m",0]],
  reduit:[["npt-m",0],["npt-f",1]], bouchon:[["npt-m",0]], capuchon:[["npt-f",0]],
  cu_manchon:[["cu",0],["cu",0]], cu_union:[["cu",0],["cu",0]], cu_reduit:[["cu",0],["cu",1]],
  cu_coude90:[["cu",0],["cu",0]], cu_coude45:[["cu",0],["cu",0]], cu_capuchon:[["cu",0]],
  adcuivreF:[["cu",0],["npt-f",1]], adcuivre:[["cu",0],["npt-m",1]],
  adcomp:[["tube",0],["npt-m",1]], adsae:[["tube",0],["npt-m",1]],
  coude45sae:[["tube",0],["npt-m",1]], adinv:[["tube",0],["npt-m",1]],
};
export function nominal(s){const m=String(s).match(/\d+\s*\/\s*\d+|\d+/);return m?m[0].replace(/\s/g,""):null;}
// Regroupe les côtés identiques (même type, même diamètre)
export function sidesOf(f){
  const out=[];
  (SIDES[f.id]||[]).forEach(([type,k])=>{
    const nom=nominal(f.dims[k]); if(!nom||!MEAS[type].v[nom])return;
    const ex=out.find(o=>o.type===type&&o.nom===nom); if(ex)ex.n++; else out.push({type,nom,n:1});
  });
  return out;
}

export const EXOPTS={
  forme:"Il manque la forme",
  angle:"Il manque l'angle du coude",
  cote:"Il manque un côté (une connexion)",
  diam:"Il manque un diamètre",
  genre:"Il manque le genre (M/F) d'un côté",
  estReduit:"Mauvaise forme : c'est un réduit, pas un adaptateur",
  estAdapt:"Mauvaise forme : c'est un adaptateur, pas un réduit",
  ok:"Rien ne cloche",
};
export const RED="Réduit = même type de connexion des deux côtés, seulement le diamètre change. Adaptateur = le type de connexion change (cuivre → NPT, SAE → NPT…).";
export const EXS=[
  {fit:"coude90", bad:d=>`Coude ${d[0]} NPT F × F`, ans:"angle",
   why:"Au comptoir, on peut te donner un 90° ou un 45° : l'angle fait partie de la forme d'un coude."},
  {fit:"cu_coude45", bad:d=>`Coude ${d[0]} cuivre soudé C × C (F × F)`, ans:"angle",
   why:"Sans l'angle, la pièce reçue sera probablement un 90° (le plus courant)."},
  {fit:"coude45sae", bad:d=>`Coude ${d[0]} SAE × ${d[1]} NPT M`, ans:"angle",
   why:"Même sur un raccord de tube, un coude doit toujours avoir son angle."},
  {fit:"adcuivre", bad:d=>`Adaptateur ${d[1]} NPT M`, ans:"cote",
   why:"Un adaptateur a deux connexions différentes : il faut nommer les deux, sinon on ne sait pas sur quoi il se branche."},
  {fit:"adsae", bad:d=>`Adaptateur ${d[0]} SAE`, ans:"cote",
   why:"Il manque le côté NPT (diamètre et genre) : un adaptateur SAE existe en plusieurs combinaisons de NPT."},
  {fit:"adcuivreF", bad:d=>`Adaptateur ${d[0]} cuivre soudé C (F)`, ans:"cote",
   why:"De quel côté se visse-t-il? Il manque le côté NPT et son genre (ici femelle)."},
  {fit:"adcuivre", bad:d=>`Adaptateur ${d[0]} cuivre soudé C (F) × NPT M`, ans:"diam",
   why:"Sur un adaptateur, chaque côté a sa taille, même si c'est le même diamètre : on l'écrit des deux côtés."},
  {fit:"adcuivreF", bad:d=>`Adaptateur ${d[0]} cuivre soudé C (F) × ${d[1]} NPT`, ans:"genre",
   why:"Le genre doit être donné pour chaque côté de l'adaptateur : ici le côté NPT est femelle."},
  {fit:"adcomp", bad:d=>`${d[0]} compression × ${d[1]} NPT M`, ans:"forme",
   why:"La forme vient en premier, même pour un adaptateur. Sans elle, ça pourrait être un coude ou un té compression × NPT."},
  {fit:"adinv", bad:d=>`${d[0]} évasé inversé × ${d[1]} NPT M`, ans:"forme",
   why:"Les connexions sont là, mais pas la forme : on commence toujours par « Adaptateur »."},
  {fit:"reduit", bad:d=>`Adaptateur ${d[0]} × ${d[1]} NPT M × F`, ans:"estReduit", why:RED},
  {fit:"cu_reduit", bad:d=>`Adaptateur ${d[0]} × ${d[1]} cuivre soudé C × C (F × F)`, ans:"estReduit", why:RED},
  {fit:"adsae", bad:d=>`Réduit ${d[0]} SAE × ${d[1]} NPT M`, ans:"estAdapt", why:RED},
  {fit:"adcuivre", bad:d=>`Réduit ${d[0]} cuivre soudé C (F) × ${d[1]} NPT M`, ans:"estAdapt", why:RED},
  {fit:"te", bad:null, ans:"ok", why:"Tout y est : forme, dimension, connexion et genre (F = toutes les sorties femelles)."},
  {fit:"coude45", bad:null, ans:"ok", why:"Tout y est, angle compris!"},
];
export const fitById=id=>FITS.find(f=>f.id===id);

// Catégories pour filtrer la galerie
export const CATS = [
  {id:"npt", nom:"Acier NPT", ids:["coude90","coude45","te","manchon","union","mamcourt","mamlong","reduit","bouchon","capuchon"]},
  {id:"cuivre", nom:"Cuivre soudé", ids:["cu_manchon","cu_union","cu_reduit","cu_coude90","cu_coude45","cu_capuchon"]},
  {id:"adapt", nom:"Adaptateurs", ids:["adcuivreF","adcuivre","adcomp","adsae","coude45sae","adinv"]},
];
// Raccords sans modèle 3D dans Conduits 3D : on garde la photo
export const SANS_3D = ["cu_reduit","coude45sae"];
