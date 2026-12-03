// Genera las ilustraciones vectoriales (SVG) de la web de Aurelia.
// Uso: node img/generate.mjs   -> escribe los .svg junto a este archivo.
const { writeFileSync, mkdirSync } = require("node:fs");
const { dirname, join } = require("node:path");

const ROOT = __dirname;

/* ------------------------------ paleta ------------------------------ */
const C = {
    night: "#0d1a14",
    ink: "#122b1e",
    green: "#1b3a2b",
    olive: "#2f5a3f",
    sage: "#6d8f72",
    mint: "#a9c3ab",
    cream: "#f2ece1",
    linen: "#e3d9c6",
    gold: "#c9a45c",
    goldDeep: "#9c7a37",
    ember: "#e08a3c",
    emberDeep: "#a84f22",
    clay: "#b45a3c",
    wine: "#5c1f2a",
    brass: "#8c6b3f",
};

/* --------------------------- utilidades ----------------------------- */
const rnd = (seed) => {
    // generador pseudoaleatorio determinista (mulberry32)
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

const wrap = (w, h, inner, { title = "", desc = "", bg = C.night } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
  <title id="t">${title}</title>
  <desc id="d">${desc}</desc>
  <defs>
    <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.night}" stop-opacity=".45"/>
      <stop offset=".45" stop-color="${C.night}" stop-opacity="0"/>
      <stop offset="1" stop-color="${C.night}" stop-opacity=".7"/>
    </linearGradient>
    <linearGradient id="warm" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="${C.ember}" stop-opacity=".55"/>
      <stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="${C.gold}" stop-opacity=".75"/>
      <stop offset=".45" stop-color="${C.ember}" stop-opacity=".28"/>
      <stop offset="1" stop-color="${C.ember}" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope=".06"/></feComponentTransfer>
      <feComposite operator="over" in2="SourceGraphic"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${inner}
  <rect width="${w}" height="${h}" fill="url(#vignette)"/>
</svg>`;

/* silueta humana reutilizable: cabeza + hombros */
const figure = (x, y, s = 1, fill = C.night, op = 0.55) => `
  <g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}">
    <circle cx="0" cy="-64" r="42"/>
    <path d="M-96 150c0-58 42-96 96-96s96 38 96 96z"/>
  </g>`;

/* --------------------------- 1. SALA (hero) -------------------------- */
function hero() {
    const w = 1200, h = 1500, r = rnd(11);
    let lamps = "";
    for (let i = 0; i < 7; i++) {
        const x = 150 + i * 150, y = 300 + (i % 3) * 46;
        lamps += `<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="${C.goldDeep}" stroke-width="2" opacity=".5"/>
      <circle cx="${x}" cy="${y}" r="120" fill="url(#glow)" opacity=".7"/>
      <path d="M${x - 26} ${y} h52 l-10 34 h-32 z" fill="${C.gold}" opacity=".9"/>
      <circle cx="${x}" cy="${y + 40}" r="7" fill="${C.cream}" opacity=".9"/>`;
    }
    let arches = "";
    for (let i = 0; i < 3; i++) {
        const x = 120 + i * 380;
        arches += `<path d="M${x} 760V470a160 160 0 0 1 320 0v290z" fill="${C.night}" opacity=".65" stroke="${C.goldDeep}" stroke-width="3"/>`;
    }
    // mesa larga con velas
    let chairs = "";
    for (let i = 0; i < 9; i++) {
        const x = 130 + i * 120;
        chairs += `<rect x="${x}" y="1010" width="76" height="210" rx="26" fill="${C.night}" opacity=".85"/>`;
    }
    let candles = "";
    for (let i = 0; i < 11; i++) {
        const x = 120 + i * 96;
        candles += `<rect x="${x}" y="930" width="8" height="46" rx="3" fill="${C.cream}" opacity=".9"/>
      <circle cx="${x + 4}" cy="920" r="46" fill="url(#glow)" opacity=".55"/>
      <ellipse cx="${x + 4}" cy="912" rx="4" ry="9" fill="${C.gold}"/>`;
    }
    let glass = "";
    for (let i = 0; i < 12; i++) {
        const x = 96 + i * 88 + (r() - 0.5) * 18;
        glass += `<path d="M${x} 940 l6-34 h14 l6 34 q-13 10 -26 0z" fill="${C.mint}" opacity=".35" stroke="${C.cream}" stroke-width="1.2" stroke-opacity=".4"/>`;
    }
    return wrap(w, h, `
    ${lamps}
    ${arches}
    <rect x="0" y="700" width="${w}" height="260" fill="${C.ink}" opacity=".5"/>
    ${figure(200, 800, 1.15)}${figure(980, 780, 1.2)}${figure(600, 860, 1)}
    <ellipse cx="600" cy="1300" rx="700" ry="300" fill="${C.ink}" opacity=".75"/>
    <rect x="70" y="970" width="1060" height="26" rx="10" fill="${C.linen}" opacity=".9"/>
    <rect x="70" y="996" width="1060" height="120" fill="${C.cream}" opacity=".14"/>
    <rect x="70" y="970" width="1060" height="26" rx="10" fill="url(#warm)" opacity=".5"/>
    ${glass}${candles}
    <g opacity=".9">${chairs}</g>
    <rect x="0" y="0" width="${w}" height="${h}" filter="url(#grain)" opacity=".5" fill="none"/>
  `, {
        title: "Sala de Aurelia",
        desc: "Comedor iluminado con velas, mesa larga puesta para cenar y arcos de una casa granadina.",
    });
}

/* ------------------------ 2. CHEF FUNDADORA ------------------------- */
function founder() {
    const w = 1000, h = 1250;
    return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${C.green}"/>
    <path d="M0 900h1000v350H0z" fill="${C.ink}" opacity=".7"/>
    <path d="M120 0h760v900H120z" fill="${C.night}" opacity=".35"/>
    <path d="M120 760V420a380 380 0 0 1 760 0v340z" fill="none" stroke="${C.gold}" stroke-width="4" opacity=".55"/>
    <circle cx="500" cy="420" r="230" fill="url(#glow)" opacity=".55"/>
    <!-- figura -->
    <g fill="${C.cream}" opacity=".92">
      <path d="M250 900c0-170 112-268 250-268s250 98 250 268z"/>
      <path d="M430 640h140v-40H430z"/>
    </g>
    <circle cx="500" cy="400" r="108" fill="${C.linen}"/>
    <path d="M392 380a108 108 0 0 1 216 0z" fill="${C.green}" opacity=".9"/>
    <circle cx="500" cy="330" r="60" fill="${C.cream}" opacity=".95"/>
    <path d="M330 900h340" stroke="${C.gold}" stroke-width="3" opacity=".6"/>
    <path d="M470 620h60l-10 120h-40z" fill="${C.clay}" opacity=".8"/>
  `, {
        title: "Retrato de la chef fundadora",
        desc: "Silueta de la chef con chaquetilla blanca delante de un arco dorado.",
        bg: C.green,
    });
}

