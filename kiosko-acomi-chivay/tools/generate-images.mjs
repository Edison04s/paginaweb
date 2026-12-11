/* ============================================================
   Kiosko ACOMI · Pasaje Artesanal — tools/generate-images.mjs
   Ilustraciones SVG (800x600) de los bordados de wititi.
   Estilo (según foto de referencia del kiosko): banda celeste
   bordada en hilo rojo, flores concéntricas de colores,
   picaflor andino y trenza de lentejuela dorada sobre la tela.
   Uso:  node tools/generate-images.mjs
   ============================================================ */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = {};
eval(readFileSync(join(ROOT, "assets/js/data.js"), "utf8"));
const PRODUCTS = window.PRODUCTS;

const DARK = "#3a2030";
const CREAM = "#fffdf5";
const GOLD = "#e3a81c";
const GOLD_D = "#b8860b";
const RED = "#c1272d";
const BLUE_BAND = "#a8d8ea";
const TEAL = "#0f766e";
const GREEN = "#1d9e4b";

/* Motivo por id: [tipo, color de la tela] */
const ART = {
  1: ["skirt", "#ec6aa8"], 2: ["skirt", "#d6336c"], 3: ["skirt", "#12a594"],
  4: ["bodice", "#d6336c"], 5: ["bodice", "#9b1b30"],
  6: ["shirt", "#fdf6ec"], 7: ["shirt", "#fdf6ec"],
  8: ["montera", "#7b1fa2"], 9: ["montera", "#1565c0"],
  10: ["outfit", "#d6336c"], 11: ["shawl", "#ec6aa8"], 12: ["belt", "#6d4525"]
};

/* Trenza de lentejuelas doradas (el borde de oro de la foto) */
const goldTrim = (x1, x2, y, n = 16, r = 13) =>
  Array.from({ length: n }, (_, i) => {
    const x = x1 + ((x2 - x1) * i) / (n - 1);
    return `<circle cx="${x.toFixed(1)}" cy="${y}" r="${r}" fill="#f6c945" fill-opacity=".35" stroke="${GOLD_D}" stroke-width="4"/>`;
  }).join("");

/* Flor concéntrica bordada: pétalos + anillos de colores */
const concFlower = (x, y, r, cols = [RED, "#ffffff", GOLD, RED]) => {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return `<circle cx="${(x + Math.cos(a) * r * .82).toFixed(1)}" cy="${(y + Math.sin(a) * r * .82).toFixed(1)}" r="${(r * .38).toFixed(1)}" fill="${cols[0]}"/>`;
  }).join("");
  return `${petals}
    <circle cx="${x}" cy="${y}" r="${(r * .7).toFixed(1)}" fill="${cols[1]}"/>
    <circle cx="${x}" cy="${y}" r="${(r * .46).toFixed(1)}" fill="${cols[2]}"/>
    <circle cx="${x}" cy="${y}" r="${(r * .24).toFixed(1)}" fill="${cols[3]}"/>`;
};

/* Picaflor andino bordado (estilo foto): cuerpo verde, ala azul,
   cabeza blanca, pico largo, cola de colores y remolino. */
const bird = (x, y, s = 1, flip = 1) => `
  <g transform="translate(${x},${y}) scale(${flip * s},${s})">
    <polygon points="-58,22 -118,58 -104,30 -124,52 -66,8" fill="${RED}" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="-52,32 -102,74 -78,40" fill="#1565c0"/>
    <path d="M-64,16 Q-24,-52 38,-40 Q84,-28 68,12 Q44,54 -22,48 Q-70,40 -64,16 Z" fill="${GREEN}" stroke="${RED}" stroke-width="4"/>
    <path d="M-42,6 Q-6,-34 42,-14 Q14,26 -42,6 Z" fill="#1565c0"/>
    <path d="M-26,16 Q0,-6 34,4" fill="none" stroke="${GOLD}" stroke-width="7"/>
    <path d="M-16,32 Q16,44 48,24" fill="none" stroke="${GOLD}" stroke-width="6"/>
    <path d="M-6,20 Q18,26 30,12" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="56" cy="-30" r="25" fill="#ffffff" stroke="${RED}" stroke-width="4"/>
    <polygon points="74,-36 128,-20 74,-8" fill="#ffffff" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="64" cy="-34" r="5.5" fill="${DARK}"/>
    <path d="M40,-52 Q18,-72 2,-66 M52,-54 Q44,-80 28,-80" fill="none" stroke="#1565c0" stroke-width="8" stroke-linecap="round"/>
    <path d="M44,-50 Q62,-70 78,-62" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
  </g>`;

/* Fila de puntitos rojos tipo pespunte */
const dotRow = (x1, x2, y, n, r = 4.5, color = RED) =>
  Array.from({ length: n }, (_, i) =>
    `<circle cx="${(x1 + ((x2 - x1) * i) / (n - 1)).toFixed(1)}" cy="${y}" r="${r}" fill="${color}"/>`).join("");

