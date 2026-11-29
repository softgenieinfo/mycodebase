// Premium pattern system + glass buttons + 60/120 Hz motion + smooth data.
// Run: node tools/patterns.mjs  -> replaces the marked block at the end of assets/css/site.css
//
// Every page TYPE gets its own banner pattern, banner motion, title entrance, page texture,
// band pattern and call-to-action pattern. Each service / article / policy page also gets
// its own variant (body data-pv, a hash of the slug made by render.js pv()).
import fs from 'node:fs';
const CSS = new URL('../assets/css/site.css', import.meta.url);
const G = '#f6a04d', G2 = '#ffc27a';
const enc = (s) => `url("data:image/svg+xml,${encodeURIComponent(s).replace(/%2523/g, '%23')}")`;
const fill = (w, h, body, color = G) => enc(`<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><defs><pattern id='p' width='${w}' height='${h}' patternUnits='userSpaceOnUse'><g fill='none' stroke='${color}'>${body}</g></pattern></defs><rect width='100%' height='100%' fill='url(%23p)'/></svg>`);
const dot = (x, y, r = 1.6, o = 0.5) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${G2}' fill-opacity='${o}' stroke='none'/>`;
const fan = (cx, cy, r) => {
  const rays = [30, 60, 90, 120, 150].map((a) => { const t = a * Math.PI / 180; return `M${cx} ${cy}L${(cx + r * Math.cos(t)).toFixed(1)} ${(cy - r * Math.sin(t)).toFixed(1)}`; }).join('');
  return `<path stroke-opacity='.34' d='M${cx - r} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0M${cx - r / 2} ${cy}a${r / 2} ${r / 2} 0 0 1 ${r} 0'/><path stroke-opacity='.18' d='${rays}'/>`;
};
const star8 = (c, r1, r2) => { let d = ''; for (let i = 0; i < 16; i++) { const r = i % 2 ? r2 : r1, a = (i * Math.PI) / 8; d += (i ? 'L' : 'M') + (c + r * Math.cos(a)).toFixed(1) + ' ' + (c + r * Math.sin(a)).toFixed(1); } return d + 'Z'; };