/* --------------------------- 3. HORNO ------------------------------- */
function oven() {
    const w = 1000, h = 1250, r = rnd(5);
    let bricks = "";
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 8; col++) {
            const x = col * 130 + (row % 2 ? 65 : 0) - 30;
            const y = 120 + row * 74;
            bricks += `<rect x="${x}" y="${y}" width="122" height="66" rx="6" fill="${C.clay}" opacity="${(0.12 + r() * 0.16).toFixed(2)}" stroke="${C.night}" stroke-opacity=".25"/>`;
        }
    }
    let sparks = "";
    for (let i = 0; i < 26; i++) {
        sparks += `<circle cx="${380 + r() * 240}" cy="${700 + r() * 180}" r="${1.5 + r() * 3}" fill="${C.gold}" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`;
    }
    return wrap(w, h, `
    ${bricks}
    <rect x="0" y="0" width="${w}" height="${h}" fill="${C.night}" opacity=".55"/>
    <circle cx="500" cy="820" r="330" fill="url(#glow)"/>
    <path d="M250 1040V760a250 250 0 0 1 500 0v280z" fill="${C.night}" stroke="${C.clay}" stroke-width="10"/>
    <path d="M300 1040V770a200 200 0 0 1 400 0v270z" fill="url(#warm)"/>
    <ellipse cx="500" cy="1030" rx="170" ry="40" fill="${C.ember}" opacity=".55"/>
    <path d="M420 1020q30-70 80-90t80 90z" fill="${C.emberDeep}" opacity=".85"/>
    ${sparks}
    <rect x="120" y="1040" width="760" height="20" rx="8" fill="${C.linen}" opacity=".35"/>
  `, {
        title: "Horno de leña original",
        desc: "Horno de ladrillo con brasas de encina encendidas y chispas subiendo.",
    });
}