/* Banda celeste bordada como la de la foto, dentro de un polígono dado.
   pts: [[x1,y1],[x2,y1],[x3,y2],[x4,y2]] (trapecio) */
function embroideredBand(pts) {
  const [[x1, y1], [x2, y1b], [x3, y2], [x4, y2b]] = [pts[0], pts[1], pts[2], pts[3]];
  const attr = `${pts.map(p => p.join(",")).join(" ")}`;
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, h = y2 - y1;
  const inset = 10;
  const inner = `${x1 + inset},${y1 + inset} ${x2 - inset},${y1 + inset} ${x3 - inset * 1.4},${y2 - inset} ${x4 + inset * 1.4},${y2 - inset}`;
  return `
    <polygon points="${attr}" fill="${BLUE_BAND}" stroke="${RED}" stroke-width="4"/>
    <polygon points="${inner}" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="9 7"/>
    ${goldTrim(x1 + 14, x2 - 14, y1 + 16, 14, 11)}
    ${concFlower(cx - (x2 - x1) * .32, cy + 2, h * .3)}
    ${concFlower(cx - (x2 - x1) * .08, cy - h * .14, h * .2, [TEAL, "#ffffff", "#1565c0", GOLD])}
    ${bird(cx + (x2 - x1) * .22, cy + 4, Math.max(.4, h / 260))}
    ${dotRow(x4 + 26, x3 - 26, y2 - 16, 12)}`;
}

const skirt = (a) => `
  <rect x="-92" y="-152" width="184" height="34" rx="6" fill="${DARK}"/>
  <path d="M-92,-118 L92,-118 L196,130 Q0,164 -196,130 Z" fill="${a}"/>
  <path d="M-92,-118 L92,-118 L196,130 Q0,164 -196,130 Z" fill="none" stroke="${DARK}" stroke-width="5"/>
  ${concFlower(-72, -64, 24)}${concFlower(0, -78, 30, [BLUE_BAND, "#ffffff", RED, GOLD])}${concFlower(72, -64, 24, [GREEN, "#ffffff", GOLD, TEAL])}
  ${embroideredBand([[-150, 8], [150, 8], [178, 108], [-178, 108]])}`;

const bodice = (a) => `
  <path d="M-96,-128 L96,-128 L78,28 L0,142 L-78,28 Z" fill="${a}" stroke="${DARK}" stroke-width="5" stroke-linejoin="round"/>
  ${embroideredBand([[-90, -118], [90, -118], [80, -28], [-80, -28]])}
  ${concFlower(0, 42, 30)}
  ${dotRow(-52, 52, 104, 7)}`;

const shirt = () => `
  <polygon points="-70,-128 -132,98 -78,118 -52,26" fill="#fdf6ec" stroke="${DARK}" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="70,-128 132,98 78,118 52,26" fill="#fdf6ec" stroke="${DARK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-72,-128 L72,-128 L72,130 L-72,130 Z" fill="#fdf6ec" stroke="${DARK}" stroke-width="5"/>
  <polygon points="-28,-128 28,-128 0,-70" fill="${CREAM}" stroke="${DARK}" stroke-width="4"/>
  ${embroideredBand([[-72, -66], [72, -66], [72, -4], [-72, -4]])}
  ${concFlower(-100, 36, 20)}${concFlower(100, 36, 20, [TEAL, "#ffffff", GOLD, RED])}
  <rect x="-72" y="112" width="144" height="16" fill="${GOLD}"/>`;

const montera = (a) => `
  <ellipse cx="0" cy="68" rx="200" ry="52" fill="${a}" stroke="${DARK}" stroke-width="5"/>
  <path d="M-128,54 A128 128 0 0 1 128,54 L128,68 A128 52 0 0 1 -128,68 Z" fill="${a}" stroke="${DARK}" stroke-width="5"/>
  <polygon points="-126,16 126,16 132,54 -132,54" fill="${BLUE_BAND}" stroke="${RED}" stroke-width="4"/>
  ${goldTrim(-118, 118, 22, 13, 10)}
  ${concFlower(-72, 38, 17)}${concFlower(0, 36, 20, [GREEN, "#ffffff", GOLD, RED])}${concFlower(72, 38, 17, [TEAL, "#ffffff", "#1565c0", GOLD])}
  ${dotRow(-160, 160, 70, 15, 5, GOLD)}`;

const outfit = () => `
  <g transform="translate(0,-132) scale(.45)">${montera("#7b1fa2")}</g>
  <g transform="translate(0,-42) scale(.55)">${bodice("#d6336c")}</g>
  <g transform="translate(0,98) scale(.62)">${skirt("#ec6aa8")}</g>`;