// [tile height px, svg] — tile height is what the banner layer moves by, so loops are seamless
const P = {
  quilt: [48, fill(48, 48, `<path stroke-opacity='.3' d='M24 0L48 24 24 48 0 24z'/>${dot(24, 0)}${dot(0, 24)}${dot(48, 24)}${dot(24, 48)}`)],
  deco: [40, fill(40, 40, fan(20, 40, 20) + fan(0, 20, 20) + fan(40, 20, 20))],
  guilloche: [18, fill(120, 18, `<g stroke-opacity='.3'><path d='M0 9C20 0 40 0 60 9S100 18 120 9'/><path d='M0 9C20 18 40 18 60 9S100 0 120 9'/></g><path stroke-opacity='.12' d='M0 2H120M0 16H120'/>`)],
  circuit: [60, fill(60, 60, `<g stroke-opacity='.32'><path d='M0 15h18l8 8v22M60 15H40l-6 6M30 0v9M30 60V45l-8-8H8M52 30v14l8 8'/></g>${dot(26, 45, 2.2, .55)}${dot(34, 21, 2.2, .55)}${dot(30, 9, 2.2, .55)}${dot(8, 37, 2.2, .55)}${dot(52, 30, 2.2, .55)}`)],
  rings: [32, fill(32, 32, `<g stroke-opacity='.26'><circle cx='0' cy='0' r='16'/><circle cx='32' cy='0' r='16'/><circle cx='0' cy='32' r='16'/><circle cx='32' cy='32' r='16'/><circle cx='16' cy='16' r='16'/></g>${dot(16, 16, 1.4)}`)],
  star: [56, fill(56, 56, `<path stroke-opacity='.3' d='${star8(28, 22, 12)}'/><path stroke-opacity='.16' d='M0 0L6 6M56 0l-6 6M0 56l6-6M56 56l-6-6'/>${dot(28, 28, 2)}`)],
  seigaiha: [20, fill(40, 20, `<g stroke-opacity='.3'><path d='M0 20a20 20 0 0 1 40 0M6 20a14 14 0 0 1 28 0M12 20a8 8 0 0 1 16 0'/><path d='M-20 10a20 20 0 0 1 40 0M20 10a20 20 0 0 1 40 0'/></g>`)],
  basket: [32, fill(32, 32, `<g stroke-opacity='.24'><path d='M2 4h12M2 8h12M2 12h12M20 2v12M24 2v12M28 2v12M18 20h12M18 24h12M18 28h12M4 18v12M8 18v12M12 18v12'/></g>`)],
  ogee: [60, fill(40, 60, `<g stroke-opacity='.3'><path d='M20 0C20 15 0 15 0 30S20 45 20 60M20 0C20 15 40 15 40 30S20 45 20 60'/></g>${dot(20, 30, 2, .4)}`)],
  tri: [26, fill(30, 26, `<path stroke-opacity='.26' d='M0 26L15 0l15 26M15 0v26'/>`)],
  herring: [24, fill(24, 24, `<path stroke-opacity='.28' d='M0 0l12 12L24 0M0 12l12 12 12-12'/>`)],
  halftone: [20, fill(20, 20, `${dot(5, 5, 2.4, .32)}${dot(15, 15, 1.2, .4)}`)],
  cross: [24, fill(24, 24, `<path stroke-opacity='.26' d='M12 7v10M7 12h10'/>${dot(0, 0, 1, .35)}${dot(24, 24, 1, .35)}`)],
  pin: [14, fill(14, 14, `<path stroke-opacity='.16' d='M0 14L14 0'/>${dot(0, 0, 1, .35)}`)],
  hex: [100, fill(56, 100, `<path stroke-opacity='.26' d='M28 66L0 50V16L28 0l28 16v34L28 66v34'/>`)],
  chev: [14, fill(28, 14, `<path stroke-opacity='.28' d='M0 12L14 3l14 9'/>`)],
};
// faint versions for the light page background under the banner
const L = (k, w, h, body) => `--tx-${k}:${fill(w, h, body, '#0f5257')} 0 0/auto`;
const TEX = [
  L('dots', 22, 22, `<circle cx='11' cy='11' r='1.2' fill='#0f5257' fill-opacity='.16' stroke='none'/>`),
  L('grid', 36, 36, `<path stroke-opacity='.07' d='M0 .5H36M.5 0V36'/>`),
  L('ruled', 28, 28, `<path stroke-opacity='.08' d='M0 27.5H28'/>`),
  L('diag', 16, 16, `<path stroke-opacity='.06' d='M0 16L16 0'/>`),
  L('hexl', 28, 50, `<path stroke-opacity='.07' d='M14 33L0 25V8l14-8 14 8v17L14 33v17'/>`),
  L('cross', 30, 30, `<path stroke-opacity='.09' d='M15 11v8M11 15h8'/>`),
];

const seam = (s) => `linear-gradient(90deg,var(--brand-dd),var(--brand-d) ${s},${G2} ${s},#e2560b calc(${s} + .5%),var(--wine) calc(${s} + .5%),var(--wine-dd))`;
const pick = (k) => `--pt:${'var(--pt-' + k + ')'};--th:${P[k][0]}px`;

// banner pattern per page type / variant
const BANNER = {
  services: ['deco', 'pdown', '30s'], blog: ['guilloche', 'pup', '14s'], page: null, post: null, service: null, '404': ['pin', 'pbreathe', '6s'],
};
const SVC = ['circuit', 'rings', 'star', 'seigaiha', 'basket', 'hex'];
const POST = ['ogee', 'tri', 'herring', 'halftone', 'cross', 'star', 'seigaiha', 'circuit'];
const PAGE = ['pin', 'basket', 'halftone', 'tri', 'herring', 'cross', 'ogee', 'rings'];
const BAND = { home: 'hex', services: 'basket', service: 'tri', blog: 'halftone', post: 'herring', page: 'cross', '404': 'cross' };
const CTA = { home: 'chev', services: 'seigaiha', service: 'star', blog: 'ogee', post: 'circuit', page: 'rings', '404': 'chev' };
const TXP = { home: null, services: 'grid', service: 'hexl', blog: 'ruled', post: 'dots', page: 'diag', '404': 'cross' };