/* ---------------------- 4-8. PLATOS (menú) -------------------------- */
function plateBase(w, h) {
    return `
    <ellipse cx="${w / 2}" cy="${h / 2 + 20}" rx="${w * 0.42}" ry="${h * 0.36}" fill="${C.ink}" opacity=".85"/>
    <ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.40}" ry="${h * 0.34}" fill="${C.cream}" opacity=".96"/>
    <ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.29}" ry="${h * 0.24}" fill="${C.linen}" opacity=".55"/>`;
}

const dish1 = () => {
    const w = 1200, h = 900;
    let drops = "";
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        drops += `<circle cx="${600 + Math.cos(a) * 190}" cy="${450 + Math.sin(a) * 150}" r="${4 + (i % 3) * 3}" fill="${C.emberDeep}" opacity=".7"/>`;
    }
    return wrap(w, h, `${plateBase(w, h)}
    <path d="M420 470q80-90 190-60t180 20q60 40 0 90t-200 60q-120-10-170-110z" fill="${C.clay}" opacity=".85"/>
    <path d="M480 470q60-60 130-40t110 20" stroke="${C.ember}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M520 520q60 30 150 20" stroke="${C.cream}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
    ${drops}
    <g stroke="${C.olive}" stroke-width="5" fill="none" opacity=".9">
      <path d="M700 400q30-60 10-100"/><path d="M720 402q50-40 40-90"/>
    </g>`, {
        title: "Gamba roja de Motril",
        desc: "Gamba roja sobre salsa de tomate fermentado en un plato claro.",
    });
};

const dish2 = () => {
    const w = 1200, h = 900;
    return wrap(w, h, `
    <ellipse cx="600" cy="460" rx="400" ry="230" fill="${C.ink}" opacity=".85"/>
    <ellipse cx="600" cy="440" rx="380" ry="215" fill="${C.cream}" opacity=".95"/>
    <ellipse cx="600" cy="440" rx="310" ry="170" fill="${C.gold}" opacity=".85"/>
    <ellipse cx="600" cy="430" rx="290" ry="155" fill="${C.goldDeep}" opacity=".55"/>
    <ellipse cx="600" cy="430" rx="120" ry="66" fill="${C.cream}" opacity=".95"/>
    <ellipse cx="600" cy="420" rx="58" ry="34" fill="${C.gold}" opacity=".9"/>
    <ellipse cx="588" cy="412" rx="22" ry="12" fill="${C.cream}" opacity=".8"/>
    <g fill="none" stroke="${C.cream}" stroke-width="2" opacity=".25">
      <ellipse cx="600" cy="430" rx="200" ry="105"/><ellipse cx="600" cy="430" rx="255" ry="138"/>
    </g>
    <circle cx="860" cy="300" r="3" fill="${C.cream}" opacity=".6"/>
    <circle cx="330" cy="560" r="3" fill="${C.cream}" opacity=".6"/>`, {
        title: "Consomé de Trevélez",
        desc: "Consomé dorado en cuenco hondo con un huevo de codorniz escalfado.",
    });
};

