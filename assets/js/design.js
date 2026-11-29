/* Softgenie design engine — shared by the website (live), build.mjs and the admin Design studio.
   A "design" (settings.design) holds:
     colors : { left, right, accent, seamA, seamB, pattern, canvas }        (empty = theme colour)
     pages  : { all|home|services|service|blog|post|page : {
                 on, style: 'split'|'solid'|'blend', seam: 30-80, motion: 'down'|'up'|'breathe'|'still',
                 layers: [{ key, side: 'left'|'right'|'full', color, strength, size, angle }],
                 band: { key, color, strength, size, angle }, cta: { … } } }
     custom : [{ id, name, base: <shape key> | 'image', image, color, strength, size, angle }]
   designCss(design) turns it into one CSS string. Patterns are SVG, drawn at the chosen colour,
   strength, size and angle; the main banner layer moves with transform only (smooth at 60/120 Hz). */

const enc = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const dot = (x, y, r = 1.6, o = 0.5) => `<circle cx='${x}' cy='${y}' r='${r}' fill='C' fill-opacity='${o}' stroke='none'/>`;
const fan = (cx, cy, r) => {
  const rays = [30, 60, 90, 120, 150].map((a) => { const t = a * Math.PI / 180; return `M${cx} ${cy}L${(cx + r * Math.cos(t)).toFixed(1)} ${(cy - r * Math.sin(t)).toFixed(1)}`; }).join('');
  return `<path stroke-opacity='.34' d='M${cx - r} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0M${cx - r / 2} ${cy}a${r / 2} ${r / 2} 0 0 1 ${r} 0'/><path stroke-opacity='.18' d='${rays}'/>`;
};
const star8 = (c, r1, r2) => { let d = ''; for (let i = 0; i < 16; i++) { const r = i % 2 ? r2 : r1, a = (i * Math.PI) / 8; d += (i ? 'L' : 'M') + (c + r * Math.cos(a)).toFixed(1) + ' ' + (c + r * Math.sin(a)).toFixed(1); } return d + 'Z'; };

/* shape library: [name, tile w, tile h, svg body ('C' = colour)] */
export const SHAPES = {
  quilt: ['Quilted diamonds', 48, 48, `<path stroke-opacity='.3' d='M24 0L48 24 24 48 0 24z'/>${dot(24, 0)}${dot(0, 24)}${dot(48, 24)}${dot(24, 48)}`],
  deco: ['Art-deco fans', 40, 40, fan(20, 40, 20) + fan(0, 20, 20) + fan(40, 20, 20)],
  guilloche: ['Banknote waves', 120, 18, `<g stroke-opacity='.3'><path d='M0 9C20 0 40 0 60 9S100 18 120 9'/><path d='M0 9C20 18 40 18 60 9S100 0 120 9'/></g><path stroke-opacity='.12' d='M0 2H120M0 16H120'/>`],
  circuit: ['Circuit board', 60, 60, `<g stroke-opacity='.32'><path d='M0 15h18l8 8v22M60 15H40l-6 6M30 0v9M30 60V45l-8-8H8M52 30v14l8 8'/></g>${dot(26, 45, 2.2, .55)}${dot(34, 21, 2.2, .55)}${dot(30, 9, 2.2, .55)}${dot(8, 37, 2.2, .55)}${dot(52, 30, 2.2, .55)}`],
  rings: ['Gold rings', 32, 32, `<g stroke-opacity='.26'><circle cx='0' cy='0' r='16'/><circle cx='32' cy='0' r='16'/><circle cx='0' cy='32' r='16'/><circle cx='32' cy='32' r='16'/><circle cx='16' cy='16' r='16'/></g>${dot(16, 16, 1.4)}`],
  star: ['Eight-point stars', 56, 56, `<path stroke-opacity='.3' d='${star8(28, 22, 12)}'/><path stroke-opacity='.16' d='M0 0L6 6M56 0l-6 6M0 56l6-6M56 56l-6-6'/>${dot(28, 28, 2)}`],
  seigaiha: ['Wave scallops', 40, 20, `<g stroke-opacity='.3'><path d='M0 20a20 20 0 0 1 40 0M6 20a14 14 0 0 1 28 0M12 20a8 8 0 0 1 16 0'/><path d='M-20 10a20 20 0 0 1 40 0M20 10a20 20 0 0 1 40 0'/></g>`],
  basket: ['Basketweave', 32, 32, `<g stroke-opacity='.24'><path d='M2 4h12M2 8h12M2 12h12M20 2v12M24 2v12M28 2v12M18 20h12M18 24h12M18 28h12M4 18v12M8 18v12M12 18v12'/></g>`],
  ogee: ['Ogee trellis', 40, 60, `<g stroke-opacity='.3'><path d='M20 0C20 15 0 15 0 30S20 45 20 60M20 0C20 15 40 15 40 30S20 45 20 60'/></g>${dot(20, 30, 2, .4)}`],
  tri: ['Deco triangles', 30, 26, `<path stroke-opacity='.26' d='M0 26L15 0l15 26M15 0v26'/>`],
  herring: ['Herringbone', 24, 24, `<path stroke-opacity='.28' d='M0 0l12 12L24 0M0 12l12 12 12-12'/>`],
  halftone: ['Halftone dots', 20, 20, `${dot(5, 5, 2.4, .32)}${dot(15, 15, 1.2, .4)}`],
  cross: ['Cross stitch', 24, 24, `<path stroke-opacity='.26' d='M12 7v10M7 12h10'/>${dot(0, 0, 1, .35)}${dot(24, 24, 1, .35)}`],
  pin: ['Pinstripe', 14, 14, `<path stroke-opacity='.16' d='M0 14L14 0'/>${dot(0, 0, 1, .35)}`],
  hex: ['Honeycomb', 56, 100, `<path stroke-opacity='.26' d='M28 66L0 50V16L28 0l28 16v34L28 66v34'/>`],
  chev: ['Chevrons', 28, 14, `<path stroke-opacity='.28' d='M0 12L14 3l14 9'/>`],
  twill: ['Twill weave', 24, 16, `<path stroke-opacity='.18' d='M0 12l6-8 6 8M12 12l6-8 6 8'/>`],
  grid: ['Fine grid', 36, 36, `<path stroke-opacity='.18' d='M0 .5H36M.5 0V36'/>`],
  waves: ['Soft waves', 60, 24, `<path stroke-opacity='.3' d='M0 12c10 0 10-8 20-8s10 8 20 8 10-8 20-8'/>`],
  spark: ['Sparkle stars', 64, 64, `<path stroke='none' fill='C' fill-opacity='.42' d='M16 6l1.6 5.4L23 13l-5.4 1.6L16 20l-1.6-5.4L9 13l5.4-1.6zM46 36l1.1 3.9L51 41l-3.9 1.1L46 46l-1.1-3.9L41 41l3.9-1.1z'/>`],
};

