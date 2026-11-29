import * as R from '/assets/js/render.js';

const C = window.SG_CONFIG || {};
const d = document, root = d.documentElement;
const page = d.body.dataset.page || 'home';
const H = { apikey: C.anon, Authorization: 'Bearer ' + C.anon, 'Content-Type': 'application/json' };
const $ = (s, el = d) => el.querySelector(s);
const $$ = (s, el = d) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');
/* pages opened through a shell (new service/article not yet pre-built) still get their own pattern */
if (!d.body.dataset.pv && /^(service|post|page)$/.test(page)) d.body.dataset.pv = R.pv(location.pathname.split('/').filter(Boolean).pop(), page === 'service' ? 6 : 8);

export async function rpc(fn, body = {}) {
  const r = await fetch(`${C.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: H, body: JSON.stringify(body) });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error((j && (j.message || j.hint)) || 'Request failed');
  return j;
}
export async function rest(path) {
  const r = await fetch(`${C.url}/rest/v1/${path}`, { headers: H });
  if (!r.ok) throw new Error('Request failed');
  return r.json();
}
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* ---------- toast ---------- */
let toastEl;
function toast(msg) {
  toastEl = toastEl || d.body.appendChild(Object.assign(d.createElement('div'), { className: 'toast', role: 'status' }));
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- reveal + card glow ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
/* ---------- videos: muted, looping, inline; play only while visible (smooth + saves data) ---------- */
const vio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
}), { threshold: 0.25 }) : null;
function initVideos(scope = d) {
  $$('video[data-auto]:not([data-ready])', scope).forEach((v) => {
    v.dataset.ready = '1'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', '');
    if (still || !vio) return; // reduced motion: keep the first frame, no autoplay
    v.addEventListener('loadeddata', () => v.classList.add('ready'), { once: true });
    vio.observe(v);
  });
}
d.addEventListener('visibilitychange', () => { if (d.hidden) $$('video[data-auto]').forEach((v) => v.pause()); });
/* fresh data rises in smoothly instead of popping (lists swapped after live refresh) */
if ('MutationObserver' in window && !still) {
  const LISTS = '[id$="List"],[id$="Banners"],#svcAll,#feat';
  new MutationObserver((ms) => {
    let i = 0;
    for (const m of ms) {
      if (!(m.target instanceof Element) || !m.target.matches(LISTS)) continue;
      for (const n of m.addedNodes) if (n.nodeType === 1 && !n.classList.contains('rv') && !n.classList.contains('skel')) { n.style.setProperty('--fi', i++ % 8); n.classList.add('fresh'); }
    }
  }).observe(d.body, { childList: true, subtree: true });
}
/* home page film: muted preview loops while on screen; "Play with sound" plays it from the start */
function applyFilm(s) {
  const sec = $('#film'); if (!sec) return;
  sec.hidden = s.show_film === false;
  const t = $('#filmTitle'), p = $('#filmText'), v = $('#filmVid');
  if (t && s.film_title) t.textContent = s.film_title;
  if (p && s.film_text) p.textContent = s.film_text;
  if (v) { const src = s.film_url || '/assets/media/softgenie-film.mp4', po = s.film_poster || '/assets/media/softgenie-film-poster.webp'; if (v.dataset.src !== src) { v.dataset.src = src; if (v.dataset.on) { v.src = src; v.load(); } } if (v.getAttribute('poster') !== po) v.setAttribute('poster', po); }
}
(function filmPlayer() {
  const v = $('#filmVid'), btn = $('#filmSnd'); if (!v) return;
  let loud = false;
  const start = () => { if (!v.dataset.on) { v.dataset.on = '1'; v.src = v.dataset.src; } const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); };
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { if (es[0].isIntersecting) { if (!still || loud) start(); } else v.pause(); }, { threshold: 0.35 }).observe(v);
  btn && btn.addEventListener('click', () => {
    loud = true; v.muted = false; v.loop = false; v.controls = true; if (!v.dataset.on) { v.dataset.on = '1'; v.src = v.dataset.src; } v.currentTime = 0; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); btn.hidden = true;
  });
  v.addEventListener('ended', () => { if (loud) { loud = false; v.muted = true; v.loop = true; v.controls = false; if (btn) btn.hidden = false; start(); } });
})();/* home top section: the Softgenie film plays once as the background, then fades away
   and the normal top section (patterns, panel, slides) returns. Admin: Settings > Home page film. */
const HERO_FILM_END = 18; // stop at the hand-over, before the film's own end card and text
function heroFilmDone(now) {
  const el = $('#heroSlider'), f = $('#heroFilm'); if (!el || !f || !el.classList.contains('film-on')) return;
  el.classList.remove('film-on'); el.classList.add('film-out');
  const v = $('video', f);
  setTimeout(() => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } f.remove(); el.classList.remove('has-film', 'film-out'); el.dispatchEvent(new Event('film-done')); }, now ? 0 : 1300);
}
(function heroFilm() {
  const el = $('#heroSlider'), f = $('#heroFilm'); if (!el || !f) return;
  const v = $('video', f);
  if (still || !v) { heroFilmDone(true); return; }
  let started = false;
  const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => heroFilmDone(true)); };
  v.addEventListener('playing', () => { started = true; f.classList.add('playing'); });
  v.addEventListener('timeupdate', () => { if (v.currentTime >= HERO_FILM_END) heroFilmDone(); });
  v.addEventListener('ended', () => heroFilmDone());
  v.addEventListener('error', () => heroFilmDone(true));
  setTimeout(() => { if (!started) heroFilmDone(true); }, 6000); // slow network: don't hold the page
  f.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hf]'); if (!b) return;
    if (b.dataset.hf === 'skip') heroFilmDone();
    else { v.muted = !v.muted; b.textContent = v.muted ? 'Sound on' : 'Sound off'; b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); }
  });
  go();
})();/* logo = home, always: on the home page it glides to the top (and closes the menu), elsewhere it opens home */
d.addEventListener('click', (e) => {
  const a = e.target.closest('a.brand, a.ftr-lock'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  d.body.classList.remove('menu-open'); const bg = d.getElementById('burger'); if (bg) bg.setAttribute('aria-expanded', 'false');
  if (location.pathname === '/' || location.pathname === '/index.html') {
    e.preventDefault();
    if (location.hash) history.replaceState(null, '', '/');
    scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }
});
/* footer credit: "genie" ⇄ genie-of-light animation */
function genieCredit() {
  const g = $('.gn'); if (!g) return;
  let on = false, held = false, t = 0, seen = false;
  const v = g.querySelector('video');
  const load = () => { if (!v || v.dataset.ready) return; v.dataset.ready = '1'; v.innerHTML = `<source src="${v.dataset.srcWebm}" type="video/webm"><source src="${v.dataset.srcMp4}" type="video/mp4">`; v.load(); };
  const set = (x) => { on = x; g.classList.toggle('on', x); if (!v) return; if (x) { load(); v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); } else setTimeout(() => { if (!on) v.pause(); }, 450); };
  const cycle = () => { clearTimeout(t); if (still || held || !seen) return; t = setTimeout(() => { set(!on); cycle(); }, on ? 8200 : 2600); };
  const hold = (v) => { held = v; set(v); if (!v) cycle(); };
  g.addEventListener('mouseenter', () => hold(true));
  g.addEventListener('mouseleave', () => hold(false));
  g.addEventListener('focus', () => hold(true));
  g.addEventListener('blur', () => hold(false));
  g.addEventListener('click', (e) => { if (matchMedia('(hover: none)').matches) { e.preventDefault(); held = !on; set(!on); if (!on) cycle(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) { clearTimeout(t); t = setTimeout(() => { set(true); cycle(); }, 700); } else { clearTimeout(t); if (!held) set(false); } }, { threshold: 0.6 }).observe(g);
}
genieCredit();
function reveal(scope = d) {
  initVideos(scope);
  $$('.rv:not(.in)', scope).forEach((el, i) => { if (io && !still) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); } else el.classList.add('in'); });
}
d.addEventListener('pointermove', (e) => {
  const c = e.target.closest && e.target.closest('.card-fx');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
}, { passive: true });

/* ---------- header ---------- */
const hdr = $('.hdr');
addEventListener('scroll', () => hdr && hdr.classList.toggle('stuck', scrollY > 8), { passive: true });
const burger = $('#burger');
const menu = (o) => { d.body.classList.toggle('menu-open', o); burger && burger.setAttribute('aria-expanded', o); };
burger && burger.addEventListener('click', () => menu(!d.body.classList.contains('menu-open')));
$$('.nav a').forEach((a) => { a.addEventListener('click', () => menu(false)); if (a.pathname !== '/' && location.pathname.startsWith(a.pathname) && !a.hash) a.classList.add('on'); });
const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

/* ---------- click helpers ---------- */
d.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) { const sel = $('#service'); if (sel) { const v = pick.dataset.pick; const o = [...sel.options].find((x) => x.text === v); if (o) sel.value = o.value; else { sel.add(new Option(v, v, true, true)); } } }
  const tab = e.target.closest('.tab');
  if (tab) { $$('.tab', tab.parentElement).forEach((x) => { const on = x === tab; x.setAttribute('aria-selected', on); const p = d.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); }
  const cp = e.target.closest('[data-copy]');
  if (cp) { e.preventDefault(); e.stopPropagation(); navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).then(() => toast(cp.classList.contains('offer-code') ? `Code ${cp.dataset.copy} copied` : 'Link copied')); }
  // offers: count the click in the background (keepalive) — never delays the link
  const of = e.target.closest('[data-offer]');
  if (of && of.dataset.offer) { try { fetch(`${C.url}/rest/v1/rpc/offer_click`, { method: 'POST', headers: H, body: JSON.stringify({ p_id: of.dataset.offer }), keepalive: true }).catch(() => {}); } catch {} }
  if (e.target.closest('[data-pop-close]') || e.target.closest('[data-pop-go]')) closePopup();
  if (e.target.closest('[data-strip-close]')) { const s = e.target.closest('.offer-strip'); if (s) { try { sessionStorage.setItem('sg_strip_' + (s.querySelector('[data-offer]') || {}).dataset?.offer, '1'); } catch {} s.remove(); } }
});
d.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopup(); });

/* ---------- offers: strip, pop-up, countdown ---------- */
const seen = (k) => { try { return sessionStorage.getItem(k) === '1'; } catch { return false; } };
const mark = (k) => { try { sessionStorage.setItem(k, '1'); } catch {} };
function offersChrome(b) {
  const s = b.settings || {}, list = s.show_offers === false ? [] : (b.offers || []);
  // strip (first one), right under the header
  const st = list.find((o) => o.placement === 'strip' && !seen('sg_strip_' + o.id));
  const cur = $('.offer-strip');
  if (!st && cur) cur.remove();
  if (st && (!cur || cur.dataset.id !== st.id)) { if (cur) cur.remove(); const hdr = $('.hdr'); if (hdr) { hdr.insertAdjacentHTML('beforebegin', R.offerStrip(st)); $('.offer-strip').dataset.id = st.id; } }
  // pop-up: once per visit, after a short pause, never over a form the visitor is typing in
  const pop = list.find((o) => o.placement === 'popup' && !seen('sg_pop_' + o.id));
  if (pop && !offersChrome.popTimer && !$('.offer-pop')) {
    offersChrome.popTimer = setTimeout(() => {
      if ($('.offer-pop') || (d.activeElement && /INPUT|TEXTAREA|SELECT/.test(d.activeElement.tagName))) return;
      mark('sg_pop_' + pop.id);
      const wrap = d.createElement('div'); wrap.className = 'op-wrap'; wrap.innerHTML = R.offerPopup(pop); d.body.appendChild(wrap);
      initVideos(wrap); tickOffers();
      requestAnimationFrame(() => wrap.classList.add('show'));
      const x = $('.op-x', wrap); x && x.focus({ preventScroll: true });
    }, 3500);
  }
  tickOffers();
}
function closePopup() { const w = $('.op-wrap'); if (!w) return; w.classList.remove('show'); setTimeout(() => w.remove(), 250); }
function tickOffers() {
  const now = Date.now();
  $$('[data-ends]').forEach((el) => {
    const left = new Date(el.dataset.ends).getTime() - now;
    if (left <= 0) { const box = el.closest('.offer,.offer-banner,.offer-strip,.offer-pop'); if (box) (box.closest('.op-wrap') || box).remove(); return; }
    const dd = Math.floor(left / 864e5), hh = Math.floor((left % 864e5) / 36e5), mm = Math.floor((left % 36e5) / 6e4);
    el.textContent = 'Ends in ' + (dd ? `${dd}d ${hh}h` : hh ? `${hh}h ${mm}m` : `${Math.max(1, mm)}m`);
  });
  $$('#offerList').forEach((l) => { const sec = $('#offers'); if (sec && !l.children.length) sec.hidden = true; });
}
setInterval(tickOffers, 30000);

/* ---------- shared chrome (topbar, footer, whatsapp, contacts) ---------- */
let B = null;
function applyChrome(b) {
  const s = b.settings || {};
  applyFilm(s);
  const tb = $('#topbar');
  if (tb) {
    const items = R.headerContacts(b), ann = s.announcement ? `<span class="ann">${R.esc(s.announcement)}</span>` : '';
    tb.innerHTML = items || ann ? `<div class="wrap"><div class="tb-l">${items}</div>${ann}</div>` : '';
  }
  const fc = $('#ftrCols'); if (fc) fc.innerHTML = R.footerCols(b);
  pageBanner(b);
  offersChrome(b);
  applyTheme(b.settings);
  const bio = $('#ftrBio'); if (bio && s.footer_bio) bio.textContent = R.footerBio(s.footer_bio, s.tagline);
  const tag = $('#ftrTag'); if (tag && s.tagline) tag.textContent = s.tagline;
  const wa = R.waNumber(b);
  const waMsg = s.whatsapp_message || 'Hi Softgenie, I would like to discuss a project.';
  $$('[data-wa]').forEach((a) => { if (wa) { a.href = `https://wa.me/${wa}?text=${encodeURIComponent(waMsg)}`; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; } else a.hidden = true; });
  const cl = $('#ctList'); if (cl) cl.innerHTML = R.contactList(b);
  const sel = $('#service'); if (sel) { const cur = sel.value; sel.innerHTML = R.serviceOptions(b); if (cur) sel.value = cur; }
  if (s.ga4_id && !window.gtag && /^G-[A-Z0-9]+$/.test(s.ga4_id)) loadGA(s.ga4_id);
}
function loadGA(id) {
  const sc = d.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; d.head.appendChild(sc);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', id);
}

/* ---------- home ---------- */
function renderHome(b) {
  const s = b.settings || {};
  const set = (id, html, hideEmpty) => { const el = d.getElementById(id); if (!el) return; el.innerHTML = html; const sec = el.closest('[data-sec]'); if (sec && hideEmpty) sec.hidden = !html.trim(); };
  set('heroText', R.heroText(s));
  const hsl = $('#heroSlider');
  if (hsl) { hsl.dataset.sec = Number(s.slide_seconds) || 6; const keep = $$('.hs-split,.hero-film', hsl); hsl.innerHTML = R.heroSlides(b.slides, s); keep.reverse().forEach((k) => hsl.prepend(k)); initSlider(); if (s.hero_film === false) heroFilmDone(true); }
  const stl = $('#statList'), sts = $('#statsSec');
  if (stl) { stl.innerHTML = R.statCards(b.stats); if (sts) sts.hidden = s.show_stats === false || !(b.stats || []).length; countUp(stl); }
  const offs = s.show_offers === false ? [] : (b.offers || []);
  const ol = $('#offerList'), ob = $('#offerBanners');
  if (ol) { ol.innerHTML = offs.filter((o) => o.placement === 'home').map(R.offerCard).join(''); $('#offers').hidden = !ol.children.length; }
  if (ob) { ob.innerHTML = offs.filter((o) => o.placement === 'banner').map(R.offerBanner).join(''); ob.hidden = !ob.children.length; }
  if (s.offers_title) { const t = $('#offersTitle'); if (t) t.textContent = s.offers_title; }
  const hv = $('#heroVisual');
  if (hv && (s.hero_media || '') !== (hv.dataset.hm || '')) {
    hv.dataset.hm = s.hero_media || '';
    if (s.hero_media) hv.innerHTML = R.heroMedia(s.hero_media); else if (heroOriginal) { hv.innerHTML = heroOriginal; heroAnimations(); }
  }
  set('indList', R.industries(b.industries));
  const strip = $('#indStrip');
  if (strip) {
    strip.hidden = s.show_industries === false || !(b.industries || []).length;
    strip.style.setProperty('--spd', (Number(s.industries_speed) || 45) + 's');
    const t = $('#indTitle'); if (t) t.textContent = s.industries_title || 'Built for growing businesses';
  }
  set('svcList', R.serviceCards(b.services));
  set('pkgList', R.packages(b.packages, s), true);
  set('workList', R.projects(b.projects), true);
  set('whyList', R.reasons(b.reasons));
  set('stepList', R.steps(b.steps));
  set('tstList', R.testimonials(b.testimonials), true);
  set('faqList', R.faqs(b.faqs), true);
  set('blogList', R.postCards(b.posts), true);
  const toggle = (id, on) => { const el = d.getElementById(id); if (el) el.hidden = !on; };
  toggle('packages', s.show_prices !== false && (b.packages || []).length);
  toggle('work', s.show_demos !== false && (b.projects || []).length);
  toggle('testimonials', s.show_testimonials !== false && (b.testimonials || []).length);
  toggle('blog', s.show_blog !== false && (b.posts || []).length);
  if (s.cta_title) { const t = $('#ctaTitle'); if (t) t.textContent = s.cta_title; }
  if (s.cta_text) { const t = $('#ctaText'); if (t) t.textContent = s.cta_text; }
  reveal();
}

/* ---------- theme ---------- */
function applyTheme(s) {
  const t = s && s.theme; if (t && R.THEMES[t] && root.dataset.theme !== t) root.dataset.theme = t;
  /* admin Design studio: colours + patterns per page, applied live */
  const key = JSON.stringify((s && s.design) || null);
  if (key !== applyTheme.k) { applyTheme.k = key; import('/assets/js/design.js').then((D) => { let st = d.getElementById('designCss'); if (!st) { st = d.createElement('style'); st.id = 'designCss'; d.head.appendChild(st); } const css = D.designCss(s && s.design); if (st.textContent !== css) st.textContent = css; }).catch(() => {}); }
}

/* ---------- hero slider: auto, swipe/drag, keyboard, pause on hover/focus/hidden tab ---------- */
let slider = null;
function initSlider() {
  const el = $('#heroSlider'); if (!el) return;
  if (slider) slider.stop();
  const ac = new AbortController(), sig = { signal: ac.signal }; // every listener is removed on re-init
  const slides = $$('.hs-slide', el), dots = $$('.hs-dot', el), count = $('.hs-count b', el);
  const n = slides.length; if (n < 2) { initVideos(el); return; }
  const sec = Math.max(3, Math.min(20, +el.dataset.sec || 6));
  el.style.setProperty('--sec', sec + 's');
  let i = 0, timer = null, paused = still, hover = false;
  const go = (k, user) => {
    i = (k + n) % n;
    slides.forEach((s, j) => { const on = j === i; s.classList.toggle('on', on); s.setAttribute('aria-hidden', on ? 'false' : 'true'); $$('a,button', s).forEach((a) => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1'))); const v = $('video', s); if (v) { if (on && !still) { const p = v.play(); p && p.catch && p.catch(() => {}); } else v.pause(); } });
    dots.forEach((d2, j) => { d2.classList.toggle('on', j === i); d2.setAttribute('aria-selected', j === i); d2.classList.remove('run'); });
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    restart(user);
  };
  const restart = () => { clearTimeout(timer); dots.forEach((d2) => d2.classList.remove('run')); if (paused || hover || d.hidden || el.classList.contains('film-on')) return; void (dots[i] && dots[i].offsetWidth); dots[i] && dots[i].classList.add('run'); timer = setTimeout(() => go(i + 1), sec * 1000); };
  const setPaused = (p) => { paused = p; el.classList.toggle('paused', p); const pb = $('[data-pause]', el); if (pb) { pb.setAttribute('aria-label', p ? 'Play slides' : 'Pause slides'); pb.innerHTML = p ? '<span class="ps">▶</span>' : '<span class="ps">❚❚</span>'; } restart(); };
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go],[data-prev],[data-next],[data-pause]'); if (!t) return;
    if (t.hasAttribute('data-prev')) go(i - 1, true); else if (t.hasAttribute('data-next')) go(i + 1, true); else if (t.hasAttribute('data-pause')) setPaused(!paused); else go(+t.dataset.go, true);
  }, sig);
  el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { go(i - 1, true); e.preventDefault(); } if (e.key === 'ArrowRight') { go(i + 1, true); e.preventDefault(); } }, sig);
  el.addEventListener('film-done', () => restart(), sig);
  el.addEventListener('mouseenter', () => { hover = true; restart(); }, sig); el.addEventListener('mouseleave', () => { hover = false; restart(); }, sig);
  el.addEventListener('focusin', () => { hover = true; restart(); }, sig); el.addEventListener('focusout', () => { hover = false; restart(); }, sig);
  // swipe / drag
  let x0 = null, y0 = 0, dx = 0;
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('a,button')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; }, sig);
  el.addEventListener('pointermove', (e) => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) el.classList.add('dragging'); }, sig);
  const end = () => { if (x0 === null) return; el.classList.remove('dragging'); if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), true); x0 = null; };
  el.addEventListener('pointerup', end, sig); el.addEventListener('pointercancel', end, sig); el.addEventListener('pointerleave', end, sig);
  d.addEventListener('visibilitychange', () => restart(), sig);
  initVideos(el); go(0);
  slider = { stop() { clearTimeout(timer); ac.abort(); } };
}