const bg = (patVar, s, extra = '') => `
  background-image:${patVar ? patVar + ',' : ''}var(--twill-fill),radial-gradient(520px 360px at 84% 8%,rgb(255 214 150 / .2),transparent 60%),var(--weave),${seam(s)}!important;
  background-size:${patVar ? `calc(100% - ${s} - .5%) 100%,` : ''}${s} 100%,auto,220px 220px,auto!important;
  background-position:${patVar ? 'right top,' : ''}left top,0 0,0 0,0 0!important;
  background-repeat:${patVar ? 'no-repeat,' : ''}no-repeat,no-repeat,repeat,no-repeat!important;
  background-blend-mode:${patVar ? 'normal,' : ''}normal,screen,soft-light,normal!important;${extra}`;

const css = `
/* ==PREMIUM-PATTERNS== generated by tools/patterns.mjs — do not edit by hand */
:root{${Object.entries(P).map(([k, v]) => `--pt-${k}:${v[1]}`).join(';')};${TEX.join(';')}}

/* ---- banners: split cloth; the wine-side pattern lives on its own layer and moves
        with transform only (smooth at 60/120 Hz) ---- */
.page-hero{--seam:47.7%;${bg('', 'var(--seam)')}}
.page-hero::before{content:""!important;position:absolute!important;left:calc(var(--seam) + .5%)!important;right:0!important;top:calc(var(--th,40px) * -1)!important;bottom:calc(var(--th,40px) * -1)!important;width:auto!important;height:auto!important;inset:auto;border-radius:0!important;filter:none!important;opacity:1;z-index:0!important;pointer-events:none;
  background:var(--pt,var(--pt-pin)) 0 0/100% 100% no-repeat!important;animation:var(--pmove,pdown) var(--pspd,24s) linear infinite;will-change:transform}
.page-hero>*{position:relative;z-index:1}
@keyframes pdown{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,var(--th),0)}}
@keyframes pup{from{transform:translate3d(0,var(--th),0)}to{transform:translate3d(0,0,0)}}
@keyframes pbreathe{50%{opacity:.4}}
@keyframes pscroll{to{transform:translate3d(0,calc(var(--th) * 4),0)}}
${Object.entries(BANNER).filter(([, v]) => v).map(([pg, [k, mv, sp]]) => `[data-page="${pg}"] .page-hero{${pick(k)};--pmove:${mv};--pspd:${sp}}`).join('\n')}
[data-page=services] .page-hero{--seam:64%}
[data-page=blog] .page-hero{--seam:76%}
/* each service page: own pattern + seam + slow drift */
${SVC.map((k, i) => `[data-page=service][data-pv="${i}"] .page-hero{${pick(k)};--seam:${[56, 58, 57, 59, 55, 58][i]}%;--pmove:${i % 2 ? 'pup' : 'pdown'};--pspd:${18 + i * 4}s}`).join('\n')}
/* each article: own pattern, moves with reading (scroll-linked, no timers) */
.post-head.page-hero{padding:48px 0 104px;margin-bottom:28px}
${POST.map((k, i) => `[data-page=post][data-pv="${i}"] .page-hero{${pick(k)};--seam:${[78, 80, 77, 79, 81, 78, 80, 79][i]}%}`).join('\n')}
[data-page=post] .page-hero::before{animation:pdown 30s linear infinite}
@supports (animation-timeline:scroll()){[data-page=post] .page-hero::before{animation:pscroll linear both;animation-timeline:scroll(root)}}
/* policy pages: own pattern, gentle breathing glow */
${PAGE.map((k, i) => `[data-page=page][data-pv="${i}"] .page-hero{${pick(k)};--seam:${[70, 74, 68, 72, 69, 75, 71, 73][i]}%;--pmove:pbreathe;--pspd:${7 + i}s}`).join('\n')}
.post-head.page-hero .byline,.post-head.page-hero .byline b{color:#fff}
.post-head.page-hero .share a,.post-head.page-hero .share button{background:linear-gradient(180deg,rgb(255 255 255 / .2),rgb(255 255 255 / .05));border-color:rgb(255 255 255 / .38);color:#fff}
.post-head.page-hero .av{background:var(--accent);color:var(--accent-ink)}

/* ---- bands and call-to-action boxes: a different pattern on every page type ---- */
.band,.cta-box,.post-cta,.news,.side-cta{--seam:50%}
${Object.entries(BAND).map(([pg, k]) => `[data-page="${pg}"]{--bp:var(--pt-${k});--cp:var(--pt-${CTA[pg]})}`).join('')}
[data-page] .band{${bg('var(--bp)', 'var(--seam)')}}
[data-page] .cta-box,[data-page] .post-cta{--seam:52%;${bg('var(--cp)', 'var(--seam)')}}
[data-page] .news,[data-page] .side-cta{--seam:44%;${bg('var(--pt-guilloche)', 'var(--seam)')}}

/* ---- page texture under the banner: different per page type, never plain white ---- */
body{background-attachment:scroll!important}
${Object.entries(TXP).filter(([, v]) => v).map(([pg, k]) => `body[data-page="${pg}"]{background:var(--tx-${k}),radial-gradient(65% 42% at 0% 4%,color-mix(in srgb,var(--brand) 12%,transparent),transparent 72%),radial-gradient(60% 40% at 100% 40%,color-mix(in srgb,var(--accent) 14%,transparent),transparent 72%),var(--canvas)!important}`).join('\n')}

/* ---- title entrances: each page type arrives differently (one-shot, transform/opacity) ---- */
@keyframes in-rise{from{opacity:0;transform:translate3d(0,22px,0)}}
@keyframes in-left{from{opacity:0;transform:translate3d(-34px,0,0)}}
@keyframes in-right{from{opacity:0;transform:translate3d(34px,0,0)}}
@keyframes in-scale{from{opacity:0;transform:scale(.94)}}
@keyframes in-clip{from{opacity:0;clip-path:inset(0 0 100% 0);transform:translate3d(0,24px,0)}to{clip-path:inset(0 0 0 0)}}
.page-hero h1,.page-hero .lead,.page-hero .crumbs{animation:in-rise .6s cubic-bezier(.2,.8,.2,1) both}
.page-hero .lead{animation-delay:.12s}.page-hero .crumbs{animation-delay:0s;animation-duration:.4s}
[data-page=services] .page-hero h1{animation-name:in-clip;animation-duration:.8s}
[data-page=service] .page-hero h1{animation-name:in-left}
[data-page=service] .page-hero .lead,[data-page=service] .page-hero .svc-hero-side,[data-page=service] .page-hero .cta-row{animation:in-right .6s .15s cubic-bezier(.2,.8,.2,1) both}
[data-page=blog] .page-hero h1{animation-name:in-scale}
[data-page=blog] .cat{animation:in-scale .38s cubic-bezier(.2,.8,.2,1) both}
${Array.from({ length: 14 }, (_, i) => `[data-page=blog] .cat:nth-child(${i + 1}){animation-delay:${0.15 + i * 0.035}s}`).join('')}
[data-page=post] .page-hero h1{animation-name:in-rise;animation-duration:.75s}
[data-page=page] .page-hero h1{animation-name:in-scale}
/* cards on each page rise in their own way */
[data-page=services] .svc.rv{--rv-x:0;--rv-y:26px}
[data-page=blog] .post-card.rv{--rv-x:0;--rv-y:18px}

@media (max-width:700px){
  .page-hero{--seam:71.7%!important}
  .band,.cta-box,.post-cta,.news,.side-cta{--seam:71.7%!important}
  .page-hero::before{animation-duration:40s}
}

/* ---------- iPhone-style liquid-glass buttons ---------- */
.btn,.hs-btn,.cat,.tab,.svc .more,.offer-cta,.nav .btn{
  position:relative;isolation:isolate;
  -webkit-backdrop-filter:blur(12px) saturate(170%);backdrop-filter:blur(12px) saturate(170%);
  border:1px solid rgb(255 255 255 / .38)!important;
  box-shadow:inset 0 1px 0 rgb(255 255 255 / .6),inset 0 -1px 1px rgb(0 0 0 / .14),0 10px 26px -14px rgb(0 0 0 / .45)!important;
  transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s,background-color .25s,color .2s!important}
.btn::before,.hs-btn::before,.nav .btn::before{content:"";position:absolute;inset:1px 1px 50% 1px;border-radius:inherit;border-bottom-left-radius:40% 30%;border-bottom-right-radius:40% 30%;background:linear-gradient(180deg,rgb(255 255 255 / .42),rgb(255 255 255 / 0));pointer-events:none;z-index:-1}
.btn:hover,.hs-btn:hover,.nav .btn:hover{transform:translateY(-2px) scale(1.015)}
.btn:active,.hs-btn:active,.cat:active,.tab:active{transform:scale(.97)}
.btn:focus-visible,.hs-btn:focus-visible,.cat:focus-visible,.tab:focus-visible{outline:2px solid ${G2};outline-offset:3px}
.btn[disabled],.btn[aria-disabled=true]{opacity:.5;pointer-events:none}
.btn-amber,.btn-accent,.btn-blue,.offer-cta{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 92%,#fff 8%),color-mix(in srgb,var(--accent) 72%,transparent))!important;color:var(--accent-ink)!important}
.nav .btn,.btn-brand{background:linear-gradient(180deg,color-mix(in srgb,var(--brand) 85%,#fff 10%),color-mix(in srgb,var(--brand-d) 80%,transparent))!important;color:#fff!important}
.btn-glass,.btn-line,.hs-btn,.svc .more,.page-hero .cat,.cat:not(.on){background:linear-gradient(180deg,rgb(255 255 255 / .2),rgb(255 255 255 / .05))!important}
.page-hero .ind-row .cat:not(.on){background:linear-gradient(180deg,rgb(255 255 255 / .2),rgb(255 255 255 / .05))!important;color:#fff!important}
main > section:not(.page-hero):not(.hero-slider):not(.band) .btn-line,main > :not(.page-hero) .ind-row .cat:not(.on){background:linear-gradient(180deg,color-mix(in srgb,var(--brand) 14%,transparent),color-mix(in srgb,var(--brand) 6%,transparent))!important;color:var(--brand-d)!important;border-color:color-mix(in srgb,var(--brand) 30%,transparent)!important}
.cat.on,.tab[aria-selected=true]{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 92%,#fff 8%),color-mix(in srgb,var(--accent) 72%,transparent))!important;color:var(--accent-ink)!important}

/* ---------- smooth at 60 Hz and 120 Hz: only transform/opacity animate ---------- */
.hero-slider,.page-hero{animation:none!important}
.hv{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;will-change:transform}
.hero-slider::after,.ribbon-track,.marquee{will-change:transform;backface-visibility:hidden}
.ribbon,.strip,.hs-split,.page-hero{contain:paint}
@media (max-width:700px){
  .btn,.hs-btn,.cat,.tab,.svc .more,.offer-cta,.nav .btn{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
  .hv{animation:none}
  .hero-slider::after{display:none}
}

/* ---------- fast, smooth data ---------- */
@view-transition{navigation:auto}
::view-transition-old(root){animation:vt-out .18s cubic-bezier(.4,0,1,1) both}
::view-transition-new(root){animation:vt-in .28s cubic-bezier(.2,.8,.2,1) both}
@keyframes vt-out{to{opacity:0;transform:translateY(-6px)}}
@keyframes vt-in{from{opacity:0;transform:translateY(8px)}}
.fresh{animation:fresh .45s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--fi,0) * 40ms)}
@keyframes fresh{from{opacity:0;transform:translateY(10px) scale(.985)}}
.skel{position:relative;overflow:hidden;min-height:260px;border-radius:22px;background:color-mix(in srgb,var(--brand) 8%,var(--surface-2))}
.skel::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgb(255 255 255 / .55),transparent);animation:shimmer 1.2s ease-in-out infinite}
@keyframes shimmer{to{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){
  .ribbon-track,.marquee,.hv,.hero-slider::after,.fresh,.skel::after,.page-hero::before,.page-hero h1,.page-hero .lead,.page-hero .crumbs,.cat{animation:none!important}
  ::view-transition-old(root),::view-transition-new(root){animation:none!important}}
/* ==/PREMIUM-PATTERNS== */
`;

let t = fs.readFileSync(CSS, 'utf8');
t = t.replace(/\n\/\* ==PREMIUM-PATTERNS==[\s\S]*?==\/PREMIUM-PATTERNS== \*\/\n/, '');
fs.writeFileSync(CSS, t + css);
console.log('patterns:', Object.keys(P).length, '| service variants', SVC.length, '| article variants', POST.length, '| page variants', PAGE.length);