const clamp = (v, a, b, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
const hex = (c, d) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : d);

/* one pattern layer → { url, tile } ; layer = { key, color, strength (10-300 %), size (25-400 %), angle (0-180) } */
export function patternUrl(layer = {}, custom = [], fallbackColor = '#f6a04d') {
  let L = { ...layer };
  const c = (custom || []).find((x) => x.id === L.key);
  if (c) L = { ...c, ...Object.fromEntries(Object.entries(layer).filter(([k, v]) => k !== 'key' && v !== '' && v != null)), key: c.base };
  if (L.key === 'image' || (c && c.base === 'image')) {
    const img = (c && c.image) || L.image; if (!img) return null;
    const px = Math.round(160 * clamp(L.size, 25, 400, 100) / 100);
    return { image: true, url: `url("${String(img).replace(/["\\]/g, '')}")`, tile: px };
  }
  const s = SHAPES[L.key]; if (!s) return null;
  const [, w, h, body] = s;
  const k = clamp(L.strength, 10, 300, 100) / 100, sc = clamp(L.size, 25, 400, 100) / 100, ang = clamp(L.angle, 0, 180, 0);
  const col = hex(L.color, fallbackColor);
  const b = body.replace(/'C'/g, `'${col}'`).replace(/-opacity='([\d.]+)'/g, (_, v) => `-opacity='${Math.min(1, v * k).toFixed(3)}'`);
  const tr = `${ang ? `rotate(${ang}) ` : ''}scale(${sc})`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><defs><pattern id='p' width='${w}' height='${h}' patternUnits='userSpaceOnUse' patternTransform='${tr}'><g fill='none' stroke='${col}'>${b}</g></pattern></defs><rect width='100%' height='100%' fill='url(#p)'/></svg>`;
  return { url: enc(svg), tile: ang ? 0 : Math.round(h * sc) };
}

/* the look each page has out of the box — the studio starts from these */
export const PAGE_TYPES = [['home', 'Home'], ['services', 'Services list'], ['service', 'Each service'], ['blog', 'Blog list'], ['post', 'Each article'], ['page', 'Policy pages']];
export const DEFAULT_PAGE = {
  home: { style: 'split', seam: 47, motion: 'still', layers: [{ key: 'twill', side: 'left' }, { key: 'quilt', side: 'right' }], band: { key: 'hex' }, cta: { key: 'chev' } },
  services: { style: 'split', seam: 64, motion: 'down', layers: [{ key: 'deco', side: 'right' }, { key: 'twill', side: 'left' }], band: { key: 'basket' }, cta: { key: 'seigaiha' } },
  service: { style: 'split', seam: 57, motion: 'up', layers: [{ key: 'circuit', side: 'right' }, { key: 'twill', side: 'left' }], band: { key: 'tri' }, cta: { key: 'star' } },
  blog: { style: 'split', seam: 76, motion: 'up', layers: [{ key: 'guilloche', side: 'right' }, { key: 'twill', side: 'left' }], band: { key: 'halftone' }, cta: { key: 'ogee' } },
  post: { style: 'split', seam: 79, motion: 'down', layers: [{ key: 'ogee', side: 'right' }, { key: 'twill', side: 'left' }], band: { key: 'herring' }, cta: { key: 'circuit' } },
  page: { style: 'split', seam: 70, motion: 'breathe', layers: [{ key: 'pin', side: 'right' }, { key: 'twill', side: 'left' }], band: { key: 'cross' }, cta: { key: 'rings' } },
};

/* colour helpers (CSS colour-mix keeps it exact in the browser) */
const mix = (a, b, p) => `color-mix(in srgb,${a} ${p}%,${b})`;

function colorVars(c = {}) {
  const v = [];
  if (hex(c.left)) v.push(`--brand:${mix(c.left, '#fff', 88)}`, `--brand-d:${c.left}`, `--brand-dd:${mix(c.left, '#000', 62)}`, `--brand-l:${mix(c.left, '#fff', 70)}`, `--brand-t:${mix(c.left, '#fff', 16)}`);
  if (hex(c.right)) v.push(`--wine:${c.right}`, `--wine-d:${mix(c.right, '#000', 76)}`, `--wine-dd:${mix(c.right, '#000', 52)}`);
  if (hex(c.accent)) v.push(`--accent:${c.accent}`, `--accent-d:${mix(c.accent, '#000', 78)}`, `--accent-t:${mix(c.accent, '#fff', 22)}`);
  if (hex(c.canvas)) v.push(`--canvas:${c.canvas}`, `--surface:${mix(c.canvas, '#fff', 55)}`, `--surface-2:${mix(c.canvas, '#000', 94)}`);
  v.push(`--seam-a:${hex(c.seamA, '#ffc27a')}`, `--seam-b:${hex(c.seamB, '#e2560b')}`);
  return v.join(';');
}

/* background for one banner/band given a page config */
function surface(cfg, design, { layers, seam }) {
  const col = hex(design.colors?.pattern, '#f6a04d');
  const imgs = [], sizes = [], pos = [], rep = [], blend = [];
  const sideBox = (side) => side === 'left' ? ['left top', `${seam}% 100%`] : side === 'right' ? ['right top', `calc(${100 - seam}% - .5%) 100%`] : ['0 0', '100% 100%'];
  for (const L of layers) {
    const p = patternUrl(L, design.custom, col); if (!p) continue;
    const side = cfg.style === 'split' ? (L.side || 'full') : 'full';
    const [ps, sz] = sideBox(side);
    imgs.push(p.url);
    if (p.image) { sizes.push(`${p.tile}px auto`); pos.push(ps); rep.push('repeat'); blend.push('soft-light'); } else { sizes.push(sz); pos.push(ps); rep.push('no-repeat'); blend.push('normal'); }
  }
  const base = cfg.style === 'solid'
    ? 'linear-gradient(160deg,var(--brand-dd),var(--brand-d) 55%,var(--brand))'
    : cfg.style === 'blend'
      ? 'linear-gradient(100deg,var(--brand-dd),var(--brand-d) 30%,var(--wine) 72%,var(--wine-dd))'
      : `linear-gradient(90deg,var(--brand-dd),var(--brand-d) ${seam}%,var(--seam-a) ${seam}%,var(--seam-b) calc(${seam}% + .5%),var(--wine) calc(${seam}% + .5%),var(--wine-dd))`;
  imgs.push('radial-gradient(520px 360px at 84% 8%,rgb(255 214 150 / .18),transparent 60%)', 'var(--weave)', base);
  sizes.push('auto', '220px 220px', 'auto'); pos.push('0 0', '0 0', '0 0'); rep.push('no-repeat', 'repeat', 'no-repeat'); blend.push('screen', 'soft-light', 'normal');
  return `background-image:${imgs.join(',')}!important;background-size:${sizes.join(',')}!important;background-position:${pos.join(',')}!important;background-repeat:${rep.join(',')}!important;background-blend-mode:${blend.join(',')}!important`;
}

const MOVE = { down: 'pdown', up: 'pup', breathe: 'pbreathe' };

export function pageConfig(design, type) {
  const P = design?.pages || {};
  const own = P[type]?.on ? P[type] : P.all?.on ? P.all : null;
  if (!own) return null;
  const def = DEFAULT_PAGE[type] || DEFAULT_PAGE.page;
  return { ...def, ...own, layers: own.layers?.length ? own.layers : def.layers, band: own.band?.key ? own.band : def.band, cta: own.cta?.key ? own.cta : def.cta };
}

export function designCss(design) {
  if (!design || typeof design !== 'object') return '';
  const out = [];
  const cv = colorVars(design.colors || {});
  if (cv) out.push(`html[data-theme]{${cv}}`);
  const col = hex(design.colors?.pattern, '#f6a04d');
  for (const [type] of PAGE_TYPES) {
    const cfg = pageConfig(design, type); if (!cfg) continue;
    const seam = clamp(cfg.seam, 25, 85, 50), seamM = Math.max(seam, 70);
    const hero = type === 'home' ? `html [data-page="home"] .hero-slider` : `html [data-page="${type}"] .page-hero`;
    const [main, ...rest] = cfg.layers;
    if (type === 'home') {
      // home: left cloth on the slider, right cloth on the slanted panel (or one colour)
      const left = cfg.layers.filter((l) => cfg.style !== 'split' || (l.side || 'full') !== 'right');
      const right = cfg.layers.filter((l) => (l.side || 'full') === 'right');
      out.push(`${hero}{${surface({ ...cfg, style: cfg.style === 'split' ? 'solid' : cfg.style }, design, { layers: left, seam })}}`);
      if (cfg.style === 'split') {
        const r = right.map((l) => patternUrl(l, design.custom, col)).filter(Boolean);
        out.push(`html [data-page="home"] .hs-split{display:block;left:${seam}%}html [data-page="home"] .hs-split::after{background:${[...r.map((p) => p.image ? `${p.url} 0 0/${p.tile}px auto repeat` : `${p.url} 0 0/100% 100% no-repeat`), 'var(--weave) 0 0/220px', 'linear-gradient(160deg,var(--wine),var(--wine-d) 55%,var(--wine-dd))'].join(',')}!important;background-blend-mode:${[...r.map((p) => p.image ? 'soft-light' : 'normal'), 'soft-light', 'normal'].join(',')}!important}html [data-page="home"] .hs-split::before{background:linear-gradient(180deg,var(--seam-a),var(--seam-b),var(--seam-a))!important}`);
      } else out.push(`html [data-page="home"] .hs-split{display:none}`);
    } else {
      // banner: static layers in the background, the first layer moves on its own layer
      const mp = main && patternUrl(main, design.custom, col);
      const side = cfg.style === 'split' ? (main?.side || 'right') : 'full';
      out.push(`${hero}{--seam:${seam}%;${surface(cfg, design, { layers: rest, seam })}}`);
      if (mp) {
        const box = side === 'left' ? `left:0!important;right:calc(${100 - seam}%)!important` : side === 'right' ? `left:calc(${seam}% + .5%)!important;right:0!important` : 'left:0!important;right:0!important';
        const mv = mp.tile && cfg.motion !== 'breathe' ? MOVE[cfg.motion] : cfg.motion === 'still' ? '' : 'pbreathe';
        out.push(`${hero}::before{${box};--th:${mp.tile || 40}px;top:calc(var(--th) * -1)!important;bottom:calc(var(--th) * -1)!important;background:${mp.image ? `${mp.url} 0 0/${mp.tile}px auto repeat` : `${mp.url} 0 0/100% 100% no-repeat`}!important;animation:${mv ? `${mv} ${mv === 'pbreathe' ? '7s ease-in-out' : '26s linear'} infinite` : 'none'}!important}`);
      } else out.push(`${hero}::before{display:none}`);
      out.push(`@media (max-width:700px){${hero}{${surface(cfg, design, { layers: rest, seam: seamM })}}${hero}::before{${side === 'right' ? `left:calc(${seamM}% + .5%)!important` : ''}}}`);
    }
    for (const [sel, L, s] of [['.band', cfg.band, 50], ['.cta-box,html [data-page="' + type + '"] .post-cta', cfg.cta, 52]]) {
      if (!L?.key) continue;
      out.push(`html [data-page="${type}"] ${sel}{${surface({ style: cfg.style }, design, { layers: [{ ...L, side: 'right' }], seam: s })}}`);
      out.push(`@media (max-width:700px){html [data-page="${type}"] ${sel}{${surface({ style: cfg.style }, design, { layers: [{ ...L, side: 'right' }], seam: 72 })}}}`);
    }
  }
  return out.join('\n');
}
