// Visionneuse 3D : réutilise les modèles de l'application Conduits 3D.
// Chargée à la demande par app.js (import dynamique).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { I } from './icons.js';
import { CATALOGUE } from 'app/catalogue.js';
import { RACCORDS_NPT } from 'app/donnees/npt.js';

const canvas = document.createElement('canvas');
canvas.className = 'v3d';
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
const lum = new THREE.DirectionalLight(0xffffff, 1.2); lum.position.set(3, 5, 4);
scene.add(lum, new THREE.HemisphereLight(0xffffff, 0x8a8f96, 0.35));
const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 200);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.enablePan = false; controls.enableZoom = true;
controls.zoomSpeed = 1.1; controls.rotateSpeed = 0.9; controls.autoRotateSpeed = 2.2;

// Vue en coupe : enlève la moitié du raccord du côté de la caméra (le plan suit la vue).
const plan = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
let coupe = false;
// Vue de coupe « catalogue » : plan fixe passant par l'axe du raccord (z = 0), on regarde la face coupée de face.
function dirCoupe(g) {
  const k = g.userData.k, d = [0.25, 0.25, 0.25]; d[k] = 1; d[(k + 1) % 3] = 0.3;
  return new THREE.Vector3(...d).normalize();
}
function planCoupe(g) { const n = [0, 0, 0]; n[g.userData.k] = -1; plan.normal.set(...n); plan.constant = 0; }

// --- Barre d'outils posée sur la vue 3D ---
let surBasculer2D = null;      // rappel : l'utilisateur veut la photo
let surToucher = null;         // rappel : première interaction (cache l'astuce)
const barre = document.createElement('div');
barre.className = 'v3d-outils';
barre.innerHTML =
  '<button data-a="coupe" title="Vue en coupe">' + I('scissors', 17) + ' Coupe</button>' +
  '<button data-a="tourne" title="Rotation automatique">' + I('rotate', 17) + ' Auto</button>' +
  '<button data-a="vue" title="Revenir à la vue de départ" aria-label="Vue de départ">' + I('home', 18) + '</button>' +
  '<button data-a="2d" title="Voir la photo">' + I('image', 17) + ' 2D</button>';
barre.addEventListener('pointerdown', e => e.stopPropagation());
barre.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
  const a = b.dataset.a;
  if (a === '2d') { surBasculer2D?.(); return; }
  if (a === 'coupe') { coupe = !coupe; renderer.clippingPlanes = coupe ? [plan] : []; if (actuel) cadrer(actuel); controls.autoRotate = !coupe; }
  if (a === 'tourne') controls.autoRotate = !controls.autoRotate;
  if (a === 'vue' && actuel) { cadrer(actuel); controls.autoRotate = !coupe; }
  majBarre(); sale = true;
});
function majBarre() {
  barre.querySelector('[data-a=coupe]').classList.toggle('on', coupe);
  barre.querySelector('[data-a=tourne]').classList.toggle('on', controls.autoRotate);
}
controls.addEventListener('start', () => { controls.autoRotate = false; majBarre(); surToucher?.(); });
controls.addEventListener('change', () => { sale = true; });

// --- Correspondance raccord de l'app → pièce du catalogue Conduits 3D ---
const val = s => { const m = String(s).match(/(\d+)\s*\/\s*(\d+)|(\d+(?:[.,]\d+)?)/); return !m ? NaN : m[1] ? m[1] / m[2] : parseFloat(m[3].replace(',', '.')); };
const proche = (liste, v) => liste.reduce((a, b) => Math.abs(val(b) - v) < Math.abs(val(a) - v) ? b : a);
const procheCombo = (combos, a, b) => combos.reduce((x, y) => {
  const d = k => { const [p, q] = k.split('|'); return Math.abs(val(p) - a) + Math.abs(val(q) - b); };
  return d(y) < d(x) ? y : x;
});
const SIMPLE = { coude90: 'coude90', coude45: 'coude45', te: 'te', manchon: 'manchon', union: 'union', capuchon: 'capuchon', bouchon: 'bouchon',
  cu_manchon: 'cu-manchon', cu_union: 'cu-union', cu_coude90: 'cu-coude90', cu_coude45: 'cu-coude45', cu_capuchon: 'cu-capuchon' };
const DOUBLE = { reduit: 'reducteur', adcuivre: 'cu-adaptM', adcuivreF: 'cu-adaptF', adsae: 'tb-sae-m', adinv: 'tb-if-m', adcomp: 'tb-comp-m' };
function combosDe(e) {
  if (e.combinaisons) return e.combinaisons;
  const out = []; for (const a of e.listeTailles) for (const b of (e.listeTaillesB || [])) out.push(`${a}|${b}`); return out;
}
// Pièce 3D la plus proche des dimensions demandées (null = pas de modèle : on garde la photo)
export function spec(f) {
  const d = f.dims || [];
  if (SIMPLE[f.id]) { const cle = SIMPLE[f.id], e = CATALOGUE[cle]; return { cle, t: proche(e.listeTailles, val(d[0])) }; }
  if (f.id === 'mamcourt' || f.id === 'mamlong') {
    const t = proche(['1/4', '3/8', '1/2', '3/4'], val(d[0])), ls = RACCORDS_NPT.mamelon.tailles[t].longueurs;
    return { cle: 'mamelon', t, L: f.id === 'mamcourt' ? ls[0] : proche(ls.map(String), val(d[1]) || 3) * 1 };
  }
  if (DOUBLE[f.id]) {
    const cle = DOUBLE[f.id], e = CATALOGUE[cle], [t, tb] = procheCombo(combosDe(e), val(d[0]), val(d[1] ?? d[0])).split('|');
    return { cle, t, tb };
  }
  return null;
}
export const aUnModele = f => !!spec(f);