/* ---------- live numbers: count up once when seen ---------- */
function countUp(scope = d) {
  $$('.stat-v[data-count]:not([data-done])', scope).forEach((el) => {
    const target = +el.dataset.count || 0;
    const run = () => {
      el.dataset.done = '1'; if (still || target === 0) { el.textContent = target.toLocaleString('en-IN'); return; }
      const t0 = performance.now(), dur = Math.min(1800, 600 + target * 8);
      const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(target * e).toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(step); };
      el.textContent = '0'; requestAnimationFrame(step);
    };
    if (!io) return run();
    const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.4 }); o.observe(el);
  });
}

const heroOriginal = (() => { const hv = d.getElementById('heroVisual'); return hv && !hv.dataset.hm ? hv.innerHTML : ''; })();
function pageBanner(b) {
  const pb = $('#pageBanner'); if (!pb) return;
  const u = (b.settings || {})[pb.dataset.key] || '';
  if (u !== (pb.dataset.u || '')) { pb.dataset.u = u; pb.innerHTML = R.banner(u); initVideos(pb); }
}
function heroAnimations() {
  const steps = $$('#build .step'), bar = $('#buildBar'), txt = $('#buildTxt');
  if (steps.length) {
    let n = 0;
    const tick = () => { if (n < steps.length) { steps[n].classList.add('on', 'done'); steps[n].querySelector('i').textContent = '✓'; n++; bar.style.width = (n / steps.length) * 100 + '%'; if (n === steps.length) { txt.textContent = 'Live! 🚀'; setTimeout(reset, 3200); } else setTimeout(tick, 700); } };
    const reset = () => { n = 0; steps.forEach((s, i) => { s.classList.remove('on', 'done'); s.querySelector('i').textContent = i + 1; }); bar.style.width = '0'; txt.textContent = 'Building your product…'; setTimeout(tick, 600); };
    if (still) { steps.forEach((s) => s.classList.add('on', 'done')); bar.style.width = '100%'; txt.textContent = 'Live! 🚀'; } else setTimeout(tick, 500);
  }
  const chat = $('#chat');
  if (chat) {
    const msgs = $$('.msg', chat), typ = $('.typing', chat);
    const play = () => { let i = 0; (function next() {
      if (i >= msgs.length) { setTimeout(() => { msgs.forEach((m) => m.classList.remove('show')); i = 0; setTimeout(next, 700); }, 5000); return; }
      const m = msgs[i];
      if (m.classList.contains('b')) { chat.insertBefore(typ, m); typ.classList.add('show'); setTimeout(() => { typ.classList.remove('show'); m.classList.add('show'); i++; setTimeout(next, 900); }, 1000); }
      else { m.classList.add('show'); i++; setTimeout(next, 900); }
    })(); };
    if (still || !io) msgs.forEach((m) => m.classList.add('show'));
    else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: 0.35 }).observe(chat);
  }
}

