/* Softgenie shared renderers — used by the browser (site.js) AND the build (build.mjs).
   Pure functions: data in, HTML string out. No DOM access here. */

export const SITE_URL = (globalThis.SG_CONFIG && globalThis.SG_CONFIG.site) || 'https://softgenie.sancharitrips.com';
export const esc =(s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const isVideo = (u) => /\.(mp4|webm)(\?|#|$)/i.test(String(u || ''));
// picture or video; videos are muted, looping, inline and only play while visible (site.js)
export const media = (u, cls = '', alt = '') => !u ? '' : isVideo(u)
  ? `<video class="${cls}" src="${esc(u)}#t=0.1" muted loop playsinline preload="metadata" data-auto aria-hidden="true"></video>`
  : `<img class="${cls}" src="${esc(u)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
export const icon = (n, cls = '') => /^(https?:|\/)/.test(String(n || ''))
  ? `<img class="ic-img ${cls}" src="${esc(n)}" alt="" aria-hidden="true">`
  : `<svg class="${cls}" aria-hidden="true"><use href="#i-${esc(n || 'bolt')}"/></svg>`;
export const fmtDate = (d) => { try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return ''; } };
const arrow = icon('arrow');

export const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  app: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  doc: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.3-4.3L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.3L20 16M20 20v-4h-4"/>',
  clinic: '<path d="M12 21s-7-4.4-9.2-9A5.2 5.2 0 0 1 12 6.3 5.2 5.2 0 0 1 21.2 12C19 16.6 12 21 12 21z"/><path d="M12 10v5M9.5 12.5h5"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 1L17 6c1-1 2.7-1.3 3.3-.7.6.6.3 2.3-.7 3.3l-4.5 4.5 1 8L14.6 22.5 12 15"/>',
  store: '<path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5z"/><circle cx="15" cy="9" r="1.5"/><path d="m9 10-4 1-2 3 4 1M14 15l-1 4-3 2-1-4"/>',
  megaphone: '<path d="M3 10v4h4l7 4V6L7 10zM18 8a5 5 0 0 1 0 8"/>',
  phone: '<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  facebook: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  whatsapp: '<path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',
};
export const ICON_NAMES = Object.keys(ICONS).filter((k) => !['arrow', 'check', 'back', 'search', 'share', 'link', 'x'].includes(k));

export function sprite() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS)
    .map(([k, p]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</symbol>`)
    .join('')}<symbol id="i-wa" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></symbol></svg>`;
}

/* ---------- colour keys: each kind of data has its own colour + pattern ---------- */
const SVC_C = { web: 'blue', app: 'violet', code: 'teal', ai: 'magenta', user: 'coral', shield: 'emerald' };
const CYCLE = ['blue', 'violet', 'teal', 'magenta', 'coral', 'emerald', 'amber', 'indigo'];
export const svcColor = (s, i = 0) => SVC_C[s && s.icon] || CYCLE[i % CYCLE.length];
const SLUG_C = { 'website-development': 'blue', 'app-development': 'violet', 'custom-software': 'teal', 'ai-solutions': 'magenta', 'digital-portfolios': 'coral', 'maintenance-support': 'emerald' };
export const slugColor = (slug, i = 0) => SLUG_C[slug] || CYCLE[i % CYCLE.length];
const CAT_C = { websites: 'blue', 'ai-automation': 'magenta', 'business-growth': 'emerald', 'mobile-apps': 'violet', 'cloud-devops': 'teal', security: 'coral', 'design-ux': 'amber',
  'for-clinics-doctors': 'blue', 'for-d2c-brands': 'violet', 'for-coaching-institutes': 'teal', 'for-travel-brands': 'magenta', 'for-retail-shops': 'coral',
  'for-logistics': 'emerald', 'for-consultants': 'amber', 'for-creators': 'indigo', 'for-startups': 'blue', 'for-agencies': 'violet' };
export const catColor = (slug, i = 0) => CAT_C[slug] || CYCLE[(i + 3) % CYCLE.length];

/* ---------- contacts helpers ---------- */
export const digits = (s) => String(s || '').replace(/\D/g, '');
export function waNumber(b) {
  const c = (b.contacts || []).filter((x) => x.kind === 'whatsapp');
  const p = c.find((x) => x.is_primary) || c[0];
  return p ? digits(p.value) : '';
}
export function contactHref(c) {
  switch (c.kind) {
    case 'phone': return 'tel:' + String(c.value).replace(/[^\d+]/g, '');
    case 'whatsapp': return 'https://wa.me/' + digits(c.value);
    case 'email': return 'mailto:' + c.value;
    case 'map': return c.value;
    case 'social': return c.value;
    case 'address': return 'https://maps.google.com/?q=' + encodeURIComponent(c.value);
    default: return '';
  }
}
const kindIcon = { phone: 'phone', whatsapp: 'whatsapp', email: 'mail', address: 'pin', map: 'pin', hours: 'clock', social: 'globe' };
function contactIcon(c) {
  if (c.icon) return c.icon;
  if (c.kind === 'social') {
    const v = String(c.value).toLowerCase();
    for (const k of ['instagram', 'linkedin', 'facebook', 'youtube']) if (v.includes(k)) return k;
    if (v.includes('twitter') || v.includes('x.com')) return 'x';
  }
  return kindIcon[c.kind] || 'globe';
}
export function contactItem(c, cls = 'ct') {
  const href = contactHref(c);
  const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
  const inner = `${icon(contactIcon(c))}<span><small>${esc(c.label || c.kind)}</small>${esc(c.value)}</span>`;
  return href ? `<a class="${cls}" href="${esc(href)}"${ext}>${inner}</a>` : `<div class="${cls}">${inner}</div>`;
}

/* ---------- home sections ---------- */
export function heroText(s) {
  return `<span class="pill"><b>NEW</b> ${esc(s.hero_badge)}</span>