const dish3 = () => {
    const w = 1200, h = 900, r = rnd(21);
    let herbs = "";
    for (let i = 0; i < 18; i++) {
        const x = 420 + r() * 360, y = 380 + r() * 160;
        herbs += `<ellipse cx="${x}" cy="${y}" rx="14" ry="7" fill="${C.mint}" opacity=".9" transform="rotate(${r() * 180} ${x} ${y})"/>`;
    }
    return wrap(w, h, `${plateBase(w, h)}
    <path d="M400 520q-20-120 80-150t200 10q100 30 90 130t-190 70q-160 20-180-60z" fill="${C.wine}" opacity=".9"/>
    <path d="M440 470q80-50 170-30t120 50" stroke="${C.clay}" stroke-width="9" fill="none" opacity=".8" stroke-linecap="round"/>
    <path d="M760 380q80-10 120 40t-10 90q-60 20-100-20z" fill="${C.ink}" opacity=".75"/>
    <ellipse cx="820" cy="430" rx="90" ry="40" fill="${C.olive}" opacity=".9"/>
    ${herbs}`, {
        title: "Cordero de la Alpujarra",
        desc: "Cordero asado con berenjena ahumada y hojas de menta fresca.",
    });
};

const dish4 = () => {
    const w = 1200, h = 900, r = rnd(33);
    const colors = [C.ember, C.olive, C.clay, C.gold, C.sage, C.wine];
    let veg = "";
    for (let i = 0; i < 22; i++) {
        const a = r() * Math.PI * 2, d = r() * 230;
        const x = 600 + Math.cos(a) * d, y = 450 + Math.sin(a) * d * 0.7;
        const c = colors[i % colors.length];
        const t = r();
        veg += t > 0.66
            ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(10 + r() * 14).toFixed(0)}" fill="${c}" opacity=".9"/>`
            : `<rect x="${(x - 22).toFixed(0)}" y="${(y - 10).toFixed(0)}" width="${(30 + r() * 30).toFixed(0)}" height="${(14 + r() * 14).toFixed(0)}" rx="8" fill="${c}" opacity=".9" transform="rotate(${(r() * 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
    }
    return wrap(w, h, `${plateBase(w, h)}
    <ellipse cx="600" cy="450" rx="270" ry="160" fill="${C.linen}" opacity=".9"/>
    ${veg}
    <path d="M600 300q20-50 60-60" stroke="${C.mint}" stroke-width="6" fill="none"/>`, {
        title: "Huerta de la Vega",
        desc: "Hortalizas de colores sobre crema de almendra.",
    });
};

const dish5 = () => {
    const w = 1200, h = 900, r = rnd(44);
    let crumble = "";
    for (let i = 0; i < 40; i++) {
        crumble += `<circle cx="${(520 + r() * 180).toFixed(0)}" cy="${(420 + r() * 110).toFixed(0)}" r="${(2 + r() * 5).toFixed(0)}" fill="${C.goldDeep}" opacity=".8"/>`;
    }
    return wrap(w, h, `${plateBase(w, h)}
    <path d="M470 520q40-140 130-140t130 140z" fill="${C.gold}" opacity=".92"/>
    <path d="M500 500q40-100 100-100t100 100z" fill="${C.ember}" opacity=".75"/>
    <circle cx="600" cy="380" r="52" fill="${C.cream}"/>
    <circle cx="600" cy="380" r="52" fill="none" stroke="${C.gold}" stroke-width="3"/>
    <path d="M560 360q40-30 80 0" stroke="${C.linen}" stroke-width="5" fill="none"/>
    <path d="M760 430q60-30 90 20t-40 80q-60 10-70-50z" fill="${C.ember}" opacity=".85"/>
    <path d="M800 450a40 40 0 0 1 40 40" stroke="${C.cream}" stroke-width="3" fill="none"/>
    ${crumble}`, {
        title: "Naranjal, postre de naranja",
        desc: "Postre de naranja con helado y migas de almendra.",
    });
};

/* -------------------- 9-14. EQUIPO (retratos) ----------------------- */
function portrait(seed, tone, { title, desc, coat = C.cream }) {
    const w = 800, h = 1000, r = rnd(seed);
    const hair = ["#241d16", "#171412", "#3d2b1c", "#5a3f24"][seed % 4];
    const style = seed % 3; // 0 moño, 1 pelo corto, 2 pelo largo
    let steam = "";
    for (let i = 0; i < 3; i++) {
        steam += `<path d="M${330 + i * 60} 760q-24-70 12-120" stroke="${C.cream}" stroke-width="7" fill="none" opacity=".22" stroke-linecap="round"/>`;
    }
    const hairShape = style === 0
        ? `<path d="M286 316a114 114 0 0 1 228 0q-60-46-114-46t-114 46z" fill="${hair}"/>
           <circle cx="400" cy="188" r="38" fill="${hair}"/>`
        : style === 1
        ? `<path d="M282 330a118 118 0 0 1 236 0q-30-64-118-64t-118 64z" fill="${hair}"/>`
        : `<path d="M280 330a120 120 0 0 1 240 0q-20-70-120-70t-120 70z" fill="${hair}"/>
           <path d="M282 330q-26 150 10 230q40-40 22-150z" fill="${hair}"/>
           <path d="M518 330q26 150-10 230q-40-40-22-150z" fill="${hair}"/>`;
    return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${tone}"/>
    <rect x="0" y="690" width="${w}" height="310" fill="${C.night}" opacity=".4"/>
    <circle cx="400" cy="330" r="215" fill="url(#glow)" opacity=".45"/>
    ${steam}
    <g fill="${coat}" opacity=".97">
      <path d="M150 1000c0-176 112-286 250-286s250 110 250 286z"/>
      <path d="M400 714l-70 60 70 90 70-90z" fill="${C.linen}" opacity=".9"/>
    </g>
    <path d="M400 714v286" stroke="${C.sage}" stroke-width="3" opacity=".45"/>
    <g fill="${C.sage}" opacity=".85">
      <circle cx="322" cy="840" r="6"/><circle cx="322" cy="890" r="6"/><circle cx="322" cy="940" r="6"/>
    </g>
    <rect x="336" y="646" width="128" height="76" rx="26" fill="${C.linen}" opacity=".9"/>
    <circle cx="400" cy="322" r="114" fill="${C.linen}"/>
    ${hairShape}
    <ellipse cx="356" cy="320" rx="11" ry="7" fill="${C.night}" opacity=".55"/>
    <ellipse cx="444" cy="320" rx="11" ry="7" fill="${C.night}" opacity=".55"/>
    <path d="M368 372q32 22 64 0" stroke="${C.clay}" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>
    <circle cx="400" cy="600" r="16" fill="${C.gold}" opacity=".8"/>
    <path d="M384 600h32" stroke="${C.green}" stroke-width="4"/>
  `, { title, desc, bg: tone });
}