/* ---------- services list ---------- */
function renderServices(b) { const el = $('#svcAll'); if (el) { el.innerHTML = R.serviceCards(b.services); reveal(); } }

/* ---------- service detail ---------- */
async function loadService() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [s] = await rest(`services?slug=eq.${encodeURIComponent(slug)}&select=*`);
    if (!s) { notFound(app); return; }
    const b = B || (await bundleP.catch(() => null)) || { services: [], packages: [] };
    const key = s.updated_at + '|' + (b.v || '');
    if (app.dataset.updated !== s.updated_at && app.dataset.updated !== key) {
      app.innerHTML = R.serviceDetail(s, b);
      app.dataset.updated = s.updated_at;
    }
    d.title = (s.seo_title || s.title) + ' | Softgenie';
    setMeta('description', s.seo_desc || s.summary);
    const sel = $('#service');
    if (sel) { const o = [...sel.options].find((x) => x.text === s.title); if (o) sel.value = o.value; }
    reveal();
  } catch { if (!app.innerHTML.trim()) app.innerHTML = '<div class="wrap sec-sm"><p class="empty">Could not load this page. Please refresh.</p></div>'; }
}

/* ---------- blog list ---------- */
const PER = 9;
async function loadBlog() {
  const qs = new URLSearchParams(location.search);
  let cat = qs.get('cat') || '', q = qs.get('q') || '', pg = Math.max(1, +qs.get('page') || 1);
  const list = $('#postList'), feat = $('#featured'), cats = $('#cats'), inp = $('#q'), pager = $('#pager');
  if (inp) inp.value = q;
  let categories = [];
  try { categories = await rest('categories?select=slug,name&order=sort'); } catch {}
  const btn = (c) => `<button class="cat${c.slug === cat ? ' on' : ''}" data-cat="${R.esc(c.slug)}" data-c="${R.catColor(c.slug)}">${R.esc(c.name)}</button>`;
  const topics = categories.filter((c) => !c.slug.startsWith('for-')), inds = categories.filter((c) => c.slug.startsWith('for-'));
  cats.innerHTML = `<div class="cat-row"><button class="cat${cat ? '' : ' on'}" data-cat="">All</button>${topics.map(btn).join('')}</div>`
    + (inds.length ? `<div class="cat-row ind-row"><span class="cat-lbl">By industry</span>${inds.map(btn).join('')}</div>` : '');
  const onCat = cats.querySelector('.cat.on'); if (onCat && cat) onCat.scrollIntoView({ block: 'nearest', inline: 'center' });

  let first = true;
  async function run() {
    if (!first || !list.children.length) list.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div>';
    first = false;
    let path = `posts?select=slug,title,excerpt,cover_url,published_at,read_min,featured,tags,categories(name,slug)&order=featured.desc,published_at.desc`;
    if (cat) path = path.replace('categories(', 'categories!inner(') + `&categories.slug=eq.${encodeURIComponent(cat)}`;
    if (q) { const t = q.replace(/[(),*%]/g, ' ').trim(); path += `&or=(title.ilike.*${encodeURIComponent(t)}*,excerpt.ilike.*${encodeURIComponent(t)}*,tags.cs.{${encodeURIComponent(t.toLowerCase())}})`; }
    const from = (pg - 1) * PER;
    try {
      const r = await fetch(`${C.url}/rest/v1/${path}`, { headers: { ...H, Range: `${from}-${from + PER}`, Prefer: 'count=exact' } });
      const rows = (await r.json()).map((p) => ({ ...p, category: p.categories && p.categories.name, category_slug: p.categories && p.categories.slug }));
      const total = +((r.headers.get('content-range') || '').split('/')[1] || rows.length);
      let items = rows.slice(0, PER);
      if (!cat && !q && pg === 1 && items.length && feat) {
        const f = items[0]; items = items.slice(1);
        feat.innerHTML = R.postCards([f]).replace('class="post-card card-fx rv"', 'class="featured card-fx rv"');
        feat.hidden = false;
      } else if (feat) feat.hidden = true;
      list.innerHTML = items.length ? R.postCards(items) : (feat && !feat.hidden ? '' : `<p class="empty">No articles found${q ? ` for “${R.esc(q)}”` : ''}.</p>`);
      const pages = Math.ceil(total / PER);
      pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button class="cat${i + 1 === pg ? ' on' : ''}" data-pg="${i + 1}">${i + 1}</button>`).join('') : '';
      reveal();
    } catch { list.innerHTML = '<p class="empty">Could not load articles. Please refresh.</p>'; }
  }
  const sync = () => { const p = new URLSearchParams(); if (cat) p.set('cat', cat); if (q) p.set('q', q); if (pg > 1) p.set('page', pg); history.replaceState(null, '', '/blog' + (p.toString() ? '?' + p : '')); };
  cats.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; pg = 1; $$('.cat', cats).forEach((x) => x.classList.toggle('on', x === b)); sync(); run(); });
  if (cat) { const head = $('.page-hero h1'); const c = categories.find((x) => x.slug === cat); if (head && c && cat.startsWith('for-')) head.textContent = `Software guides for ${c.name}`; }
  pager.addEventListener('click', (e) => { const b = e.target.closest('[data-pg]'); if (!b) return; pg = +b.dataset.pg; sync(); run(); scrollTo({ top: list.offsetTop - 140 }); });
  let t; inp && inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = inp.value.trim(); pg = 1; sync(); run(); }, 300); });
  run();
}

/* ---------- post ---------- */
async function loadPost() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [p] = await rest(`posts?slug=eq.${encodeURIComponent(slug)}&select=*,categories(name,slug)`);
    if (!p) { notFound(app); return; }
    p.category = p.categories && p.categories.name; p.category_slug = p.categories && p.categories.slug;
    if (app.dataset.updated !== p.updated_at) {
      let related = [];
      try {
        related = (await rest(`posts?select=slug,title,excerpt,cover_url,published_at,read_min,category_id,categories(name,slug)&slug=neq.${encodeURIComponent(slug)}&order=published_at.desc&limit=6`))
          .sort((a, b) => (b.category_id === p.category_id) - (a.category_id === p.category_id)).slice(0, 3)
          .map((x) => ({ ...x, category: x.categories && x.categories.name, category_slug: x.categories && x.categories.slug }));
      } catch {}
      app.innerHTML = R.postBody(p, related);
      app.dataset.updated = p.updated_at;
    }
    d.title = (p.seo_title || p.title) + ' | Softgenie Blog';
    setMeta('description', p.seo_desc || p.excerpt);
    reveal(); readBar();
  } catch { if (!app.innerHTML.trim()) app.innerHTML = '<div class="wrap sec-sm"><p class="empty">Could not load this article. Please refresh.</p></div>'; }
  readBar();
}
function readBar() {
  const bar = $('#readBar'), body = $('#postBody'); if (!bar || !body || readBar.on) return; readBar.on = true;
  const f = () => { const r = body.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight + 200))); bar.style.width = p * 100 + '%'; };
  addEventListener('scroll', f, { passive: true }); f();
}

/* ---------- cms page ---------- */
async function loadPage() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [p] = await rest(`pages?slug=eq.${encodeURIComponent(slug)}&select=*`);
    if (!p) { notFound(app); return; }
    if (app.dataset.updated !== p.updated_at) {
      app.innerHTML = `<section class="page-hero"><div class="wrap narrow"><nav class="crumbs"><a href="/">Home</a><span>/</span><b>${R.esc(p.title)}</b></nav><h1>${R.esc(p.title)}</h1><p class="lead">Last updated ${R.fmtDate(p.updated_at)}</p></div></section><section class="sec-sm" style="padding-top:0"><div class="wrap narrow"><div class="prose">${p.body}</div></div></section>`;
      app.dataset.updated = p.updated_at;
    }
    d.title = p.title + ' | Softgenie';
    setMeta('description', p.seo_desc);
  } catch {}
}

function notFound(app) {
  d.title = 'Page not found | Softgenie';
  app.innerHTML = `<section class="page-hero"><div class="wrap narrow" style="text-align:center"><h1>Page not found</h1><p class="lead" style="margin:0 auto 28px">This page may have moved. Try our services or blog.</p><div class="cta-row" style="justify-content:center"><a class="btn btn-blue" href="/">Go home</a><a class="btn btn-line" href="/blog">Read the blog</a></div></div></section>`;
}
function setMeta(name, v) { if (!v) return; let m = d.querySelector(`meta[name="${name}"]`); if (!m) { m = d.createElement('meta'); m.name = name; d.head.appendChild(m); } m.content = v; }

/* ---------- forms ---------- */
function utm() {
  const qs = new URLSearchParams(location.search), o = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid'].forEach((k) => qs.get(k) && (o[k] = qs.get(k)));
  const saved = store.get('sg_utm'); if (Object.keys(o).length) { store.set('sg_utm', o); return o; } return saved || {};
}
utm();
function bindLead() {
  const f = $('#lead'); if (!f) return;
  const msg = $('#formMsg', f);
  const show = (t, err) => { msg.textContent = t; msg.className = 'form-msg show' + (err ? ' err' : ''); };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    if (!data.name || data.name.trim().length < 2) { show('Please add your name.', true); f.name.focus(); return; }
    if ((data.phone || '').replace(/\D/g, '').length < 8 && !/\S+@\S+\.\S+/.test(data.email || '')) { show('Please add a phone number or email so we can reach you.', true); f.phone.focus(); return; }
    const btn = $('button[type=submit]', f); btn.disabled = true; const old = btn.innerHTML; btn.textContent = 'Sending…';
    try {
      await rpc('submit_lead', { p: { ...data, source_page: location.pathname, utm: store.get('sg_utm') || {} } });
      show(`Thank you, ${data.name.split(' ')[0]}! We received your request and will contact you shortly.`);
      if (window.gtag) gtag('event', 'generate_lead', { service: data.service });
      const wa = B && R.waNumber(B);
      if (wa && f.dataset.wa !== 'off') {
        const t = `Hi Softgenie! I am ${data.name} (${data.phone || data.email}).\nService: ${data.service}${data.message ? '\nProject: ' + data.message : ''}`;
        const link = d.createElement('a'); link.className = 'btn btn-line'; link.style.marginTop = '8px'; link.target = '_blank'; link.rel = 'noopener';
        link.href = `https://wa.me/${wa}?text=${encodeURIComponent(t)}`; link.textContent = 'Also message us on WhatsApp';
        msg.appendChild(d.createElement('br')); msg.appendChild(link);
      }
      f.reset();
    } catch (err) { show(err.message || 'Could not send. Please try again.', true); }
    btn.disabled = false; btn.innerHTML = old;
  });
}
function bindNews() {
  const f = $('#news'); if (!f) return;
  const msg = $('#newsMsg');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await rpc('subscribe', { p_email: f.email.value }); msg.textContent = 'Subscribed! Thank you.'; msg.className = 'form-msg show'; f.reset(); }
    catch (err) { msg.textContent = err.message; msg.className = 'form-msg show err'; }
  });
}