const cache = new Map();
function modele(s) {
  const k = `${s.cle}|${s.t}|${s.L}|${s.tb}`;
  if (!cache.has(k)) {
    const o = CATALOGUE[s.cle].construire(s.t, s.L, s.tb, {});
    const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3());
    const g = new THREE.Group(); o.position.sub(c); g.add(o);
    g.userData.r = b.getBoundingSphere(new THREE.Sphere()).radius;
    const t = b.getSize(new THREE.Vector3()).toArray();   // axe le plus mince = normale du plan de coupe (plan qui contient les axes du raccord)
    g.userData.k = 2;   // convention du catalogue : pièces droites sur l’axe X, coudes et té dans le plan XY -> plan de coupe z = 0
    cache.set(k, g);
  }
  return cache.get(k);
}

const DIR = new THREE.Vector3(2.2, 1.6, 2.6).normalize();
let actuel = null, boite = null, enMarche = false, cleActuelle = null, sale = true, obs = null;

function cadrer(g, marge = 1.08) {
  const v = THREE.MathUtils.degToRad(camera.fov / 2), h = Math.atan(Math.tan(v) * camera.aspect);
  const r = g.userData.r, dist = r / Math.sin(Math.min(v, h)) * marge;
  controls.target.set(0, 0, 0); if (coupe && marge > 1) planCoupe(g);
  camera.position.copy(coupe && marge > 1 ? dirCoupe(g) : DIR).multiplyScalar(dist);
  camera.near = dist / 50; camera.far = dist * 10; camera.updateProjectionMatrix();
  controls.minDistance = dist * 0.4; controls.maxDistance = dist * 3; controls.update(); sale = true;
}
function taille() {
  if (!boite) return;
  const w = boite.clientWidth, h = boite.clientHeight; if (!w || !h) return;
  // Ignore les micro-changements (barre d'adresse du téléphone qui apparaît/disparaît au défilement)
  const cw = renderer.domElement.width / renderer.getPixelRatio(), ch = renderer.domElement.height / renderer.getPixelRatio();
  if (Math.abs(cw - w) < 2 && Math.abs(ch - h) < 2) return;
  const neuf = Math.abs(camera.aspect - w / h) > 0.08;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (neuf && actuel) cadrer(actuel);
  renderer.render(scene, camera);   // redessine tout de suite : setSize vide le canvas (sinon scintillement)
  sale = true;
}
// On ne redessine que si quelque chose a changé (économise la pile sur téléphone).
function boucle() {
  if (!boite) { enMarche = false; return; }
  if (controls.update()) sale = true;
  if (sale) {
    renderer.render(scene, camera); sale = false;
  }
  requestAnimationFrame(boucle);
}

// Affiche le modèle de f dans la boîte « box ». Renvoie false s'il n'y a pas de modèle.
export function attach(box, f, rappels = {}) {
  const s = f && spec(f);
  if (!s) { detach(); return false; }
  surBasculer2D = rappels.versPhoto || null; surToucher = rappels.toucher || null;
  const k = JSON.stringify(s);
  box.classList.add('has3d');
  if (box !== boite) {
    detach(); boite = box; box.classList.add('has3d');
    box.appendChild(canvas); box.appendChild(barre);
    obs = new ResizeObserver(taille); obs.observe(box); taille();
  }
  if (k !== cleActuelle) {
    if (actuel) scene.remove(actuel);
    actuel = modele(s); scene.add(actuel); cadrer(actuel); controls.autoRotate = !coupe; cleActuelle = k;
  }
  majBarre(); sale = true;
  if (!enMarche) { enMarche = true; requestAnimationFrame(boucle); }
  return true;
}
export function detach() {
  if (boite) { boite.classList.remove('has3d'); canvas.remove(); barre.remove(); obs?.disconnect(); }
  boite = null; cleActuelle = null;
}

// Image fixe d'une pièce (galerie, icônes). Renvoie une URL de données WebP/PNG, ou null.
export function rendu(s, W = 480, H = 360, marge = 0.78, type = 'image/webp') {
  if (!s) return null;
  const pr = renderer.getPixelRatio(), cp = renderer.clippingPlanes, avant = actuel;
  renderer.setPixelRatio(1); renderer.clippingPlanes = [];
  if (avant) scene.remove(avant);
  const g = modele(s); scene.add(g);
  renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); cadrer(g, marge);
  renderer.render(scene, camera);
  const url = canvas.toDataURL(type, 0.92);          // dans la même tâche que le rendu
  scene.remove(g);
  if (avant) scene.add(avant);
  renderer.setPixelRatio(pr); renderer.clippingPlanes = cp;
  taille(); if (avant) cadrer(avant);
  return url;
}
export const vignette = (f, ...r) => rendu(spec(f), ...r);