/* ------------------- 15. EQUIPO DE COCINA (grupo) ------------------- */
function brigade() {
    const w = 1600, h = 900, r = rnd(9);
    let people = "";
    for (let i = 0; i < 8; i++) {
        const x = 130 + i * 190 + (r() - 0.5) * 26;
        const base = 760 + (i % 2) * 34;
        const s = 1 + (i % 3) * 0.08;
        const head = base - 250 * s;
        people += `
        <g fill="${C.cream}" opacity=".95">
          <path d="M${x - 108 * s} ${base}c0-96 ${48 * s}-168 ${108 * s}-168s${108 * s} 72 ${108 * s} 168z"/>
          <path d="M${x} ${base - 168 * s}l${-26 * s} ${40 * s}l${26 * s} ${50 * s}l${26 * s} ${-50 * s}z" fill="${C.linen}"/>
        </g>
        <rect x="${x - 30 * s}" y="${head + 34 * s}" width="${60 * s}" height="${34 * s}" rx="${14 * s}" fill="${C.linen}"/>
        <circle cx="${x}" cy="${head}" r="${46 * s}" fill="${C.linen}"/>
        <path d="M${x - 46 * s} ${head - 8 * s}a${46 * s} ${46 * s} 0 0 1 ${92 * s} 0z" fill="${C.night}" opacity=".55"/>
        <ellipse cx="${x - 16 * s}" cy="${head + 4 * s}" rx="${5 * s}" ry="${3.4 * s}" fill="${C.night}" opacity=".6"/>
        <ellipse cx="${x + 16 * s}" cy="${head + 4 * s}" rx="${5 * s}" ry="${3.4 * s}" fill="${C.night}" opacity=".6"/>
        <circle cx="${x}" cy="${head + 70 * s}" r="${7 * s}" fill="${C.gold}" opacity=".75"/>`;
    }
    return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${C.green}"/>
    <path d="M0 640h1600v260H0z" fill="${C.ink}" opacity=".5"/>
    <circle cx="800" cy="560" r="460" fill="url(#glow)" opacity=".4"/>
    <path d="M110 700V400a130 130 0 0 1 260 0v300z" fill="${C.night}" opacity=".5" stroke="${C.goldDeep}" stroke-width="3"/>
    <path d="M1230 700V400a130 130 0 0 1 260 0v300z" fill="${C.night}" opacity=".5" stroke="${C.goldDeep}" stroke-width="3"/>
    <rect x="60" y="812" width="1480" height="16" rx="8" fill="${C.linen}" opacity=".22"/>
    ${people}`, {
        title: "La brigada de cocina",
        desc: "El equipo de cocina en fila delante del horno de leña.",
        bg: C.green,
    });
}

/* ------------------------ 16. BODEGA / VINOS ------------------------ */
function cellar() {
    const w = 1200, h = 800, r = rnd(77);
    let slots = "";
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 10; col++) {
            const x = 60 + col * 110, y = 90 + row * 120;
            slots += `<rect x="${x}" y="${y}" width="96" height="104" rx="10" fill="${C.night}" opacity=".65"/>`;
            if (r() > 0.25) {
                const dark = r() > 0.5;
                slots += `<circle cx="${x + 48}" cy="${y + 52}" r="26" fill="${dark ? C.wine : C.olive}"/>
                          <circle cx="${x + 48}" cy="${y + 52}" r="26" fill="none" stroke="${C.goldDeep}" stroke-width="2" opacity=".7"/>
                          <circle cx="${x + 48}" cy="${y + 52}" r="9" fill="${C.gold}" opacity=".8"/>`;
            }
        }
    }
    return wrap(w, h, `
    ${slots}
    <rect x="0" y="620" width="${w}" height="180" fill="${C.ink}" opacity=".8"/>
    <g transform="translate(820 470)">
      <path d="M0 120q-70-20-70-90h140q0 70-70 90z" fill="${C.wine}" opacity=".9"/>
      <rect x="-8" y="120" width="16" height="120" fill="${C.linen}" opacity=".6"/>
      <ellipse cx="0" cy="240" rx="60" ry="10" fill="${C.linen}" opacity=".35"/>
    </g>
    <g transform="translate(990 500) scale(.8)">
      <path d="M0 120q-70-20-70-90h140q0 70-70 90z" fill="${C.olive}" opacity=".9"/>
      <rect x="-8" y="120" width="16" height="120" fill="${C.linen}" opacity=".6"/>
      <ellipse cx="0" cy="240" rx="60" ry="10" fill="${C.linen}" opacity=".35"/>
    </g>`, {
        title: "Bodega de Aurelia",
        desc: "Estanterías de madera con botellas de vino y una copa servida.",
    });
}

/* ------------------- 17. DETALLE: pan y aceite ---------------------- */
function bread() {
    const w = 900, h = 900, r = rnd(101);
    let crumbs = "";
    for (let i = 0; i < 30; i++) {
        crumbs += `<circle cx="${(200 + r() * 500).toFixed(0)}" cy="${(500 + r() * 260).toFixed(0)}" r="${(1 + r() * 4).toFixed(0)}" fill="${C.goldDeep}" opacity=".6"/>`;
    }
    return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${C.ink}"/>
    <ellipse cx="450" cy="700" rx="380" ry="140" fill="${C.night}" opacity=".7"/>
    <ellipse cx="450" cy="650" rx="330" ry="90" fill="${C.linen}" opacity=".25"/>
    <path d="M210 560q60-200 250-200t230 170q-40 130-240 140t-240-110z" fill="${C.gold}" opacity=".92"/>
    <path d="M250 520q60-130 210-130t190 110q-40 80-200 90t-200-70z" fill="${C.goldDeep}" opacity=".55"/>
    <g stroke="${C.cream}" stroke-width="6" fill="none" opacity=".7">
      <path d="M330 480q40-50 90-50"/><path d="M420 450q40-30 90-20"/>
    </g>
    <path d="M600 640q60-40 130-10t40 100q-60 50-140 10t-30-100z" fill="${C.olive}" opacity=".85"/>
    <circle cx="680" cy="690" r="34" fill="${C.mint}" opacity=".5"/>
    <g stroke="${C.mint}" stroke-width="5" fill="none" opacity=".8"><path d="M700 660q30-50 20-90"/></g>
    ${crumbs}`, {
        title: "Pan de horno y aceite",
        desc: "Hogaza de pan de masa madre con un cuenco de aceite de oliva.",
    });
}