<h1>${esc(s.hero_title)} <span class="hl">${esc(s.hero_highlight)}</span></h1>
<p class="lead">${esc(s.hero_text)}</p>
<div class="cta-row">
  <a class="btn btn-blue" href="#contact">${esc(s.hero_cta || 'Start Your Project')} ${arrow}</a>
  <a class="btn btn-line" href="#work">${esc(s.hero_cta2 || 'View Live Demos')}</a>
</div>
<div class="hero-facts">${(s.hero_facts || []).map((f) => `<div><strong>${esc(f.value)}</strong>${esc(f.label)}</div>`).join('')}</div>`;
}

export function industries(list) {
  const chip = (x, k, dup) => `<a class="ind" data-c="${CYCLE[k % CYCLE.length]}" href="${esc(x.link || '/blog')}"${dup ? ' tabindex="-1"' : ''} title="Read: why software matters for ${esc(x.name)}">${icon(x.icon)}<span>${esc(x.name)}</span><svg class="ind-go" aria-hidden="true"><use href="#i-arrow"/></svg></a>`;
  const items = (list || []);
  return `<div class="marquee">${items.map((x, k) => chip(x, k)).join('')}<span class="dup" aria-hidden="true">${items.map((x, k) => chip(x, k, true)).join('')}</span></div>`;
}

export function serviceCards(list) {
  return (list || []).map((s, i) => `<a class="svc card-fx rv" data-c="${svcColor(s, i)}" href="/services/${esc(s.slug)}">
  <span class="ic">${icon(s.icon)}</span>
  <h3>${esc(s.title)}</h3>
  <p>${esc(s.summary)}</p>
  <ul>${(s.features || []).slice(0, 4).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
  <div class="from"><span>Starting from <b>${esc(s.price_from)}</b></span><span class="more">Explore ${arrow}</span></div>
</a>`).join('');
}

export function packageCard(p, i = 0) {
  return `<article class="pkg card-fx${p.highlight ? ' star' : ''} rv" data-c="${p.grp === 'terms' ? 'amber' : slugColor(p.service_slug, i)}">
  <span class="for">${esc(p.audience)}</span>
  <h3>${esc(p.name)}</h3>
  <div class="price">${esc(p.price)}<small>${esc(p.timeline)}</small></div>
  <ul>${(p.features || []).map((f) => `<li>${icon('check')}${esc(f)}</li>`).join('')}</ul>
  <div class="meta">${esc(p.tagline)}<a href="#contact" data-pick="${esc(p.name)}">Enquire →</a></div>
</article>`;
}
export function packages(list, s) {
  const proj = (list || []).filter((p) => p.grp === 'project');
  const ret = (list || []).filter((p) => p.grp !== 'project');
  return `<div class="tabs" role="tablist">
  <button class="tab" role="tab" aria-selected="true" aria-controls="p-proj" id="t-proj">Project packages</button>
  ${ret.length ? `<button class="tab" role="tab" aria-selected="false" aria-controls="p-ret" id="t-ret">Retainers &amp; terms</button>` : ''}
</div>
<div id="p-proj" role="tabpanel" aria-labelledby="t-proj"><div class="pkg-grid">${proj.map((p, i) => packageCard(p, i)).join('')}</div></div>
${ret.length ? `<div id="p-ret" role="tabpanel" aria-labelledby="t-ret" hidden><div class="pkg-grid">${ret.map((p, i) => packageCard(p, i)).join('')}</div></div>` : ''}
<p class="note">${esc(s.price_note || '')}</p>`;
}

export function projects(list) {
  return (list || []).map((p) => `<a class="demo card-fx rv" href="${esc(p.url)}" target="_blank" rel="noopener">
  <div class="shot ${esc(p.theme || 's1')}">${media(p.cover_url)}<span>${esc(p.title)}</span></div>
  <div class="txt"><span class="tag">${esc(p.category)}</span><p>${esc(p.summary)}</p><span class="go">Visit live site ${arrow}</span></div>
</a>`).join('');
}

export function reasons(list) {
  return (list || []).map((r, i) => `<article class="why card-fx rv" data-c="${['coral', 'teal', 'magenta', 'violet', 'emerald'][i % 5]}"><span class="n">${icon(r.icon)}</span><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></article>`).join('');
}

export function steps(list) {
  return (list || []).map((s, i) => `<div class="st rv" data-c="${['amber', 'coral', 'magenta', 'violet', 'teal'][i % 5]}"><div class="num">${String(i + 1).padStart(2, '0')}</div><span class="k">${esc(s.label)}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>${s.badge ? `<span class="wk">${esc(s.badge)}</span>` : ''}</div>`).join('');
}

export function testimonials(list) {
  return (list || []).map((t) => `<figure class="tst card-fx rv"><div class="stars" aria-label="${t.rating} out of 5">${'★'.repeat(t.rating || 5)}</div><blockquote>“${esc(t.quote)}”</blockquote><figcaption>${t.photo_url ? `<img src="${esc(t.photo_url)}" alt="" width="44" height="44" loading="lazy">` : `<span class="av">${esc((t.name || '?')[0])}</span>`}<span><b>${esc(t.name)}</b>${esc(t.role)}</span></figcaption></figure>`).join('');
}

export function faqs(list) {
  return (list || []).map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('');
}

export function postCards(list, opts = {}) {
  return (list || []).map((p, i) => `<a class="post-card card-fx rv" data-c="${catColor(p.category_slug, i)}" href="/blog/${esc(p.slug)}">
  <div class="cover">${p.cover_url ? media(p.cover_url, '', p.title) : `<div class="cover-art">${icon(catIcon(p.category_slug))}</div>`}</div>
  <div class="pc-body">
    <div class="pc-meta">${p.category ? `<span class="tag">${esc(p.category)}</span>` : ''}<span>${fmtDate(p.published_at)} · ${p.read_min || 3} min read</span></div>
    <h3>${esc(p.title)}</h3>
    ${opts.noExcerpt ? '' : `<p>${esc(p.excerpt)}</p>`}
    <span class="go">Read article ${arrow}</span>
  </div>
</a>`).join('');
}
function catIcon(slug) { return { websites: 'web', 'ai-automation': 'ai', 'business-growth': 'chart', 'mobile-apps': 'app', 'cloud-devops': 'cloud', security: 'shield', 'design-ux': 'target',
  'for-clinics-doctors': 'clinic', 'for-d2c-brands': 'cart', 'for-coaching-institutes': 'cap', 'for-travel-brands': 'plane', 'for-retail-shops': 'store', 'for-logistics': 'truck', 'for-consultants': 'briefcase', 'for-creators': 'camera', 'for-startups': 'rocket', 'for-agencies': 'megaphone' }[slug] || 'doc'; }

export function serviceOptions(b) {
  const names = [...(b.packages || []).map((p) => p.name), ...(b.services || []).map((s) => s.title)];
  return [...new Set(names), 'Not sure yet'].map((n) => `<option>${esc(n)}</option>`).join('');
}

export function contactList(b) {
  const list = (b.contacts || []).filter((c) => c.show_contact);
  return list.map((c) => contactItem(c, 'ct ct-w')).join('');
}

export function footerCols(b) {
  const svc = (b.services || []).map((s) => `<li><a href="/services/${esc(s.slug)}">${esc(s.title)}</a></li>`).join('');
  const pages = (b.pages || []).filter((p) => p.in_footer).map((p) => `<li><a href="/page/${esc(p.slug)}">${esc(p.title)}</a></li>`).join('');
  const contacts = (b.contacts || []).filter((c) => c.show_footer && c.kind !== 'social').map((c) => `<li>${contactItem(c, 'fct')}</li>`).join('');
  const socials = (b.contacts || []).filter((c) => c.show_footer && c.kind === 'social').map((c) => `<a class="soc" href="${esc(c.value)}" target="_blank" rel="noopener" aria-label="${esc(c.label)}">${icon(contactIcon(c))}</a>`).join('');
  return `<div><h4>Services</h4><ul>${svc}</ul></div>
<div><h4>Company</h4><ul><li><a href="/#packages">Packages</a></li><li><a href="/#work">Live Demos</a></li><li><a href="/blog">Blog</a></li><li><a href="/#process">How We Work</a></li><li><a href="/#faq">FAQ</a></li>${pages}</ul></div>
<div><h4>Contact</h4><ul>${contacts || '<li><a href="/#contact">Book a discovery call</a></li>'}</ul>${socials ? `<div class="socials">${socials}</div>` : ''}</div>`;
}

export function headerContacts(b) {
  return (b.contacts || []).filter((c) => c.show_header).slice(0, 3).map((c) => contactItem(c, 'tb')).join('');
}

/* ---------- offers & ads (picture, video or banner; the whole ad is one link) ---------- */
const offerHref = (o) => o.cta_url || '#contact';
const ext = (u) => /^https?:/.test(u) && !/softgenie/.test(u) ? ' target="_blank" rel="noopener"' : '';
export const ends = (o) => (o.ends_at ? ` data-ends="${esc(o.ends_at)}"` : '');
export function offerCard(o) {
  return `<article class="offer card-fx" data-c="${esc(o.theme || 'magenta')}">
  ${o.media_url ? `<div class="offer-media">${media(o.media_url, '', o.title)}</div>` : ''}
  <div class="offer-body">
    <div class="offer-top">${o.badge ? `<span class="offer-badge">${esc(o.badge)}</span>` : ''}<span class="offer-time"${ends(o)}></span></div>
    <h3><a class="offer-link" href="${esc(offerHref(o))}" data-offer="${esc(o.id)}"${ext(offerHref(o))}>${esc(o.title)}</a></h3>
    ${o.body ? `<p>${esc(o.body)}</p>` : ''}
    <div class="offer-foot">${o.code ? `<button type="button" class="offer-code" data-copy="${esc(o.code)}" aria-label="Copy code ${esc(o.code)}">${esc(o.code)}<small>Tap to copy</small></button>` : ''}<span class="offer-cta">${esc(o.cta_label || 'Claim offer')} ${arrow}</span></div>
  </div>
</article>`;
}
export function offerBanner(o) {
  return `<a class="offer-banner" data-c="${esc(o.theme || 'magenta')}" href="${esc(offerHref(o))}" data-offer="${esc(o.id)}"${ext(offerHref(o))}>
  ${o.media_url ? media(o.media_url, 'ob-media', o.title) : ''}
  <span class="ob-text">${o.badge ? `<span class="offer-badge">${esc(o.badge)}</span>` : ''}<b>${esc(o.title)}</b>${o.body ? `<span class="ob-body">${esc(o.body)}</span>` : ''}<span class="ob-row"><span class="offer-cta">${esc(o.cta_label || 'Claim offer')} ${arrow}</span>${o.code ? `<span class="ob-code">Code: <b>${esc(o.code)}</b></span>` : ''}<span class="offer-time"${ends(o)}></span></span></span>
</a>`;
}
export function offerStrip(o) {
  return `<div class="offer-strip" data-c="${esc(o.theme || 'magenta')}"><div class="wrap"><a href="${esc(offerHref(o))}" data-offer="${esc(o.id)}"${ext(offerHref(o))}>${o.badge ? `<b>${esc(o.badge)}</b>` : ''}<span>${esc(o.title)}</span>${o.code ? `<em>Code ${esc(o.code)}</em>` : ''}<span class="offer-time"${ends(o)}></span><u>${esc(o.cta_label || 'Claim offer')}</u></a><button type="button" class="os-x" data-strip-close aria-label="Close offer">×</button></div></div>`;
}
export function offerPopup(o) {
  return `<div class="op-scrim" data-pop-close></div><div class="offer-pop" role="dialog" aria-modal="true" aria-label="${esc(o.title)}" data-c="${esc(o.theme || 'magenta')}">
  <button type="button" class="op-x" data-pop-close aria-label="Close">×</button>
  ${o.media_url ? `<div class="op-media">${media(o.media_url, '', o.title)}</div>` : ''}
  <div class="op-body">${o.badge ? `<span class="offer-badge">${esc(o.badge)}</span>` : ''}<h3>${esc(o.title)}</h3>${o.body ? `<p>${esc(o.body)}</p>` : ''}
  ${o.code ? `<button type="button" class="offer-code" data-copy="${esc(o.code)}">${esc(o.code)}<small>Tap to copy</small></button>` : ''}
  <a class="btn btn-amber" href="${esc(offerHref(o))}" data-offer="${esc(o.id)}" data-pop-go${ext(offerHref(o))}>${esc(o.cta_label || 'Claim offer')} ${arrow}</a><span class="offer-time"${ends(o)}></span></div>
</div>`;
}

/* ---------- themes: one brand colour + one accent, tinted canvas (never white) ---------- */
export const THEMES = {
  genie:   { name: 'Genie', note: 'Matches the logo: petrol teal + copper + logo orange (default)', brand: '#0f5257', accent: '#f99a2c', canvas: '#f3eee7' },
  jade:    { name: 'Jade', note: 'Deep emerald + gold cloth', brand: '#0b6e4f', accent: '#d9ae3c', canvas: '#ecf0e9' },
  ember:   { name: 'Ember', note: 'Logo orange + gold', brand: '#e2560b', accent: '#fbbf24', canvas: '#f6efe8' },
  royal:   { name: 'Royal Blue', note: 'Blue + amber', brand: '#1546d9', accent: '#f9b318', canvas: '#eceff6' },
  emerald: { name: 'Emerald', note: 'Green + amber', brand: '#047857', accent: '#f59e0b', canvas: '#ebf2ee' },
  plum:    { name: 'Plum', note: 'Violet + orange', brand: '#6d28d9', accent: '#f97316', canvas: '#f0edf6' },
};

/* ---------- hero slider ---------- */
const VIS = {
  console: () => `<div class="hv hv-console" aria-hidden="true"><div class="hv-top"><i></i><i></i><i></i><span>softgenie / your-project</span></div>
    <ul>${['Discovery call & scope', 'Wireframes approved', 'Mobile-first pages built', 'UPI / Razorpay checkout', 'AI WhatsApp assistant on', 'Live on yourbrand.in'].map((t, i) => `<li style="--d:${i}"><b>✓</b>${t}</li>`).join('')}</ul>
    <div class="hv-bar"><span>Building your product</span><em><i></i></em></div></div>`,
  chat: () => `<div class="hv hv-chat" aria-hidden="true"><div class="hv-top hv-chat-top"><b>S</b><span>AI assistant · online</span></div>
    <p class="m u" style="--d:0">Can I book a consultation this week?</p><p class="m b" style="--d:1">Of course! Thursday 10:30 AM or Friday 5 PM?</p>
    <p class="m u" style="--d:2">Friday 5 PM please.</p><p class="m b" style="--d:3">Booked ✅ Reminder will reach you on WhatsApp.</p><p class="m s" style="--d:4">Lead captured → CRM updated</p></div>`,
  speed: () => `<div class="hv hv-speed" aria-hidden="true"><svg viewBox="0 0 200 120"><path d="M20 110a80 80 0 0 1 160 0" class="g-bg"/><path d="M20 110a80 80 0 0 1 160 0" class="g-fg"/></svg>
    <div class="hv-score"><b>Fast</b><span>mobile pages</span></div><div class="hv-rows"><span style="--w:92%">Speed</span><span style="--w:88%">SEO</span><span style="--w:96%">Mobile</span></div></div>`,
  orbit: () => `<div class="hv hv-orbit" aria-hidden="true"><div class="core">S</div>${['Websites', 'Apps', 'Software', 'AI', 'SEO', 'Support'].map((t, i) => `<span class="sat" style="--i:${i}">${t}</span>`).join('')}<div class="ring r1"></div><div class="ring r2"></div></div>`,
};
export function heroSlides(list, s = {}) {
  const slides = (list && list.length ? list : [{ title: s.hero_title || 'Rise Beyond Code.', highlight: s.hero_highlight || 'Invent the Next.', body: s.hero_text || '', cta1_label: 'Start your project', cta1_url: '#contact', visual: 'console' }]);
  const n = slides.length;
  return `<div class="hs-track">${slides.map((x, i) => `<article class="hs-slide${i === 0 ? ' on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}"${i ? ' aria-hidden="true"' : ''}>
    ${x.visual === 'media' && x.media_url ? `<div class="hs-bg">${media(x.media_url, 'hs-media', x.title)}</div>` : ''}
    <div class="wrap hs-grid">
      <div class="hs-text">
        ${x.eyebrow ? `<span class="hs-eyebrow">${esc(x.eyebrow)}</span>` : ''}
        ${i === 0 ? '<h1' : '<h2'} class="hs-title">${esc(x.title)}${x.highlight ? ` <span class="hs-hl">${esc(x.highlight)}</span>` : ''}${i === 0 ? '</h1>' : '</h2>'}
        ${x.body ? `<p class="hs-body">${esc(x.body)}</p>` : ''}
        <div class="hs-cta">${x.cta1_label ? `<a class="btn btn-accent" href="${esc(x.cta1_url || '#contact')}"${i ? ' tabindex="-1"' : ''}>${esc(x.cta1_label)} ${arrow}</a>` : ''}${x.cta2_label ? `<a class="btn btn-glass" href="${esc(x.cta2_url || '#')}"${i ? ' tabindex="-1"' : ''}>${esc(x.cta2_label)}</a>` : ''}</div>
      </div>
      ${x.visual !== 'media' ? `<div class="hs-visual">${(VIS[x.visual] || VIS.console)()}</div>` : '<div></div>'}
    </div>
  </article>`).join('')}</div>
  ${n > 1 ? `<div class="hs-ctrl wrap"><div class="hs-dots" role="tablist" aria-label="Choose slide">${slides.map((x, i) => `<button type="button" role="tab" class="hs-dot${i === 0 ? ' on' : ''}" data-go="${i}" aria-label="Slide ${i + 1}: ${esc(x.title)}" aria-selected="${i === 0}"><i></i></button>`).join('')}</div>
  <span class="hs-count"><b>01</b> / ${String(n).padStart(2, '0')}</span>
  <div class="hs-btns"><button type="button" class="hs-btn" data-prev aria-label="Previous slide">${icon('back')}</button><button type="button" class="hs-btn" data-pause aria-label="Pause slides"><span class="ps">❚❚</span></button><button type="button" class="hs-btn" data-next aria-label="Next slide">${arrow}</button></div></div>` : ''}`;
}

/* ---------- live number cards ---------- */
export const statCards = (list) => (list || []).map((x) => `<div class="stat"><span class="stat-ic">${icon(x.icon || 'chart')}</span><span class="stat-num"><b class="stat-v" data-count="${Number(x.value) || 0}">${Number(x.value) || 0}</b>${x.suffix ? `<span class="stat-suf">${esc(x.suffix)}</span>` : ''}</span><span class="stat-l">${esc(x.label)}</span>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</div>`).join('');

/* ---------- banners (picture or video) ---------- */
export const banner = (u, label = '') => (u ? `<div class="banner">${media(u, 'banner-media', label)}</div>` : '');
export const heroMedia = (u) => (u ? `<div class="hero-media">${media(u, 'hero-media-el', 'Softgenie')}</div>` : '');

/* ---------- service detail ---------- */
export function serviceDetail(s, b) {
  const pk = (b.packages || []).filter((p) => p.service_slug === s.slug);
  const others = (b.services || []).filter((x) => x.slug !== s.slug).slice(0, 3);
  return `<section class="page-hero svc-hero" data-c="${slugColor(s.slug)}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span><b>${esc(s.title)}</b></nav>
    <div class="ph-grid">
      <div>
        <span class="ph-ic">${icon(s.icon)}</span>
        <h1>${esc(s.title)}</h1>
        <p class="lead">${esc(s.summary)}</p>
        <div class="cta-row"><a class="btn btn-blue" href="#contact" data-pick="${esc(s.title)}">Get a free quote ${arrow}</a><a class="btn btn-line" href="#packages">See pricing</a></div>
      </div>
      <div class="ph-card">
        ${s.cover_url ? media(s.cover_url, 'ph-img', s.title) : ''}
        <dl class="facts">
          <div><dt>Starting from</dt><dd>${esc(s.price_from)}</dd></div>
          <div><dt>Timeline</dt><dd>${esc(s.timeline || 'On request')}</dd></div>
        </dl>
        <ul class="ticks">${(s.features || []).map((f) => `<li>${icon('check')}${esc(f)}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>
<section class="sec-sm"><div class="wrap prose-wrap"><article class="prose">${s.body || ''}</article>
<aside class="side-cta" data-c="${slugColor(s.slug)}"><h3>Talk to us about ${esc(s.title)}</h3><p>Free 20-minute discovery call. Fixed quote after.</p><a class="btn btn-amber" href="#contact" data-pick="${esc(s.title)}">Book a call ${arrow}</a></aside></div></section>
${pk.length ? `<section class="sec-sm" id="packages"><div class="wrap"><span class="eyebrow">Pricing</span><h2>Packages for ${esc(s.title)}</h2><div class="pkg-grid" style="margin-top:28px">${pk.map(packageCard).join('')}</div></div></section>` : ''}
${others.length ? `<section class="sec-sm"><div class="wrap"><span class="eyebrow">More services</span><h2>You may also need</h2><div class="svc-grid light" style="margin-top:28px">${serviceCards(others)}</div></div></section>` : ''}`;
}

/* ---------- blog ---------- */
/* Original animated genie: a spirit of orange light rising from a laptop, holding a sparkle star.
   Pure SVG + CSS (no AI image, no watermark), ~4 KB, sharp at any size. */
/* Story version (footer): closed graphite laptop with the Softgenie logo on the lid → lid opens in 3D →
   screen lights → a smoky spirit of light rises → its hands pass a glowing website card toward you.
   HTML + SVG + CSS only; transform/opacity animation (smoke uses an SVG turbulence filter). */
export function genieStory() {
  const sparks = Array.from({ length: 10 }, (_, i) => `<i style="--x:${12 + ((i * 37) % 76)}%;--d:${(i * 0.37).toFixed(2)}s;--s:${0.6 + (i % 3) * 0.35}"></i>`).join('');
  return `<div class="gx" role="img" aria-label="A laptop with the Softgenie logo opens and a genie of light rises to hand over a finished website">
  <div class="gx-beam"></div><div class="gx-sparks">${sparks}</div>
  <svg class="gx-spirit" viewBox="0 0 120 90" aria-hidden="true">
    <defs>
      <filter id="gxSmoke" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed="7" result="n"><animate attributeName="baseFrequency" dur="9s" values="0.035 0.09;0.05 0.07;0.035 0.09" repeatCount="indefinite"/></feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="13" result="d"/>
        <feGaussianBlur in="d" stdDeviation="1.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="d"/></feMerge>
      </filter>
      <filter id="gxGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="gxS" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e2560b" stop-opacity=".2"/><stop offset=".35" stop-color="#f7941d"/><stop offset=".8" stop-color="#ffc27a"/><stop offset="1" stop-color="#fff0d6"/></linearGradient>
      <radialGradient id="gxHead" cx="45%" cy="40%"><stop offset="0" stop-color="#fff3dc"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#f7941d" stop-opacity=".1"/></radialGradient>
    </defs>
    <g class="gx-body" filter="url(#gxSmoke)">
      <path d="M50 90C38 76 64 68 52 54S42 38 56 28" fill="none" stroke="url(#gxS)" stroke-width="12" stroke-opacity=".7" stroke-linecap="round"/><path d="M53 90C44 80 60 70 55 60S47 44 58 34" fill="none" stroke="#fff0d6" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/><path d="M44 88C34 72 58 70 46 52" fill="none" stroke="#ffb347" stroke-opacity=".25" stroke-width="7" stroke-linecap="round"/><path d="M60 86C72 74 56 64 64 50" fill="none" stroke="#ffcf8a" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/><path d="M46 88C58 80 40 70 50 60" fill="none" stroke="#f7941d" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>
      <path d="M47 90C64 78 38 66 52 52S66 38 58 28" fill="none" stroke="#ffcf8a" stroke-opacity=".6" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M54 32c-7 2-12 6-13 13M60 31c10-1 18-4 26-10" fill="none" stroke="url(#gxS)" stroke-width="5.5" stroke-linecap="round"/>
    </g>
    <g class="gx-head" filter="url(#gxGlow)">
      <circle cx="57" cy="16" r="15" fill="#ffb347" opacity=".22"/><path d="M57 3c8 0 13 6 13 13 0 5-2.5 8.6-6.2 10.6l-1 4.4h-9.4l-.8-4.6C48.9 24.3 46.5 20.5 46.5 16 46.5 9 51 3 57 3z" fill="url(#gxHead)"/>
      <path d="M61.5 14.5c.8.4 1.6.4 2.4 0M53.2 14.5c.8.4 1.6.4 2.4 0M56.4 21c1.4.8 3 .8 4.3 0" stroke="#b8460a" stroke-width="1" stroke-linecap="round" fill="none" opacity=".8"/>
      <path class="gx-hand l" d="M41 45c-3 1-5 3-5.5 5.5" stroke="#ffd9a8" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path class="gx-hand r" d="M86 21c3-1 6-1 8 1" stroke="#ffd9a8" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    </g>
  </svg>
  <div class="gx-card" aria-hidden="true"><b></b><i></i><i></i><span></span><span></span><span></span></div>
  <div class="gx-lap" aria-hidden="true">
    <div class="gx-lid">
      <div class="gx-face gx-screen"><div class="gx-glow"><em></em><em></em><em></em></div></div>
      <div class="gx-face gx-back"><img src="/assets/img/mark-96.webp" alt="" width="20" height="20" loading="lazy" decoding="async"><span>softgenie</span></div>
    </div>
    <div class="gx-deck"></div><div class="gx-lip"></div>
  </div>
  <div class="gx-desk"></div>
</div>`;
}

export function genieFigure() {
  const dust = [[64, 70, 0], [96, 66, .6], [72, 52, 1.2], [100, 48, 1.8], [58, 40, 2.4], [90, 30, .9], [110, 36, 2.1], [68, 26, 1.5]]
    .map(([x, y, d]) => `<circle cx="${x}" cy="${y}" r="${d % 1 ? .9 : 1.2}" style="animation-delay:${d}s"/>`).join('');
  return `<svg class="gm" viewBox="0 0 160 100" role="img" aria-label="Genie of light rising from a laptop">
<defs>
  <radialGradient id="gmBg" cx="55%" cy="30%" r="80%"><stop offset="0" stop-color="#16656a"/><stop offset=".6" stop-color="#0b3d42"/><stop offset="1" stop-color="#2a1408"/></radialGradient>
  <linearGradient id="gmS" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f7941d"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe7bf"/></linearGradient>
  <linearGradient id="gmScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc06a"/><stop offset="1" stop-color="#e2560b"/></linearGradient>
  <radialGradient id="gmHalo"><stop offset="0" stop-color="#ffd59a" stop-opacity=".95"/><stop offset="1" stop-color="#f7941d" stop-opacity="0"/></radialGradient>
  <linearGradient id="gmBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9e6" stop-opacity=".22"/><stop offset="1" stop-color="#bfe9e6" stop-opacity="0"/></linearGradient>
  <filter id="gmGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="160" height="100" rx="12" fill="url(#gmBg)"/>
<path class="gm-beam" d="M104 0h22L94 100H70z" fill="url(#gmBeam)"/>
<g class="gm-dust" fill="#ffd27f">${dust}</g>
<ellipse cx="80" cy="91" rx="46" ry="5" fill="#ff8a2a" opacity=".16"/>
<ellipse class="gm-ring" cx="80" cy="89" rx="38" ry="4.2" fill="none" stroke="#ffc27a" stroke-width="1.1" stroke-dasharray="1.2 4.5" stroke-linecap="round"/>
<g class="gm-laptop">
  <path d="M56 42h48a3 3 0 0 1 3 3v35H53V45a3 3 0 0 1 3-3z" fill="#1d2a2e"/>
  <rect class="gm-screen" x="56.5" y="45" width="47" height="32" rx="1.5" fill="url(#gmScr)"/>
  <path d="M62 70c8-6 14 2 22-4s12-2 16-6" fill="none" stroke="#fff5e6" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M44 80h72l8 8H36z" fill="#34464b"/><path d="M44 80h72" stroke="#7d9599" stroke-width=".8"/>
  <path d="M48 83.5h64M50 86h60" stroke="#24343a" stroke-width="1" stroke-dasharray="3 1.6"/>
</g>
<g class="gm-spirit" filter="url(#gmGlow)">
  <g class="gm-body">
    <path class="gm-wisp w1" d="M80 66C70 57 93 50 83 40S70 27 82 20" fill="none" stroke="url(#gmS)" stroke-width="5" stroke-linecap="round"/>
    <path class="gm-wisp w2" d="M77 68C92 58 66 50 79 39S94 29 85 21" fill="none" stroke="#ffcf8a" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>
    <path class="gm-wisp w3" d="M84 67C74 62 96 54 86 45" fill="none" stroke="#ffe7bf" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
    <circle class="gm-halo" cx="84" cy="15" r="11" fill="url(#gmHalo)"/>
    <path d="M84 8.5c3.6 0 6 2.8 6 6.2 0 2.4-1.3 4.3-3.2 5.3l-.6 2.2h-4.6l-.4-2.4c-1.8-1-3-2.9-3-5.1 0-3.4 2.4-6.2 5.8-6.2z" fill="url(#gmS)"/>
    <path class="gm-arm" d="M83 29c8-1 14-5 20-9" fill="none" stroke="url(#gmS)" stroke-width="2.4" stroke-linecap="round"/>
    <path class="gm-arm" d="M81 32c9 0 16-3 22-8" fill="none" stroke="#ffcf8a" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <path class="gm-star" d="M110 7l1.9 6.1L118 15l-6.1 1.9L110 23l-1.9-6.1L102 15l6.1-1.9z" fill="#fff4dc"/>
</g>
</svg>`;
}

/* footer text without repeating the brand name or the tagline (both are shown above it) */
export function footerBio(bio = '', tagline = '') {
  let t = String(bio || '').replace(/^\s*softgenie\s*[|·:—–-]\s*/i, '');
  const drop = [tagline, 'Rise Beyond Code. Invent the Next.'].filter(Boolean);
  for (const x of drop) t = t.split(x).join('');
  return t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').replace(/^[\s.,|]+|[\s|]+$/g, '').trim();
}

/* pattern variant for a page: same slug → same pattern, neighbours differ */
export const pv = (slug = '', n = 8) => { let h = 7; for (const c of String(slug)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % n; };

export function postBody(p, related = []) {
  const url = SITE_URL + '/blog/' + p.slug;
  return `<div class="read-bar" id="readBar"></div>
<article class="post" data-c="${catColor(p.category_slug)}">
  <header class="post-head page-hero"><div class="wrap narrow">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a>${p.category ? `<span>/</span><a href="/blog?cat=${esc(p.category_slug)}">${esc(p.category)}</a>` : ''}</nav>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.excerpt)}</p>
    <div class="byline"><span class="av">${esc((p.author_name || 'S')[0])}</span><span><b>${esc(p.author_name || 'Softgenie Team')}</b>${fmtDate(p.published_at)} · ${p.read_min || 3} min read</span>
      <span class="share"><a href="https://wa.me/?text=${encodeURIComponent(p.title + ' ' + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${icon('whatsapp')}</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${icon('linkedin')}</a><button type="button" data-copy="${esc(url)}" aria-label="Copy link">${icon('link')}</button></span>
    </div>
  </div></header>
  ${p.cover_url ? `<div class="wrap narrow">${media(p.cover_url, 'post-cover', p.title)}</div>` : ''}
  <div class="wrap narrow post-grid">
    <div class="prose" id="postBody">${p.body || ''}</div>
  </div>
  <div class="wrap narrow"><div class="post-cta"><div><h3>Want this for your business?</h3><p>Book a free 20-minute discovery call with Softgenie.</p></div><a class="btn btn-amber" href="#contact">Talk to us ${arrow}</a></div>
  ${(p.tags || []).length ? `<div class="tags">${p.tags.map((t) => `<a href="/blog?q=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>` : ''}</div>
</article>
${related.length ? `<section class="sec-sm"><div class="wrap"><span class="eyebrow">Keep reading</span><h2>Related articles</h2><div class="post-grid3" style="margin-top:28px">${postCards(related)}</div></div></section>` : ''}`;
}