/* ---------- tracking (no cookies; random ids in storage) ---------- */
function track() {
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return;
  if (store.get('sg_admin')) return; // admins' own visits are not counted
  let vid = store.get('sg_vid'); if (!vid) { vid = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('sg_vid', vid); }
  let sid; try { sid = sessionStorage.getItem('sg_sid'); if (!sid) { sid = Math.random().toString(36).slice(2); sessionStorage.setItem('sg_sid', sid); } } catch { sid = ''; }
  let ref = ''; try { const u = new URL(d.referrer); if (u.host !== location.host) ref = u.host.replace(/^www\./, ''); } catch {}
  const u = store.get('sg_utm'); if (!ref && u && u.utm_source) ref = u.utm_source;
  const w = innerWidth, device = w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop';
  rpc('track', { p_path: location.pathname, p_ref: ref, p_device: device, p_vid: vid, p_sid: sid, p_lang: navigator.language || '' }).catch(() => {});
}

/* ---------- boot ---------- */
const bundleP = rpc('site_bundle');
async function boot() {
  reveal();
  if (page === 'home') { heroAnimations(); initSlider(); countUp(); }
  bindLead(); bindNews();
  const cached = store.get('sg_bundle');
  const bakedV = root.dataset.v;
  let shownV = bakedV; // which data version the home page is showing right now
  if (cached) { B = cached; applyChrome(B); if (page === 'home' && String(cached.v) !== bakedV) { renderHome(B); shownV = String(cached.v); } if (page === 'services') renderServices(B); }
  if (page === 'service') loadService();
  if (page === 'blog') loadBlog();
  if (page === 'post') loadPost();
  if (page === 'page') loadPage();
  try {
    const fresh = await bundleP;
    store.set('sg_bundle', fresh);
    const changed = !B || B.v !== fresh.v;
    B = fresh;
    if (changed || !cached) applyChrome(B);
    if (page === 'home' && String(fresh.v) !== shownV) { renderHome(B); shownV = String(fresh.v); }
    if (page === 'services' && changed) renderServices(B);
  } catch {}
  track();
}
boot();