/* ------------------- 18. DETALLE: vela y mesa ----------------------- */
function candle() {
    const w = 900, h = 1200;
    return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${C.night}"/>
    <circle cx="450" cy="420" r="330" fill="url(#glow)"/>
    <rect x="405" y="420" width="90" height="330" rx="14" fill="${C.cream}" opacity=".95"/>
    <ellipse cx="450" cy="420" rx="45" ry="14" fill="${C.linen}"/>
    <ellipse cx="450" cy="352" rx="16" ry="38" fill="${C.gold}"/>
    <ellipse cx="450" cy="366" rx="8" ry="20" fill="${C.cream}"/>
    <rect x="360" y="750" width="180" height="16" rx="8" fill="${C.goldDeep}" opacity=".8"/>
    <rect x="120" y="770" width="660" height="430" rx="20" fill="${C.linen}" opacity=".14"/>
    <g transform="translate(650 620)">
      <path d="M0 120q-70-20-70-90h140q0 70-70 90z" fill="${C.wine}" opacity=".85"/>
      <rect x="-8" y="120" width="16" height="140" fill="${C.linen}" opacity=".55"/>
    </g>
    <path d="M150 950h600" stroke="${C.cream}" stroke-width="2" opacity=".25"/>`, {
        title: "Vela y copa sobre la mesa",
        desc: "Detalle de una vela encendida y una copa de vino tinto en la mesa.",
    });
}

/* ------------------------- escritura ------------------------------- */
const files = {
    "hero.svg": hero(),
    "story-founder.svg": founder(),
    "story-oven.svg": oven(),
    "menu/dish-1.svg": dish1(),
    "menu/dish-2.svg": dish2(),
    "menu/dish-3.svg": dish3(),
    "menu/dish-4.svg": dish4(),
    "menu/dish-5.svg": dish5(),
    "team/head-chef.svg": portrait(2, C.green, { title: "Chef fundadora", desc: "Retrato de la chef fundadora con chaquetilla blanca." }),
    "team/sous-chef.svg": portrait(5, C.olive, { title: "Jefe de partida", desc: "Retrato del chef ejecutivo junto al pase." }),
    "team/pastry-chef.svg": portrait(8, C.ink, { title: "Chef de pastelería", desc: "Retrato de la pastelera terminando un postre." }),
    "team/sommelier.svg": portrait(11, C.green, { title: "Sumiller", desc: "Retrato del sumiller con una copa de vino blanco." }),
    "team/manager.svg": portrait(14, C.olive, { title: "Jefa de sala", desc: "Retrato de la jefa de sala en la entrada del restaurante." }),
    "team/kitchen-team.svg": brigade(),
    "cellar.svg": cellar(),
    "bread.svg": bread(),
    "candle.svg": candle(),
};

for (const [name, svg] of Object.entries(files)) {
    const out = join(ROOT, name);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, svg, "utf8");
    console.log("escrito", name, (svg.length / 1024).toFixed(1) + " KB");
}