function motif(kind, a) {
  switch (kind) {
    case "skirt": return skirt(a);
    case "bodice": return bodice(a);
    case "shirt": return shirt();
    case "montera": return montera(a);
    case "outfit": return outfit();
    case "shawl": return `
      <polygon points="-202,-118 202,-118 170,106 -170,106" fill="${a}" stroke="${DARK}" stroke-width="5"/>
      ${embroideredBand([[-196, -88], [196, -88], [184, 44], [-184, 44]])}
      ${Array.from({ length: 13 }, (_, i) => `<line x1="${-168 + i * 28}" y1="106" x2="${-168 + i * 28}" y2="142" stroke="${DARK}" stroke-width="5"/>`).join("")}`;
    case "belt": return `
      <rect x="-208" y="-54" width="416" height="108" rx="14" fill="${a}" stroke="${DARK}" stroke-width="5"/>
      ${embroideredBand([[-202, -48], [202, -48], [202, 48], [-202, 48]])}
      ${[-196, 196].map(x => `<line x1="${x}" y1="10" x2="${x + (x < 0 ? -24 : 24)}" y2="58" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>`).join("")}`;
    default: return "";
  }
}

/* Detalle grande del bordado (como la foto de referencia) */
function detailSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="520" viewBox="0 0 1200 520" role="img" aria-label="Detalle del bordado artesanal: banda celeste con flores y picaflor, con trenza de lentejuela dorada">
  <title>Detalle del bordado — Kiosko ACOMI, Chivay</title>
  <rect width="1200" height="520" fill="#f2a0c0"/>
  ${goldTrim(20, 1180, 52, 34, 26)}
  ${goldTrim(20, 1180, 472, 34, 26)}
  <rect x="24" y="96" width="1152" height="332" fill="${BLUE_BAND}" stroke="${RED}" stroke-width="6"/>
  <rect x="42" y="114" width="1116" height="296" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="12 9"/>
  ${concFlower(150, 180, 62)}
  ${concFlower(270, 300, 78)}
  ${concFlower(140, 340, 46, [TEAL, "#ffffff", "#1565c0", GOLD])}
  ${concFlower(330, 150, 40, [GREEN, "#ffffff", GOLD, RED])}
  ${concFlower(420, 320, 52, ["#1565c0", "#ffffff", GOLD, RED])}
  ${concFlower(1050, 330, 54)}
  <path d="M70,260 Q170,210 260,250" fill="none" stroke="${GREEN}" stroke-width="10" stroke-linecap="round"/>
  <ellipse cx="120" cy="238" rx="26" ry="13" fill="${GREEN}" transform="rotate(-24 120 238)"/>
  <ellipse cx="190" cy="242" rx="26" ry="13" fill="${GREEN}" transform="rotate(18 190 242)"/>
  <path d="M470,220 q30,-40 70,-18" fill="none" stroke="${RED}" stroke-width="7"/>
  <path d="M520,340 q44,26 78,-2" fill="none" stroke="${RED}" stroke-width="7"/>
  ${bird(760, 262, 2.1)}
  ${dotRow(80, 1120, 396, 26, 7)}
</svg>`;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const slugify = (t) =>
  t.toLowerCase().replace(/'/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
   .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function productSVG(p) {
  const [kind, accent] = ART[p.id];
  const [c1, c2] = p.colors;
  const strip = Array.from({ length: 20 }, (_, i) =>
    `<polygon points="${i * 40},0 ${i * 40 + 20},22 ${i * 40 + 40},0 ${i * 40 + 40},10 ${i * 40 + 20},32 ${i * 40},10" fill="${i % 2 ? accent : GOLD}" opacity=".9"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" role="img" aria-label="Ilustración de ${esc(p.name)} con bordados de flores y picaflor">
  <title>${esc(p.name)} — Bordados de wititi, Chivay</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".8"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect width="800" height="34" fill="${DARK}"/>
  ${strip}
  <circle cx="400" cy="302" r="222" fill="url(#sun)"/>
  <circle cx="400" cy="302" r="188" fill="none" stroke="${accent}" stroke-opacity=".4" stroke-width="3"/>
  <ellipse cx="400" cy="484" rx="255" ry="22" fill="#000" opacity=".10"/>
  <g transform="translate(400,308)">${motif(kind, accent)}</g>
  <rect y="516" width="800" height="84" fill="${DARK}"/>
  <text x="400" y="562" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" letter-spacing="3" fill="${CREAM}">${esc(p.material.toUpperCase())}</text>
</svg>`;
}

mkdirSync(join(ROOT, "assets/img/products"), { recursive: true });
for (const p of PRODUCTS) {
  const file = `${slugify(p.name)}.svg`;
  writeFileSync(join(ROOT, "assets/img/products", file), productSVG(p));
  console.log("product:", file, file === p.image.split("/").pop() ? "OK" : "REVISAR vs " + p.image);
}
writeFileSync(join(ROOT, "assets/img/products/detalle-bordado.svg"), detailSVG());
console.log("detail: detalle-bordado.svg OK");
