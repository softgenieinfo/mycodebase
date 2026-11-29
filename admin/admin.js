import { ICON_NAMES, sprite, esc, fmtDate, postBody, THEMES } from '/assets/js/render.js';

const C = window.SG_CONFIG;
const sb = window.supabase.createClient(C.url, C.anon, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
const d = document;
const $ = (s, el = d) => el.querySelector(s);
const $$ = (s, el = d) => [...el.querySelectorAll(s)];
const ic = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const fmtDT = (v) => (v ? new Date(v).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '');
const ago = (v) => { const s = (Date.now() - new Date(v)) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; if (s < 604800) return Math.floor(s / 86400) + ' d ago'; return fmtDate(v); };
const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
const slugify = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 80);
try { localStorage.setItem('sg_admin', 'true'); } catch {}

d.body.insertAdjacentHTML('afterbegin', sprite() + `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></symbol>
<symbol id="i-inbox" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></symbol>
<symbol id="i-pen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></symbol>
<symbol id="i-tag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></symbol>
<symbol id="i-box" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></symbol>
<symbol id="i-quote" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h4v6a4 4 0 0 1-4 4M15 7h4v6a4 4 0 0 1-4 4"/></symbol>
<symbol id="i-help" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/></symbol>
<symbol id="i-steps" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4v-4h4v-4h4V8h4V4"/></symbol>
<symbol id="i-file" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/></symbol>
<symbol id="i-img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></symbol>
<symbol id="i-cog" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></symbol>
<symbol id="i-act" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></symbol>
<symbol id="i-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7M21 3l-9 9M19 14v6H4V5h6"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
<symbol id="i-out" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H4V3h5M16 17l5-5-5-5M21 12H9"/></symbol>
<symbol id="i-list" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></symbol>
<symbol id="i-cols" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="5" height="18" rx="1"/><rect x="10" y="3" width="5" height="12" rx="1"/><rect x="17" y="3" width="4" height="8" rx="1"/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/></symbol>
</svg>`);

/* =================== UI helpers =================== */
const toastBox = d.body.appendChild(Object.assign(d.createElement('div'), { className: 'toasts' }));
function toast(msg, type = '', onclick, action) {
  const t = d.createElement('div'); t.className = 'toast ' + type; t.textContent = msg; t.setAttribute('role', 'status');
  if (onclick) t.addEventListener('click', onclick);
  if (action) { const b = d.createElement('button'); b.type = 'button'; b.className = 'toast-act'; b.textContent = action.label; b.onclick = (e) => { e.stopPropagation(); t.remove(); action.fn(); }; t.appendChild(b); }
  toastBox.appendChild(t); setTimeout(() => t.remove(), action ? 7000 : type === 'lead' ? 8000 : 3200);
}
// save one field of one row, with Undo in the message
async function saveField(table, id, patch, old, label, after) {
  const { error } = await sb.from(table).update(patch).eq('id', id);
  if (error) { toast(errMsg(error), 'err'); return false; }
  toast(`${label} saved`, 'ok', null, { label: 'Undo', fn: async () => { const r = await sb.from(table).update(old).eq('id', id); if (r.error) toast(errMsg(r.error), 'err'); else { toast('Change undone', 'ok'); after && after(old); } } });
  return true;
}
const flash = (el, ok = true) => { el.classList.remove('saved', 'failed'); void el.offsetWidth; el.classList.add(ok ? 'saved' : 'failed'); };
const isVideo = (u) => /\.(mp4|webm)(\?|#|$)/i.test(String(u || ''));
const mediaThumb = (u, cls = 'thumb') => (u ? (isVideo(u) ? `<video class="${cls}" src="${esc(u)}#t=0.5" muted playsinline preload="metadata"></video>` : `<img class="${cls}" src="${esc(u)}" alt="" loading="lazy">`) : `<span class="${cls} empty-thumb"></span>`);
const errMsg = (e) => (e && (e.message || e.error_description)) || 'Something went wrong';
function scrim(onClick) { const s = d.body.appendChild(Object.assign(d.createElement('div'), { className: 'scrim' })); requestAnimationFrame(() => s.classList.add('show')); s.addEventListener('click', onClick); return s; }
function confirmBox(title, text, ok = 'Delete', danger = true) {
  return new Promise((res) => {
    const s = scrim(() => close(false));
    const m = d.body.appendChild(Object.assign(d.createElement('div'), { className: 'modal', role: 'dialog' }));
    m.innerHTML = `<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="acts"><button class="btn" data-x>Cancel</button><button class="btn ${danger ? 'dan' : 'pri'}" data-ok>${esc(ok)}</button></div>`;
    requestAnimationFrame(() => m.classList.add('show'));
    const close = (v) => { m.remove(); s.remove(); res(v); };
    $('[data-x]', m).onclick = () => close(false); $('[data-ok]', m).onclick = () => close(true); $('[data-ok]', m).focus();
  });
}
let drawerEl = null, drawerScrim = null, drawerDirty = false;
function openDrawer(title, body, foot = '', wide = false) {
  closeDrawer(true);
  drawerScrim = scrim(() => closeDrawer());
  drawerEl = d.body.appendChild(Object.assign(d.createElement('aside'), { className: 'drawer' + (wide ? ' wide' : '') }));
  drawerEl.innerHTML = `<div class="dh"><h2>${esc(title)}</h2><button class="btn ic ghost" data-close aria-label="Close">${ic('close')}</button></div><div class="db">${body}</div>${foot ? `<div class="df">${foot}</div>` : ''}`;
  requestAnimationFrame(() => drawerEl.classList.add('show'));
  $('[data-close]', drawerEl).onclick = () => closeDrawer();
  drawerDirty = false; drawerEl.addEventListener('input', () => (drawerDirty = true));
  return drawerEl;
}
async function closeDrawer(force) {
  if (!drawerEl) return;
  if (!force && drawerDirty && !(await confirmBox('Discard changes?', 'You have unsaved changes in this form.', 'Discard'))) return;
  const el = drawerEl, s = drawerScrim; drawerEl = drawerScrim = null;
  el.classList.remove('show'); s && s.classList.remove('show'); setTimeout(() => { el.remove(); s && s.remove(); }, 250);
}
d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawerEl && !$('.modal')) closeDrawer(); });
function csv(rows, cols, name) {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const txt = [cols.map((c) => q(c[1])).join(','), ...rows.map((r) => cols.map((c) => q(typeof c[0] === 'function' ? c[0](r) : r[c[0]])).join(','))].join('\r\n');
  const a = d.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const loading = () => '<div class="load"><div class="spin"></div></div>';

/* =================== images =================== */
async function uploadImage(file, maxW = 1600) {
  if (!file) return null;
  if (/^video\//.test(file.type)) {
    if (!/^video\/(mp4|webm)$/.test(file.type)) throw new Error('Please use an MP4 or WebM video');
    if (file.size > 50 * 1024 * 1024) throw new Error('Video is larger than 50 MB. Shorter or compressed clips load faster.');
  } else if (file.size > 15 * 1024 * 1024) throw new Error('Image is larger than 15 MB');
  let blob = file, ext = (file.name.split('.').pop() || 'jpg').toLowerCase(), type = file.type;
  if (/^image\/(jpeg|png|webp)$/.test(file.type)) {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxW / bmp.width);
    const cv = Object.assign(d.createElement('canvas'), { width: Math.round(bmp.width * scale), height: Math.round(bmp.height * scale) });
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.84)); ext = 'webp'; type = 'image/webp';
  }
  const name = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 40) || 'image';
  const path = `uploads/${Date.now().toString(36)}-${name}.${ext}`;
  const { error } = await sb.storage.from('media').upload(path, blob, { contentType: type, cacheControl: '31536000', upsert: false });
  if (error) throw error;
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}
function pickFile(accept = 'image/*', multiple = false) {
  return new Promise((res) => { const i = Object.assign(d.createElement('input'), { type: 'file', accept, multiple }); i.onchange = () => res([...i.files]); i.click(); });
}

/* =================== HTML sanitizer for rich text =================== */
const ALLOW = { P: [], H2: [], H3: [], H4: [], STRONG: [], EM: [], U: [], S: [], A: ['href', 'target', 'rel'], UL: [], OL: [], LI: [], BLOCKQUOTE: [], CODE: [], PRE: [], IMG: ['src', 'alt', 'width', 'height', 'loading'], FIGURE: [], FIGCAPTION: [], HR: [], BR: [], TABLE: [], THEAD: [], TBODY: [], TR: [], TH: [], TD: [] };
const RENAME = { B: 'STRONG', I: 'EM', DIV: 'P', H1: 'H2', H5: 'H4', H6: 'H4' };
function sanitize(html) {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) return;
      if (n.nodeType !== 1) { n.remove(); return; }
      let tag = RENAME[n.tagName] || n.tagName;
      if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'BUTTON', 'META', 'LINK'].includes(tag)) { n.remove(); return; }
      if (!ALLOW[tag]) { walk(n); n.replaceWith(...n.childNodes); return; }
      if (tag !== n.tagName) { const r = doc.createElement(tag); r.append(...n.childNodes); n.replaceWith(r); n = r; }
      [...n.attributes].forEach((a) => { if (!ALLOW[tag].includes(a.name)) n.removeAttribute(a.name); });
      if (tag === 'A') { const h = n.getAttribute('href') || ''; if (!/^(https?:|mailto:|tel:|\/|#)/i.test(h)) n.removeAttribute('href'); if (/^https?:/i.test(h) && !h.includes(new URL(C.site || location.origin).host)) { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener'); } }
      if (tag === 'IMG') { const s = n.getAttribute('src') || ''; if (!/^https:\/\//i.test(s)) { n.remove(); return; } n.setAttribute('loading', 'lazy'); }
      walk(n);
    });
  };
  walk(doc.body);
  return doc.body.innerHTML.replace(/<p>(\s|&nbsp;|<br>)*<\/p>/g, '').trim();
}

/* =================== form fields =================== */
function fieldHtml(f, v) {
  const id = 'f_' + f.k, req = f.req ? ' required' : '', full = f.full ? ' style="grid-column:1/-1"' : '';
  const help = f.help ? `<small>${esc(f.help)}</small>` : '';
  const cnt = f.max ? `<span class="cnt" data-cnt="${f.k}" data-max="${f.max}"></span>` : '';
  switch (f.type) {
    case 'bool': return `<label class="sw"${full}><input type="checkbox" name="${f.k}"${v ? ' checked' : ''}><i></i>${esc(f.label)}</label>`;
    case 'textarea': return `<label class="fld"${full}><span>${esc(f.label)}${cnt}</span><textarea class="in" name="${f.k}" id="${id}" rows="${f.rows || 4}"${req}${f.max ? ` maxlength="${f.max * 2}"` : ''}>${esc(v ?? '')}</textarea>${help}</label>`;
    case 'select': return `<label class="fld"${full}><span>${esc(f.label)}</span><select class="sel" name="${f.k}">${f.opts.map((o) => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}"${String(v) === String(val) ? ' selected' : ''}>${esc(lab)}</option>`; }).join('')}</select>${help}</label>`;
    case 'number': return `<label class="fld"${full}><span>${esc(f.label)}</span><input class="in" type="number" name="${f.k}" value="${esc(v ?? 0)}"${f.min != null ? ` min="${f.min}"` : ''}${f.maxv != null ? ` max="${f.maxv}"` : ''}>${help}</label>`;
    case 'lines': return `<div class="fld"${full}><span>${esc(f.label)}</span><div class="lines" data-lines="${f.k}">${(v || []).map((x) => lineRow(x)).join('')}</div><button type="button" class="btn sm" data-addline="${f.k}">${ic('plus')} Add line</button>${help}</div>`;
    case 'image': case 'media': {
      const vid = f.type === 'media';
      return `<div class="fld img-pick"${full}><span>${esc(f.label)}</span><div class="pv${v ? ' has' : ''}" data-img="${f.k}" data-accept="${vid ? 'image/*,video/mp4,video/webm' : 'image/*'}" tabindex="0" role="button" aria-label="Upload ${esc(f.label)}">${pvInner(v, vid)}</div><input type="hidden" name="${f.k}" value="${esc(v || '')}"><div class="r"><button type="button" class="btn sm" data-imgup="${f.k}">${ic('img')} ${vid ? 'Upload picture or video' : 'Upload picture'}</button><button type="button" class="btn sm" data-imgurl="${f.k}">Paste link</button><button type="button" class="btn sm dan" data-imgclr="${f.k}"${v ? '' : ' hidden'}>Remove</button></div><div class="up-bar" hidden><i></i></div>${help || `<small>${vid ? 'Pictures are resized to fast WebP. Videos: MP4 or WebM, up to 50 MB — they play muted, looping and only while on screen.' : 'Pictures are resized and converted to fast WebP automatically.'} You can also drop a file here.</small>`}</div>`;
    }
    case 'icon': return `<div class="fld"${full}><span>${esc(f.label)}</span><input type="hidden" name="${f.k}" value="${esc(v || '')}"><div class="icons" data-icons="${f.k}">${ICON_NAMES.map((n) => `<button type="button" data-ic="${n}" class="${n === v ? 'on' : ''}" title="${n}" aria-label="${n}">${ic(n)}</button>`).join('')}<button type="button" class="ic-up${/^(https?:|\/)/.test(v || '') ? ' on' : ''}" data-icup="${f.k}" title="Upload your own picture" aria-label="Upload your own icon picture">${/^(https?:|\/)/.test(v || '') ? `<img src="${esc(v)}" alt="">` : ic('img')}</button></div><small>Pick an icon, or upload your own small picture (square works best).</small></div>`;
    case 'rich': return `<div class="fld"${full}><span>${esc(f.label)}</span><div data-rte="${f.k}"></div>${help}</div>`;
    case 'theme': return `<div class="fld"${full}><span>${esc(f.label)}</span><div class="themes" role="radiogroup" aria-label="Website theme">${Object.entries(THEMES).map(([k, t]) => `<label class="theme-opt"><input type="radio" name="${f.k}" value="${k}"${(v || 'genie') === k ? ' checked' : ''}><span class="tw" style="--a:${t.brand};--b:${t.accent};--c:${t.canvas}"><i></i><b>${esc(t.name)}</b><small>${esc(t.note)}</small></span></label>`).join('')}</div><small>One brand colour plus one accent across the whole website. Pages are never plain white.</small></div>`;
    case 'datetime': return `<label class="fld"${full}><span>${esc(f.label)}</span><input class="in" type="datetime-local" name="${f.k}" value="${v ? toLocalDT(v) : ''}">${help}</label>`;
    case 'date': return `<label class="fld"${full}><span>${esc(f.label)}</span><input class="in" type="date" name="${f.k}" value="${esc(v || '')}">${help}</label>`;
    default: return `<label class="fld"${full}><span>${esc(f.label)}${cnt}</span><input class="in" type="${f.type === 'url' ? 'url' : f.type === 'email' ? 'email' : 'text'}" name="${f.k}" id="${id}" value="${esc(v ?? '')}"${req}${f.ph ? ` placeholder="${esc(f.ph)}"` : ''}>${help}</label>`;
  }
}
const lineRow = (x = '') => `<div class="ln"><input class="in" value="${esc(x)}"><button type="button" class="btn ic ghost" data-delline aria-label="Remove">${ic('close')}</button></div>`;
const toLocalDT = (v) => { const t = new Date(v); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); return t.toISOString().slice(0, 16); };
const rtes = new Map();
function bindFields(root) {
  root.addEventListener('click', async (e) => {
    const t = e.target.closest('button,[data-img]'); if (!t) return;
    if (t.dataset.addline) { $(`[data-lines="${t.dataset.addline}"]`, root).insertAdjacentHTML('beforeend', lineRow()); $(`[data-lines="${t.dataset.addline}"] .ln:last-child input`, root).focus(); drawerDirty = true; }
    if (t.hasAttribute('data-delline')) { t.closest('.ln').remove(); drawerDirty = true; }
    if (t.dataset.ic) { const box = t.closest('[data-icons]'); $$('button', box).forEach((b) => b.classList.toggle('on', b === t)); $(`[name="${box.dataset.icons}"]`, root).value = t.dataset.ic; drawerDirty = true; }
    if (t.dataset.icup) {
      const [file] = await pickFile('image/*'); if (!file) return; const box = t.closest('[data-icons]');
      try { toast('Uploading…'); const url = await uploadImage(file, 256); $(`[name="${t.dataset.icup}"]`, root).value = url; $$('button', box).forEach((b) => b.classList.toggle('on', b === t)); t.innerHTML = `<img src="${esc(url)}" alt="">`; drawerDirty = true; toast('Icon picture uploaded', 'ok'); } catch (err) { toast(errMsg(err), 'err'); }
    }
    const key = t.dataset.imgup || t.dataset.img;
    if (key) { const pv = $(`[data-img="${key}"]`, root); const [file] = await pickFile(pv.dataset.accept); if (file) await doUpload(root, key, file); }
    if (t.dataset.imgurl) { const u = prompt('Paste the picture or video link (https://…)'); if (u && /^https:\/\//.test(u.trim())) setImg(root, t.dataset.imgurl, u.trim()); else if (u) toast('The link must start with https://', 'err'); }
    if (t.dataset.imgclr) setImg(root, t.dataset.imgclr, '');
  });
  root.addEventListener('keydown', (e) => { const pv = e.target.closest && e.target.closest('[data-img]'); if (pv && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pv.click(); } });
  root.addEventListener('dragover', (e) => { const pv = e.target.closest('[data-img]'); if (pv) { e.preventDefault(); pv.classList.add('drop'); } });
  root.addEventListener('dragleave', (e) => { const pv = e.target.closest('[data-img]'); if (pv) pv.classList.remove('drop'); });
  root.addEventListener('drop', async (e) => { const pv = e.target.closest('[data-img]'); if (!pv) return; e.preventDefault(); pv.classList.remove('drop'); const file = e.dataTransfer.files[0]; if (!file) return; if (/^video/.test(file.type) && !pv.dataset.accept.includes('video')) return toast('This place takes pictures only', 'err'); await doUpload(root, pv.dataset.img, file); });
  root.addEventListener('input', (e) => { const n = e.target.name; const c = n && $(`[data-cnt="${n}"]`, root); if (c) updCnt(c, e.target.value); });
  $$('[data-cnt]', root).forEach((c) => { const i = $(`[name="${c.dataset.cnt}"]`, root); if (i) updCnt(c, i.value); });
}
function updCnt(c, v) { const m = +c.dataset.max; c.textContent = `${v.length}/${m}`; c.classList.toggle('over', v.length > m); }
function pvInner(u, vid) {
  if (!u) return `<span class="pv-empty">${ic('img')}<b>${vid ? 'Click or drop a picture or video' : 'Click or drop a picture'}</b></span>`;
  return isVideo(u) ? `<video src="${esc(u)}" muted loop autoplay playsinline preload="metadata"></video><span class="pv-tag">Video</span>` : `<img src="${esc(u)}" alt="">`;
}
async function doUpload(root, key, file) {
  const pv = $(`[data-img="${key}"]`, root), bar = pv.parentElement.querySelector('.up-bar');
  pv.classList.add('busy'); if (bar) { bar.hidden = false; bar.firstElementChild.style.width = '15%'; }
  let p = 15; const tick = setInterval(() => { p = Math.min(90, p + (/^video/.test(file.type) ? 3 : 12)); if (bar) bar.firstElementChild.style.width = p + '%'; }, 300);
  try { const url = await uploadImage(file); setImg(root, key, url); toast(/^video/.test(file.type) ? 'Video uploaded' : 'Picture uploaded', 'ok'); }
  catch (err) { toast(errMsg(err), 'err'); }
  clearInterval(tick); pv.classList.remove('busy'); if (bar) { bar.firstElementChild.style.width = '100%'; setTimeout(() => (bar.hidden = true), 400); }
}
function setImg(root, key, url) {
  $(`[name="${key}"]`, root).value = url; drawerDirty = true;
  const pv = $(`[data-img="${key}"]`, root); pv.innerHTML = pvInner(url, (pv.dataset.accept || '').includes('video')); pv.classList.toggle('has', !!url);
  const clr = pv.parentElement.querySelector('[data-imgclr]'); if (clr) clr.hidden = !url;
}
function readFields(root, fields) {
  const o = {};
  for (const f of fields) {
    if (f.type === 'bool') o[f.k] = $(`[name="${f.k}"]`, root).checked;
    else if (f.type === 'theme') o[f.k] = ($(`[name="${f.k}"]:checked`, root) || {}).value || 'genie';
    else if (f.type === 'lines') o[f.k] = $$(`[data-lines="${f.k}"] input`, root).map((i) => i.value.trim()).filter(Boolean);
    else if (f.type === 'number') o[f.k] = Number($(`[name="${f.k}"]`, root).value || 0);
    else if (f.type === 'rich') o[f.k] = sanitize(rtes.get(f.k).get());
    else if (f.type === 'datetime') { const v = $(`[name="${f.k}"]`, root).value; o[f.k] = v ? new Date(v).toISOString() : null; }
    else if (f.type === 'date') o[f.k] = $(`[name="${f.k}"]`, root).value || null;
    else o[f.k] = ($(`[name="${f.k}"]`, root).value || '').trim();
  }
  return o;
}

/* =================== rich text editor =================== */
function mountRTE(host, html, key) {
  host.innerHTML = `<div class="rte"><div class="rte-tb">
    <button type="button" data-c="formatBlock" data-v="P" title="Paragraph">¶</button><button type="button" data-c="formatBlock" data-v="H2" title="Heading">H2</button><button type="button" data-c="formatBlock" data-v="H3" title="Sub-heading">H3</button><span class="sep"></span>
    <button type="button" data-c="bold" title="Bold (Ctrl+B)"><b>B</b></button><button type="button" data-c="italic" title="Italic (Ctrl+I)"><i>I</i></button><button type="button" data-c="underline" title="Underline"><u>U</u></button><span class="sep"></span>
    <button type="button" data-c="insertUnorderedList" title="Bullet list">• List</button><button type="button" data-c="insertOrderedList" title="Numbered list">1. List</button><button type="button" data-c="formatBlock" data-v="BLOCKQUOTE" title="Quote">❝</button><button type="button" data-c="formatBlock" data-v="PRE" title="Code block">&lt;/&gt;</button><span class="sep"></span>
    <button type="button" data-c="link" title="Link">${ic('link')}</button><button type="button" data-c="unlink" title="Remove link">⛓̸</button><button type="button" data-c="image" title="Insert image">${ic('img')}</button><button type="button" data-c="insertHorizontalRule" title="Divider">—</button><span class="sep"></span>
    <button type="button" data-c="undo" title="Undo">↶</button><button type="button" data-c="redo" title="Redo">↷</button><button type="button" data-c="removeFormat" title="Clear formatting">T̸</button><button type="button" data-c="src" title="Edit HTML">HTML</button>
  </div><div class="rte-area" contenteditable="true" spellcheck="true"></div><textarea class="rte-src" hidden></textarea></div>`;
  const area = $('.rte-area', host), src = $('.rte-src', host);
  area.innerHTML = html || '<p></p>';
  let srcMode = false;
  $('.rte-tb', host).addEventListener('mousedown', (e) => e.preventDefault());
  $('.rte-tb', host).addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c; drawerDirty = true;
    if (c === 'src') { srcMode = !srcMode; if (srcMode) { src.value = sanitize(area.innerHTML).replace(/></g, '>\n<'); } else { area.innerHTML = sanitize(src.value); } src.hidden = !srcMode; area.hidden = srcMode; b.classList.toggle('on', srcMode); return; }
    area.focus();
    if (c === 'link') { const u = prompt('Link address (https://… or /page)'); if (u) d.execCommand('createLink', false, u); return; }
    if (c === 'image') {
      const sel = saveSel(); const [file] = await pickFile(); if (!file) return; toast('Uploading image…');
      try { const url = await uploadImage(file); restoreSel(sel); d.execCommand('insertHTML', false, `<img src="${url}" alt="">`); toast('Image added', 'ok'); } catch (err) { toast(errMsg(err), 'err'); } return;
    }
    if (c === 'formatBlock') { d.execCommand('formatBlock', false, b.dataset.v); return; }
    d.execCommand(c, false, null);
  });
  area.addEventListener('paste', (e) => {
    const html = e.clipboardData.getData('text/html');
    if (html) { e.preventDefault(); d.execCommand('insertHTML', false, sanitize(html)); }
  });
  const api = { get: () => (srcMode ? src.value : area.innerHTML) };
  rtes.set(key, api);
  return api;
}
const saveSel = () => { const s = getSelection(); return s.rangeCount ? s.getRangeAt(0).cloneRange() : null; };
const restoreSel = (r) => { if (!r) return; const s = getSelection(); s.removeAllRanges(); s.addRange(r); };

/* =================== collections (generic CRUD) =================== */
const vis = { k: 'visible', label: 'Show on website', type: 'bool' };
const COL = {
  services: { title: 'Services', one: 'service', icon: 'web', label: 'title', desc: 'Each service gets its own clickable page at /services/<slug>.',
    fields: [{ k: 'title', label: 'Title', req: 1 }, { k: 'slug', label: 'Page address (slug)', help: 'softgenie.in/services/this-text', slugFrom: 'title' }, { k: 'icon', label: 'Icon', type: 'icon', full: 1 }, { k: 'summary', label: 'Short summary (card text)', type: 'textarea', rows: 3, full: 1, max: 220 }, { k: 'features', label: 'Key points (card bullets)', type: 'lines', full: 1 }, { k: 'price_from', label: 'Starting price', ph: '₹18,000' }, { k: 'timeline', label: 'Timeline', ph: '7–14 days' }, { k: 'cover_url', label: 'Banner on the service page (picture or video)', type: 'media', full: 1 }, { k: 'body', label: 'Full page content', type: 'rich', full: 1 }, { k: 'seo_title', label: 'Google title', max: 60 }, { k: 'seo_desc', label: 'Google description', type: 'textarea', rows: 2, max: 160 }, { k: 'featured', label: 'Featured', type: 'bool' }, vis],
    cols: [['title', 'Service'], ['price_from', 'From'], ['timeline', 'Timeline', 'hm']], view: (r) => `/services/${r.slug}` },
  packages: { title: 'Packages & pricing', one: 'package', icon: 'tag', label: 'name',
    fields: [{ k: 'name', label: 'Package name', req: 1 }, { k: 'grp', label: 'Group', type: 'select', opts: [['project', 'Project package'], ['retainer', 'Retainer / add-on'], ['terms', 'Payment terms']] }, { k: 'audience', label: 'Ideal for' }, { k: 'price', label: 'Price', ph: '₹18,000 – ₹35,000' }, { k: 'timeline', label: 'Timeline / period' }, { k: 'tagline', label: 'Bottom label', ph: 'Best for growth' }, { k: 'features', label: 'What is included', type: 'lines', full: 1 }, { k: 'service_slug', label: 'Show on service page', type: 'select', optsFrom: 'services' }, { k: 'highlight', label: 'Highlight as “Most asked”', type: 'bool' }, vis],
    cols: [['name', 'Package'], ['price', 'Price'], ['grp', 'Group', 'hm']] },
  projects: { title: 'Live demos / portfolio', one: 'project', icon: 'box', label: 'title',
    fields: [{ k: 'title', label: 'Project name', req: 1 }, { k: 'category', label: 'Category', ph: 'E-commerce · ERP' }, { k: 'url', label: 'Live link', type: 'url', ph: 'https://' }, { k: 'theme', label: 'Card colour (when no picture)', type: 'select', opts: [['s1', 'Blue'], ['s2', 'Amber'], ['s3', 'Blue → amber'], ['s4', 'Slate']] }, { k: 'summary', label: 'Short description', type: 'textarea', rows: 3, full: 1, max: 140 }, { k: 'cover_url', label: 'Screenshot, picture or short video', type: 'media', full: 1 }, vis],
    cols: [['title', 'Project'], ['category', 'Category', 'hm'], ['url', 'Link', 'hm']] },
  testimonials: { title: 'Testimonials', one: 'testimonial', icon: 'quote', label: 'name', desc: 'Only add real client words. The section hides itself when empty.',
    fields: [{ k: 'name', label: 'Client name', req: 1 }, { k: 'role', label: 'Role / company' }, { k: 'quote', label: 'What they said', type: 'textarea', full: 1, req: 1 }, { k: 'rating', label: 'Stars (1–5)', type: 'number', min: 1, maxv: 5 }, { k: 'photo_url', label: 'Photo', type: 'image', full: 1 }, vis],
    cols: [['name', 'Client'], ['role', 'Role', 'hm'], ['rating', 'Stars']], defaults: { rating: 5 } },
  slides: { title: 'Hero slider', one: 'slide', icon: 'web', label: 'title', desc: 'The big scrolling banner at the top of the home page. Slides move on their own; visitors can swipe, drag or use arrows.',
    fields: [{ k: 'eyebrow', label: 'Small line above the heading', ph: 'Websites · Apps · AI', full: 1 }, { k: 'title', label: 'Heading', req: 1, max: 40 }, { k: 'highlight', label: 'Heading — highlighted part', max: 40 }, { k: 'body', label: 'Text', type: 'textarea', rows: 3, full: 1, max: 200 },
      { k: 'cta1_label', label: 'Main button', ph: 'Start your project' }, { k: 'cta1_url', label: 'Main button link', ph: '#contact' }, { k: 'cta2_label', label: 'Second button (optional)' }, { k: 'cta2_url', label: 'Second button link' },
      { k: 'visual', label: 'Right-side visual', type: 'select', opts: [['console', 'Animated build panel'], ['chat', 'Animated AI chat'], ['speed', 'Speed & growth gauge'], ['orbit', 'Orbiting services'], ['media', 'My picture or video (below)']] },
      { k: 'media_url', label: 'Picture or video (fills the background when “My picture or video” is chosen)', type: 'media', full: 1, help: 'Wide 1920×1080 works best. Videos play muted and looping; keep them short (under 10 MB) for fast loading.' }, vis],
    cols: [['title', 'Heading'], ['highlight', 'Highlight', 'hm'], ['visual', 'Visual']], defaults: { visual: 'console', cta1_label: 'Start your project', cta1_url: '#contact' }, view: () => '/' },
  stats: { title: 'Live numbers', one: 'number card', icon: 'chart', label: 'label', desc: 'Number cards under the slider. “Automatic” cards count from your real data and update by themselves.',
    fields: [{ k: 'label', label: 'Label', req: 1 }, { k: 'sub', label: 'Small text' }, { k: 'source', label: 'Where the number comes from', type: 'select', full: 1, opts: [['won_projects', 'Automatic — leads marked “won”'], ['clients', 'Automatic — different clients won'], ['enquiries', 'Automatic — enquiries received'], ['articles', 'Automatic — blog articles published'], ['live_demos', 'Automatic — live demos shown'], ['services', 'Automatic — services offered'], ['manual', 'I type the number']] },
      { k: 'value', label: 'Number (only for “I type the number”)', type: 'number', min: 0 }, { k: 'suffix', label: 'After the number', ph: '+ or %' }, { k: 'icon', label: 'Icon', type: 'icon', full: 1 }, vis],
    cols: [['label', 'Card'], ['source', 'Source'], ['value', 'Typed number', 'hm']], defaults: { source: 'manual', value: 0, icon: 'chart' }, view: () => '/' },
  offers: { title: 'Offers & ads', one: 'offer', icon: 'megaphone', label: 'title', desc: 'Picture, video or banner ads. Each shows only while switched on and inside its dates. The whole ad is clickable; clicks are counted.',
    fields: [{ k: 'title', label: 'Headline', req: 1, full: 1, max: 70 }, { k: 'badge', label: 'Badge', ph: '20% OFF' }, { k: 'code', label: 'Coupon code (optional)', ph: 'DIWALI20' }, { k: 'body', label: 'Short text', type: 'textarea', rows: 3, full: 1, max: 180 },
      { k: 'placement', label: 'Where it shows', type: 'select', opts: [['home', 'Home page — offer cards'], ['banner', 'Home page — wide banner'], ['popup', 'Pop-up ad (once per visit)'], ['strip', 'Thin strip on every page']] },
      { k: 'theme', label: 'Colour', type: 'select', opts: [['magenta', 'Magenta'], ['amber', 'Amber'], ['coral', 'Coral'], ['violet', 'Violet'], ['teal', 'Teal'], ['blue', 'Blue'], ['emerald', 'Emerald'], ['indigo', 'Indigo']] },
      { k: 'media_url', label: 'Picture, banner or video', type: 'media', full: 1, help: 'Banner: wide 1600×600 works best. Video: MP4/WebM, short (5–15 s) and under 10 MB loads fastest; it plays muted and looping.' },
      { k: 'cta_label', label: 'Button text', ph: 'Claim offer' }, { k: 'cta_url', label: 'Button link', ph: '#contact or /services/ai-solutions or https://…' },
      { k: 'starts_at', label: 'Starts (optional)', type: 'datetime' }, { k: 'ends_at', label: 'Ends (optional — shows a countdown)', type: 'datetime' }, vis],
    cols: [['title', 'Offer'], ['placement', 'Where'], ['badge', 'Badge', 'hm'], ['ends_at', 'Ends'], ['clicks', 'Clicks', '', 'ro']], defaults: { placement: 'home', theme: 'magenta', cta_label: 'Claim offer', cta_url: '#contact' }, view: () => '/' },
  faqs: { title: 'FAQs', one: 'question', icon: 'help', label: 'question',
    fields: [{ k: 'question', label: 'Question', req: 1, full: 1 }, { k: 'answer', label: 'Answer', type: 'textarea', rows: 5, full: 1, req: 1 }, vis], cols: [['question', 'Question']] },
  steps: { title: 'Process steps', one: 'step', icon: 'steps', label: 'title',
    fields: [{ k: 'label', label: 'Small label', ph: 'Discover' }, { k: 'title', label: 'Title', req: 1 }, { k: 'body', label: 'Text', type: 'textarea', full: 1 }, { k: 'badge', label: 'Badge', ph: 'Week 1' }, vis], cols: [['title', 'Step'], ['badge', 'Badge']] },
  reasons: { title: 'Why Softgenie', one: 'reason', icon: 'target', label: 'title',
    fields: [{ k: 'title', label: 'Title', req: 1 }, { k: 'icon', label: 'Icon', type: 'icon', full: 1 }, { k: 'body', label: 'Text', type: 'textarea', full: 1 }, vis], cols: [['title', 'Reason']] },
  industries: { title: 'Built-for strip', one: 'industry', icon: 'briefcase', label: 'name', desc: 'The moving “Built for growing businesses” chips under the top section. Change the heading, speed or hide the strip in Settings → Built-for strip.', settingsLink: 1,
    fields: [{ k: 'name', label: 'Name', req: 1 }, { k: 'link', label: 'Opens when clicked', ph: '/blog?cat=for-clinics-doctors', help: 'Usually the blog category for this industry (Blog → Categories shows the slug). Can also be a service page or any https:// link.' }, { k: 'icon', label: 'Icon', type: 'icon', full: 1 }, vis], cols: [['name', 'Industry'], ['link', 'Opens', 'hm']] },
  contacts: { title: 'Contacts & social', one: 'contact', icon: 'phone', label: 'value', desc: 'Phones, WhatsApp, emails, address and social links. Choose where each one shows.',
    fields: [{ k: 'kind', label: 'Type', type: 'select', opts: [['phone', 'Phone'], ['whatsapp', 'WhatsApp'], ['email', 'Email'], ['address', 'Address'], ['map', 'Google Maps link'], ['hours', 'Working hours'], ['social', 'Social link']] }, { k: 'label', label: 'Label', ph: 'Sales, Support, Instagram…' }, { k: 'value', label: 'Value', req: 1, full: 1, help: 'Phone/WhatsApp with country code (+91…). Social: full https:// link.' }, { k: 'is_primary', label: 'Main number (used by WhatsApp buttons)', type: 'bool', full: 1 }, { k: 'show_header', label: 'Show in top bar', type: 'bool' }, { k: 'show_footer', label: 'Show in footer', type: 'bool' }, { k: 'show_contact', label: 'Show in contact section', type: 'bool' }, vis],
    cols: [['kind', 'Type'], ['label', 'Label', 'hm'], ['value', 'Value']], defaults: { kind: 'phone', show_footer: true, show_contact: true } },
  pages: { title: 'Pages', one: 'page', icon: 'file', label: 'title', desc: 'Privacy policy, terms and any other simple page at /page/<slug>.',
    fields: [{ k: 'title', label: 'Title', req: 1 }, { k: 'slug', label: 'Address (slug)', slugFrom: 'title' }, { k: 'body', label: 'Content', type: 'rich', full: 1 }, { k: 'seo_desc', label: 'Google description', type: 'textarea', rows: 2, max: 160, full: 1 }, { k: 'in_footer', label: 'Link in footer', type: 'bool' }, vis],
    cols: [['title', 'Page'], ['slug', 'Address', 'hm']], view: (r) => `/page/${r.slug}`, defaults: { in_footer: true } },
  categories: { title: 'Blog categories', one: 'category', icon: 'tag', label: 'name', noVis: 1,
    fields: [{ k: 'name', label: 'Name', req: 1 }, { k: 'slug', label: 'Slug', slugFrom: 'name' }, { k: 'description', label: 'Description', type: 'textarea', rows: 2, full: 1 }], cols: [['name', 'Category'], ['slug', 'Slug', 'hm']] },
};

async function pageCollection(key) {
  const cfg = COL[key];
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>${esc(cfg.title)}</h1>${cfg.desc ? `<p>${esc(cfg.desc)}</p>` : ''}</div><div class="acts">${cfg.settingsLink && isManager() ? `<a class="btn" href="#/settings">${ic('cog')} Heading, speed &amp; show/hide</a>` : ''}<a class="btn" href="/${key === 'categories' ? 'blog' : ''}" target="_blank">${ic('ext')} View site</a><button class="btn pri" id="addBtn">${ic('plus')} Add ${esc(cfg.one)}</button></div></div>
  <div class="bar"><div class="seg" id="mode" role="tablist" aria-label="View"><button data-m="0">${ic('list')} List</button><button data-m="1">${ic('pen')} Quick edit</button></div><label class="search">${ic('search')}<input id="q" placeholder="Search ${esc(cfg.title.toLowerCase())}" aria-label="Search"></label><span class="sp"></span><span class="muted sm" id="cnt"></span></div>
  <p class="muted sm" id="qhint" hidden>Quick edit: change any cell and it saves on its own when you leave the box (Enter jumps to the next row). Every save shows an Undo.</p>
  <div class="tbl-wrap" id="list">${loading()}</div>`;
  let rows = [], quick = localStorage.getItem('sg_quick_' + key) === '1';
  const fieldOf = (k) => cfg.fields.find((f) => f.k === k) || { k, type: 'text' };
  const imgField = cfg.fields.find((f) => f.type === 'image' || f.type === 'media');
  const load = async () => { const { data, error } = await sb.from(key).select('*').order('sort').order(cfg.label); if (error) { toast(errMsg(error), 'err'); return; } rows = data; draw(); };
  const cellEditor = (r, c) => {
    const f = fieldOf(c[0]), v = r[c[0]];
    if (c[3] === 'ro') return `<span class="ro">${esc(v ?? 0)}</span>`;
    if (f.type === 'datetime') return `<input class="cell" type="datetime-local" data-k="${f.k}" value="${v ? toLocalDT(v) : ''}" aria-label="${esc(c[1])}">`;
    if (f.type === 'select' && f.opts) return `<select class="cell" data-k="${f.k}" aria-label="${esc(c[1])}">${f.opts.map((o) => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}"${String(v) === String(val) ? ' selected' : ''}>${esc(lab)}</option>`; }).join('')}</select>`;
    if (f.type === 'number') return `<input class="cell" type="number" data-k="${f.k}" value="${esc(v ?? 0)}" aria-label="${esc(c[1])}">`;
    if (f.type === 'lines') return `<input class="cell" data-k="${f.k}" data-lines="1" value="${esc((v || []).join(', '))}" aria-label="${esc(c[1])} (comma separated)">`;
    return `<input class="cell" data-k="${f.k}" value="${esc(v ?? '')}" aria-label="${esc(c[1])}">`;
  };
  const draw = () => {
    $$('#mode button').forEach((b) => b.classList.toggle('on', (b.dataset.m === '1') === quick));
    $('#qhint').hidden = !quick;
    const q = $('#q').value.trim().toLowerCase();
    const list = q ? rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q)) : rows;
    $('#cnt').textContent = `${list.length} item${list.length === 1 ? '' : 's'}`;
    if (!list.length) { $('#list').innerHTML = `<div class="empty">Nothing here yet. <a href="#" data-add style="font-weight:600">Add the first ${esc(cfg.one)}</a>.</div>`; return; }
    $('#list').innerHTML = `<table class="tbl${quick ? ' quick' : ''}"><thead><tr><th style="width:44px">Order</th>${imgField ? '<th class="hm" style="width:64px">Media</th>' : ''}${cfg.cols.map((c) => `<th class="${quick ? '' : c[2] || ''}">${esc(c[1])}</th>`).join('')}${cfg.noVis ? '' : '<th>Visible</th>'}<th></th></tr></thead><tbody>${list.map((r) => `<tr data-id="${r.id}">
      <td data-label="Order"><span class="sort-btns"><button data-mv="-1" aria-label="Move up">▲</button><button data-mv="1" aria-label="Move down">▼</button></span></td>
      ${imgField ? `<td class="${quick ? '' : 'hm'}${r[imgField.k] ? ' has-media' : ''}" data-label="Media"><button class="thumb-btn" data-thumb="${imgField.k}" title="${quick ? 'Upload a new picture' + (imgField.type === 'media' ? ' or video' : '') : 'Open'}" aria-label="Change ${esc(imgField.label)}">${mediaThumb(r[imgField.k])}</button></td>` : ''}
      ${cfg.cols.map((c, i) => quick ? `<td data-label="${esc(c[1])}">${cellEditor(r, c)}</td>` : `<td class="${i === 0 ? 't clip' : 'clip'} ${c[2] || ''}" data-label="${esc(c[1])}">${c[0] === 'kind' || c[0] === 'placement' ? `<span class="badge">${esc(r[c[0]])}</span>` : /_at$/.test(c[0]) ? (r[c[0]] ? `<span class="${new Date(r[c[0]]) < new Date() ? 'badge b-lost' : ''}">${fmtDT(r[c[0]])}</span>` : '<span class="muted">—</span>') : esc(Array.isArray(r[c[0]]) ? r[c[0]].join(', ') : r[c[0]])}</td>`).join('')}
      ${cfg.noVis ? '' : `<td data-label="Visible"><label class="sw" onclick="event.stopPropagation()"><input type="checkbox" data-vis${r.visible ? ' checked' : ''} aria-label="Show on website"><i></i></label></td>`}
      <td class="acts"><button class="btn ic ghost" data-open title="Edit everything" aria-label="Edit">${ic('pen')}</button>${cfg.view ? `<a class="btn ic ghost" href="${esc(cfg.view(r))}" target="_blank" title="Open on website" aria-label="Open on website" onclick="event.stopPropagation()">${ic('ext')}</a>` : ''}<button class="btn ic ghost" data-dup title="Duplicate" aria-label="Duplicate">${ic('copy')}</button><button class="btn ic ghost" data-del title="Delete" aria-label="Delete">${ic('trash')}</button></td></tr>`).join('')}</tbody></table>`;
  };
  $('#q').addEventListener('input', draw);
  $('#mode').onclick = (e) => { const b = e.target.closest('[data-m]'); if (!b) return; quick = b.dataset.m === '1'; localStorage.setItem('sg_quick_' + key, quick ? '1' : '0'); draw(); };
  // quick edit: save a cell when it changes
  $('#list').addEventListener('change', async (e) => {
    const el = e.target.closest('.cell'); if (!el) return;
    const tr = el.closest('tr[data-id]'); const r = rows.find((x) => x.id === tr.dataset.id); const k = el.dataset.k; const f = fieldOf(k);
    let v = el.value;
    if (f.type === 'number') v = Number(v || 0);
    if (f.type === 'datetime') v = v ? new Date(v).toISOString() : null;
    if (el.dataset.lines) v = v.split(',').map((s) => s.trim()).filter(Boolean);
    if (f.slugFrom || k === 'slug') v = slugify(v);
    if (f.req && !v) { toast(`“${f.label}” can’t be empty`, 'err'); el.value = r[k] ?? ''; flash(el, false); return; }
    if (JSON.stringify(v) === JSON.stringify(r[k])) return;
    const old = { [k]: r[k] };
    el.disabled = true;
    const ok = await saveField(key, r.id, { [k]: v }, old, f.label || k, (o) => { r[k] = o[k]; draw(); });
    el.disabled = false;
    if (ok) { r[k] = v; flash(el, true); } else { el.value = Array.isArray(r[k]) ? r[k].join(', ') : r[k] ?? ''; flash(el, false); }
  });
  $('#list').addEventListener('keydown', (e) => {
    const el = e.target.closest('.cell'); if (!el || e.key !== 'Enter' || el.tagName === 'SELECT') return;
    e.preventDefault(); const td = el.closest('td'), idx = [...td.parentElement.children].indexOf(td);
    const next = td.parentElement.nextElementSibling; el.blur();
    if (next) { const n = next.children[idx] && next.children[idx].querySelector('.cell'); if (n) { n.focus(); n.select && n.select(); } }
  });
  const add = () => edit(null);
  $('#addBtn').onclick = add;
  $('#list').addEventListener('click', async (e) => {
    if (e.target.closest('[data-add]')) { e.preventDefault(); add(); return; }
    const tr = e.target.closest('tr[data-id]'); if (!tr) return;
    const r = rows.find((x) => x.id === tr.dataset.id);
    if (e.target.closest('.cell')) return;
    if (e.target.closest('[data-open]')) { edit(r); return; }
    const th = e.target.closest('[data-thumb]');
    if (th && quick) {
      const k = th.dataset.thumb; const [file] = await pickFile(imgField.type === 'media' ? 'image/*,video/mp4,video/webm' : 'image/*'); if (!file) return;
      th.classList.add('busy');
      try { const url = await uploadImage(file); const old = { [k]: r[k] }; if (await saveField(key, r.id, { [k]: url }, old, imgField.label, (o) => { r[k] = o[k]; draw(); })) { r[k] = url; draw(); } }
      catch (err) { toast(errMsg(err), 'err'); }
      th.classList.remove('busy'); return;
    }
    const mv = e.target.closest('[data-mv]');
    if (mv) {
      e.stopPropagation(); const i = rows.indexOf(r), j = i + +mv.dataset.mv; if (j < 0 || j >= rows.length) return;
      [rows[i], rows[j]] = [rows[j], rows[i]];
      const upd = rows.map((x, k) => ({ id: x.id, sort: (k + 1) * 10 })).filter((x, k) => rows[k].sort !== x.sort);
      rows.forEach((x, k) => (x.sort = (k + 1) * 10)); draw();
      for (const u of upd) await sb.from(key).update({ sort: u.sort }).eq('id', u.id);
      return;
    }
    if (e.target.closest('[data-vis]')) { const v = e.target.checked; const { error } = await sb.from(key).update({ visible: v }).eq('id', r.id); if (error) toast(errMsg(error), 'err'); else { r.visible = v; toast(v ? 'Now showing on website' : 'Hidden from website', 'ok'); } return; }
    if (e.target.closest('[data-del]')) { if (await confirmBox(`Delete this ${cfg.one}?`, `“${r[cfg.label]}” will be removed from the website. This cannot be undone.`)) { const { error } = await sb.from(key).delete().eq('id', r.id); if (error) toast(errMsg(error), 'err'); else { toast('Deleted', 'ok'); load(); } } return; }
    if (e.target.closest('[data-dup]')) { const c = { ...r }; delete c.id; delete c.updated_at; c[cfg.label] = c[cfg.label] + ' (copy)'; if ('slug' in c) c.slug = c.slug + '-copy-' + Date.now().toString(36).slice(-3); if ('visible' in c) c.visible = false; c.sort = (rows.at(-1)?.sort || 0) + 10; const { error } = await sb.from(key).insert(c); if (error) toast(errMsg(error), 'err'); else { toast('Duplicated (hidden until you switch it on)', 'ok'); load(); } return; }
    if (e.target.closest('a') || quick) return;
    edit(r);
  });
  async function edit(r) {
    const isNew = !r; const v = r || { ...(cfg.defaults || {}), visible: true };
    const fields = await withOpts(cfg.fields);
    const dr = openDrawer(isNew ? `Add ${cfg.one}` : `Edit ${cfg.one}`, `<form class="grid2" id="ef" onsubmit="return false">${fields.map((f) => fieldHtml(f, v[f.k])).join('')}</form>`,
      `${!isNew && cfg.view ? `<a class="btn" href="${esc(cfg.view(r))}" target="_blank">${ic('ext')} View</a>` : ''}<span style="flex:1"></span><button class="btn" data-close2>Cancel</button><button class="btn pri" id="saveBtn">${isNew ? 'Add' : 'Save changes'}</button>`, fields.some((f) => f.type === 'rich'));
    const form = $('#ef', dr); bindFields(form);
    fields.filter((f) => f.type === 'rich').forEach((f) => mountRTE($(`[data-rte="${f.k}"]`, form), v[f.k], f.k));
    fields.filter((f) => f.slugFrom).forEach((f) => { const src = $(`[name="${f.slugFrom}"]`, form), dst = $(`[name="${f.k}"]`, form); let touched = !!v[f.k]; dst.addEventListener('input', () => (touched = true)); src.addEventListener('input', () => { if (!touched) dst.value = slugify(src.value); }); });
    $('[data-close2]', dr).onclick = () => closeDrawer();
    $('#saveBtn', dr).onclick = async () => {
      const o = readFields(form, fields);
      for (const f of fields) if (f.req && !o[f.k]) { toast(`Please fill “${f.label}”`, 'err'); $(`[name="${f.k}"]`, form)?.focus(); return; }
      fields.filter((f) => f.slugFrom).forEach((f) => (o[f.k] = slugify(o[f.k] || o[f.slugFrom])));
      if (isNew) o.sort = (rows.at(-1)?.sort || 0) + 10;
      const btn = $('#saveBtn', dr); btn.disabled = true;
      const { error } = isNew ? await sb.from(key).insert(o) : await sb.from(key).update(o).eq('id', r.id);
      btn.disabled = false;
      if (error) { toast(error.code === '23505' ? 'That address (slug) is already used. Please change it.' : errMsg(error), 'err'); return; }
      toast(isNew ? 'Added — live on the website now' : 'Saved — live on the website now', 'ok'); closeDrawer(true); load();
    };
  }
  load();
}
async function withOpts(fields) {
  const out = [];
  for (const f of fields) {
    if (f.optsFrom === 'services') { const { data } = await sb.from('services').select('slug,title').order('sort'); out.push({ ...f, type: 'select', opts: [['', '— none —'], ...(data || []).map((s) => [s.slug, s.title])] }); }
    else out.push(f);
  }
  return out;
}

/* =================== dashboard =================== */
let dashTimer = null, dashDays = 30;
async function pageDashboard() {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>Dashboard</h1><p>Live numbers from your website. Updates every 30 seconds.</p></div><div class="acts"><div class="seg" id="days">${[[1, 'Today'], [7, '7 days'], [30, '30 days'], [90, '90 days']].map(([v, l]) => `<button data-d="${v}" class="${v === dashDays ? 'on' : ''}">${l}</button>`).join('')}</div></div></div><div id="dash">${loading()}</div>`;
  $('#days').onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b) return; dashDays = +b.dataset.d; $$('#days button').forEach((x) => x.classList.toggle('on', x === b)); drawDash(); };
  await drawDash();
  clearInterval(dashTimer); dashTimer = setInterval(() => { if (route().p === 'dashboard' && !d.hidden) drawDash(true); }, 30000);
  if (!pageDashboard.rs) { pageDashboard.rs = true; let t, lastW = innerWidth; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (route().p === 'dashboard' && Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; drawDash(true); } }, 250); }); }
}
async function drawDash(quiet) {
  const { data: s, error } = await sb.rpc('admin_stats', { p_days: dashDays });
  if (error) { if (!quiet) $('#dash').innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  setLive(s.live);
  const el = $('#dash'); if (!el) return;
  const per = dashDays === 1 ? 'today' : `last ${dashDays} days`;
  const meter = (list, k, lab) => { const mx = Math.max(1, ...list.map((x) => x[k])); return list.length ? list.map((x) => `<div class="row"><span class="grow" title="${esc(x[lab])}">${esc(x[lab])}</span><span class="meter"><i style="width:${(x[k] / mx) * 100}%"></i></span><b>${x[k]}</b></div>`).join('') : '<div class="empty">No data yet</div>'; };
  const stOrder = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam'];
  const st = Object.fromEntries((s.lead_status || []).map((x) => [x.status, x.n]));
  const daily = s.daily || [];
  const spark = (k) => { const v = daily.map((r) => r[k]); if (v.length < 2) return ''; const mx = Math.max(1, ...v), n = v.length; const pts = v.map((y, i) => `${((i / (n - 1)) * 100).toFixed(2)},${(44 - (y / mx) * 34).toFixed(2)}`); return `<svg class="spark" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0,46 L${pts.join(' L')} L100,46Z" fill="rgba(255,255,255,.18)"/><path d="M${pts.join(' L')}" fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`; };
  const tile = (dom, icon, label, value, sub, go, sk) => `<div class="kpi" data-dom="${dom}"${go ? ` data-go="${go}"` : ''}><span class="ki">${ic(icon)}</span><span class="l">${label}</span><span class="v">${value}</span><span class="s">${sub}</span>${sk ? spark(sk) : ''}</div>`;
  const pipeSt = stOrder.filter((k) => k !== 'spam'), pipeTotal = pipeSt.reduce((a, k) => a + (st[k] || 0), 0) || 1;
  el.innerHTML = `<div class="kpis">
    ${tile('traffic', 'globe', '<span class="dot"></span>Live now', s.live, 'visitors in the last 5 minutes', '', 'visitors')}
    ${tile('site', 'user', 'Visitors today', s.visitors_today, `${s.views_today} page views`, '', 'views')}
    ${tile('device', 'chart', `Visitors, ${esc(per)}`, s.visitors_period, `${s.views_period} page views`, '', 'visitors')}
    ${tile('leads', 'inbox', 'New leads', s.leads_new, `${s.leads_period} received, ${esc(per)}`, canLeads() ? '#/leads' : '', 'leads')}
    ${tile('alert', 'bell', 'Follow-ups due', s.followups_due, 'today or overdue', canLeads() ? '#/leads?f=due' : '', '')}
    ${tile('won', 'star', `Won, ${esc(per)}`, inr(s.won_value), `${s.leads_won} deals · ${s.subscribers} subscribers`, '', '')}
  </div>
  <div class="dash">
    <div class="card wide" data-dom="traffic"><h2>Traffic and leads, day by day <span class="legend"><span><i style="background:#0d9488"></i>Page views</span><span><i style="background:#7c3aed"></i>Visitors</span><span><i style="background:#f9b318"></i>Leads</span></span></h2>${chart(daily, Math.max(300, Math.round((el.clientWidth || 900) - 38)))}</div>
    <div class="card" data-dom="leads"><h2>Recent leads ${canLeads() ? '<a class="btn sm" href="#/leads">Open leads</a>' : ''}</h2><div class="rows">${(s.recent_leads || []).length ? s.recent_leads.map((l) => `<a class="row" href="#/leads/${l.id}"><span class="badge b-${l.status}">${l.status}</span><span class="grow"><b>${esc(l.name)}</b> · ${esc(l.service || '')}</span><span class="muted sm">${ago(l.created_at)}</span></a>`).join('') : '<div class="empty">No leads yet. They appear here the moment someone sends the form.</div>'}</div></div>
    <div class="card" data-dom="won"><h2>Lead pipeline</h2><div style="display:flex;height:14px;border-radius:8px;overflow:hidden;margin-bottom:10px;background:#f0e6d6">${pipeSt.map((k) => `<i title="${k}: ${st[k] || 0}" style="width:${((st[k] || 0) / pipeTotal) * 100}%" class="pipe pipe-${k}"></i>`).join('')}</div><div class="rows">${stOrder.map((k) => `<a class="row" href="#/leads?s=${k}"><span class="badge b-${k}">${k}</span><span class="grow"></span><b>${st[k] || 0}</b></a>`).join('')}</div></div>
    <div class="card" data-dom="site"><h2>Top pages</h2><div class="rows">${meter(s.top_pages || [], 'views', 'path')}</div></div>
    <div class="card" data-dom="traffic"><h2>Where visitors come from</h2><div class="rows">${meter(s.top_refs || [], 'views', 'ref')}</div></div>
    <div class="card" data-dom="device"><h2>Devices</h2><div class="rows">${meter(s.devices || [], 'visitors', 'device')}</div></div>
    <div class="card" data-dom="leads"><h2>Leads by service</h2><div class="rows">${meter(s.lead_services || [], 'n', 'service')}</div></div>
    <div class="card" data-dom="content"><h2>Most read articles ${canContent() ? '<a class="btn sm" href="#/posts">Blog</a>' : ''}</h2><div class="rows">${meter(s.top_posts || [], 'views', 'title')}</div></div>
    <div class="card" data-dom="alert"><h2>On the site right now</h2><div class="rows">${meter(s.live_pages || [], 'n', 'path')}</div></div>
  </div>`;
  $$('[data-go]', el).forEach((k) => (k.onclick = () => (location.hash = k.dataset.go)));
}
function chart(rows, W = 900) {
  if (!rows.length) return '<div class="empty">No data yet</div>';
  const Hh = W < 600 ? 200 : 240, P = { l: 34, r: 10, t: 10, b: 26 };
  const mx = Math.max(4, ...rows.map((r) => Math.max(r.views, r.visitors))), ml = Math.max(2, ...rows.map((r) => r.leads));
  const n = rows.length, x = (i) => P.l + (n === 1 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (n - 1)), y = (v) => Hh - P.b - (v / mx) * (Hh - P.t - P.b);
  const line = (k) => rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(r[k]).toFixed(1)}`).join('');
  const area = line('views') + `L${x(n - 1)},${Hh - P.b}L${x(0)},${Hh - P.b}Z`;
  const bw = Math.max(3, Math.min(18, (W - P.l - P.r) / n / 2));
  const grid = [0, .25, .5, .75, 1].map((f) => { const v = Math.round(mx * f), yy = y(v); return `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" stroke="#e3e1d8"/><text x="${P.l - 6}" y="${yy + 4}" text-anchor="end">${v}</text>`; }).join('');
  const step = Math.ceil(n / Math.max(3, Math.floor(W / 110)));
  const labels = rows.map((r, i) => (i % step === 0 || i === n - 1 ? `<text x="${x(i)}" y="${Hh - 6}" text-anchor="middle">${new Date(r.day).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</text>` : '')).join('');
  const bars = rows.map((r, i) => (r.leads ? `<rect x="${x(i) - bw / 2}" y="${Hh - P.b - (r.leads / ml) * 60}" width="${bw}" height="${(r.leads / ml) * 60}" rx="3" fill="#f9b318" opacity=".95"><title>${r.leads} lead(s)</title></rect>` : '')).join('');
  const dots = rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.views)}" r="9" fill="transparent"><title>${new Date(r.day).toLocaleDateString('en-IN')} — ${r.views} views, ${r.visitors} visitors, ${r.leads} leads</title></circle>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="Daily traffic chart"><defs><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d9488" stop-opacity=".35"/><stop offset="1" stop-color="#0d9488" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#gv)"/><path d="${line('views')}" fill="none" stroke="#0d9488" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path d="${line('visitors')}" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/>${bars}${dots}${labels}</svg>`;
}
function setLive(n) { const el = $('#liveN'); if (el) el.textContent = n; }

/* =================== leads =================== */
const STATUSES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam'];
let leadView = localStorage.getItem('sg_leadview') || 'list';
async function pageLeads(id, qs) {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>Leads</h1><p>Every enquiry from the website. New ones pop up here instantly.</p></div><div class="acts"><div class="seg" id="view"><button data-v="list" class="${leadView === 'list' ? 'on' : ''}">${ic('list')} List</button><button data-v="board" class="${leadView === 'board' ? 'on' : ''}">${ic('cols')} Pipeline</button></div><button class="btn" id="exp">${ic('dl')} Export CSV</button><button class="btn pri" id="addLead">${ic('plus')} Add lead</button></div></div>
  <div class="bar"><div class="seg" id="sf"></div><span class="sp"></span><label class="search">${ic('search')}<input id="q" placeholder="Name, phone, email, service…"></label></div>
  <div id="lv">${loading()}</div>`;
  let all = [], st = (qs && qs.get('s')) || 'open', due = qs && qs.get('f') === 'due', page = 0;
  const load = async () => { const { data, error } = await sb.from('leads').select('*').order('created_at', { ascending: false }).limit(3000); if (error) { $('#lv').innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; } all = data; draw(); };
  const today = new Date().toISOString().slice(0, 10);
  const filt = () => {
    const q = $('#q').value.trim().toLowerCase();
    return all.filter((l) => (due ? l.follow_up && l.follow_up <= today && !['won', 'lost', 'spam'].includes(l.status) : true)
      && (leadView === 'board' || st === 'all' || (st === 'open' ? !['won', 'lost', 'spam'].includes(l.status) : l.status === st))
      && (!q || [l.name, l.phone, l.email, l.company, l.service, l.message].join(' ').toLowerCase().includes(q)));
  };
  const draw = () => {
    const cnt = (s) => all.filter((l) => (s === 'all' ? true : s === 'open' ? !['won', 'lost', 'spam'].includes(l.status) : l.status === s)).length;
    $('#sf').hidden = leadView === 'board';
    $('#sf').innerHTML = ['open', 'all', ...STATUSES].map((s) => `<button data-s="${s}" class="${s === st && !due ? 'on' : ''}">${s[0].toUpperCase() + s.slice(1)} <span class="n">${cnt(s)}</span></button>`).join('') + (due ? '<button class="on">Follow-ups due</button>' : '');
    const list = filt();
    if (leadView === 'board') { drawBoard(list); return; }
    const per = 25, pages = Math.max(1, Math.ceil(list.length / per)); page = Math.min(page, pages - 1);
    const slice = list.slice(page * per, page * per + per);
    $('#lv').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl quick"><thead><tr><th>Name</th><th>Status</th><th>Value (₹)</th><th>Follow-up</th><th class="hm">Service</th><th class="hm">Phone</th><th>Received</th><th></th></tr></thead><tbody>${slice.map((l) => `<tr data-id="${l.id}"><td class="t" data-label="Name">${esc(l.name)}${l.company ? `<div class="muted sm">${esc(l.company)}</div>` : ''}</td>
      <td data-label="Status"><select class="cell st-sel b-${l.status}" data-lk="status" aria-label="Status of ${esc(l.name)}">${STATUSES.map((s) => `<option value="${s}"${s === l.status ? ' selected' : ''}>${s[0].toUpperCase() + s.slice(1)}</option>`).join('')}</select></td>
      <td data-label="Value (₹)"><input class="cell num" type="number" min="0" step="500" data-lk="value" value="${Number(l.value || 0)}" aria-label="Deal value"></td>
      <td data-label="Follow-up"><input class="cell${l.follow_up && l.follow_up <= today && !['won', 'lost', 'spam'].includes(l.status) ? ' due' : ''}" type="date" data-lk="follow_up" value="${esc(l.follow_up || '')}" aria-label="Follow-up date"></td>
      <td class="hm clip" data-label="Service">${esc(l.service)}</td><td class="hm" data-label="Phone">${esc(l.phone)}</td><td class="muted sm" data-label="Received" title="${fmtDT(l.created_at)}">${ago(l.created_at)}</td>
      <td class="acts"><button class="btn ic ghost" data-open aria-label="Open lead" title="Open lead">${ic('pen')}</button></td></tr>`).join('')}</tbody></table></div>
      <div class="pg"><span>${list.length} lead${list.length === 1 ? '' : 's'}</span>${pages > 1 ? `<span><button class="btn sm" data-pg="-1"${page ? '' : ' disabled'}>Previous</button> ${page + 1} / ${pages} <button class="btn sm" data-pg="1"${page < pages - 1 ? '' : ' disabled'}>Next</button></span>` : ''}</div>`
      : `<div class="empty">No leads here yet.</div>`;
  };
  const drawBoard = (list) => {
    const cols = STATUSES.filter((s) => s !== 'spam');
    $('#lv').innerHTML = `<div class="board">${cols.map((s) => { const it = list.filter((l) => l.status === s); const val = it.reduce((a, l) => a + Number(l.value || 0), 0); return `<div class="col" data-col="${s}"><h3><span class="badge b-${s}">${s}</span><span class="muted sm">${it.length}${val ? ' · ' + inr(val) : ''}</span></h3>${it.map((l) => `<div class="lc" draggable="true" data-id="${l.id}"><b>${esc(l.name)}</b><span class="muted">${esc(l.service || '')}</span><span class="muted sm">${ago(l.created_at)}${l.value ? ' · ' + inr(l.value) : ''}</span></div>`).join('')}</div>`; }).join('')}</div><p class="muted sm" style="margin-top:8px">Drag a card to another column to change its status. On a phone, tap a card.</p>`;
    let dragId = null;
    $$('.lc').forEach((c) => { c.addEventListener('dragstart', () => { dragId = c.dataset.id; c.classList.add('drag'); }); c.addEventListener('dragend', () => c.classList.remove('drag')); c.addEventListener('click', () => openLead(c.dataset.id)); });
    $$('.col').forEach((col) => {
      col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('drop'); });
      col.addEventListener('dragleave', () => col.classList.remove('drop'));
      col.addEventListener('drop', async (e) => { e.preventDefault(); col.classList.remove('drop'); const l = all.find((x) => x.id === dragId); if (!l || l.status === col.dataset.col) return; const old = l.status; l.status = col.dataset.col; draw(); const { error } = await sb.from('leads').update({ status: l.status }).eq('id', l.id); if (error) { l.status = old; draw(); toast(errMsg(error), 'err'); } else toast(`Moved to ${l.status}`, 'ok'); });
    });
  };
  $('#sf').onclick = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; st = b.dataset.s; due = false; page = 0; draw(); };
  $('#q').oninput = () => { page = 0; draw(); };
  $('#view').onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b) return; leadView = b.dataset.v; localStorage.setItem('sg_leadview', leadView); $$('#view button').forEach((x) => x.classList.toggle('on', x === b)); draw(); };
  $('#lv').onclick = (e) => { const p = e.target.closest('[data-pg]'); if (p) { page += +p.dataset.pg; draw(); return; } if (e.target.closest('.cell')) return; const tr = e.target.closest('tr[data-id]'); if (tr) openLead(tr.dataset.id); };
  $('#lv').onchange = async (e) => {
    const el = e.target.closest('[data-lk]'); if (!el) return;
    const tr = el.closest('tr[data-id]'); const l = all.find((x) => x.id === tr.dataset.id); const k = el.dataset.lk;
    let v = el.value; if (k === 'value') v = Math.max(0, Number(v || 0)); if (k === 'follow_up') v = v || null;
    if (v === l[k]) return;
    const old = { [k]: l[k] }; el.disabled = true;
    const ok = await saveField('leads', l.id, { [k]: v }, old, { status: 'Status', value: 'Deal value', follow_up: 'Follow-up date' }[k], (o) => { l[k] = o[k]; draw(); });
    el.disabled = false;
    if (ok) { l[k] = v; flash(el, true); if (k === 'status') { el.className = `cell st-sel b-${v}`; } } else { el.value = l[k] ?? ''; flash(el, false); }
  };
  $('#exp').onclick = () => csv(filt(), [['created_at', 'Received'], ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['company', 'Company'], ['service', 'Service'], ['budget', 'Budget'], ['message', 'Message'], ['status', 'Status'], ['value', 'Value'], ['follow_up', 'Follow-up'], ['assigned_to', 'Assigned to'], ['source_page', 'Page'], [(r) => Object.entries(r.utm || {}).map(([k, v]) => k + '=' + v).join(' '), 'Campaign']], `softgenie-leads-${today}.csv`);
  $('#addLead').onclick = () => openLead(null);
  pageLeads.reload = load;
  async function openLead(lid) {
    const l = lid ? all.find((x) => x.id === lid) || (await sb.from('leads').select('*').eq('id', lid).single()).data : { status: 'new', name: '', value: 0 };
    if (!l) { toast('Lead not found', 'err'); return; }
    const isNew = !lid;
    const ph = (l.phone || '').replace(/[^\d+]/g, ''), wa = ph.replace(/\D/g, '');
    const waN = wa.length === 10 ? '91' + wa : wa;
    const dr = openDrawer(isNew ? 'Add lead' : l.name, `
      ${isNew ? '' : `<div class="quick">${ph ? `<a class="btn" href="tel:${esc(ph)}">${ic('phone')} Call</a><a class="btn" style="color:#128c4a" href="https://wa.me/${esc(waN)}?text=${encodeURIComponent('Hi ' + l.name.split(' ')[0] + ', this is Softgenie. Thank you for your enquiry about ' + (l.service || 'your project') + '.')}" target="_blank">${ic('whatsapp')} WhatsApp</a>` : ''}${l.email ? `<a class="btn" href="mailto:${esc(l.email)}?subject=${encodeURIComponent('Your enquiry with Softgenie')}">${ic('mail')} Email</a>` : ''}</div>
      <div class="card"><dl class="kv"><dt>Received</dt><dd>${fmtDT(l.created_at)}</dd><dt>From page</dt><dd>${esc(l.source_page || '—')}</dd>${Object.keys(l.utm || {}).length ? `<dt>Campaign</dt><dd>${esc(Object.entries(l.utm).map(([k, v]) => k + ': ' + v).join(', '))}</dd>` : ''}<dt>Message</dt><dd>${esc(l.message || '—').replace(/\n/g, '<br>')}</dd></dl></div>`}
      <form class="grid2" id="lf" onsubmit="return false">
        ${fieldHtml({ k: 'status', label: 'Status', type: 'select', opts: STATUSES.map((s) => [s, s[0].toUpperCase() + s.slice(1)]) }, l.status)}
        ${fieldHtml({ k: 'value', label: 'Deal value (₹)', type: 'number', min: 0 }, l.value)}
        ${fieldHtml({ k: 'follow_up', label: 'Next follow-up', type: 'date' }, l.follow_up)}
        ${fieldHtml({ k: 'assigned_to', label: 'Assigned to', ph: 'Team member' }, l.assigned_to)}
        ${fieldHtml({ k: 'name', label: 'Name', req: 1 }, l.name)}
        ${fieldHtml({ k: 'phone', label: 'Phone' }, l.phone)}
        ${fieldHtml({ k: 'email', label: 'Email', type: 'email' }, l.email)}
        ${fieldHtml({ k: 'company', label: 'Company' }, l.company)}
        ${fieldHtml({ k: 'service', label: 'Service' }, l.service)}
        ${fieldHtml({ k: 'budget', label: 'Budget' }, l.budget)}
        ${isNew ? fieldHtml({ k: 'message', label: 'Notes / requirement', type: 'textarea', full: 1 }, '') : ''}
      </form>
      ${isNew ? '' : `<div><h2 style="margin-bottom:10px">Notes &amp; history</h2><div style="display:flex;gap:8px;margin-bottom:10px"><input class="in" id="noteIn" placeholder="Add a note: call summary, quote sent…"><button class="btn pri" id="noteBtn">Add</button></div><div class="notes" id="notes">${loading()}</div></div>`}`,
      `${isNew ? '' : `<button class="btn dan" id="delLead">${ic('trash')} Delete</button>`}<span style="flex:1"></span><button class="btn" data-close2>Close</button><button class="btn pri" id="saveLead">${isNew ? 'Add lead' : 'Save'}</button>`);
    $('[data-close2]', dr).onclick = () => closeDrawer();
    const LF = [{ k: 'status' }, { k: 'value', type: 'number' }, { k: 'follow_up', type: 'date' }, { k: 'assigned_to' }, { k: 'name' }, { k: 'phone' }, { k: 'email' }, { k: 'company' }, { k: 'service' }, { k: 'budget' }, ...(isNew ? [{ k: 'message' }] : [])];
    $('#saveLead', dr).onclick = async () => {
      const o = readFields($('#lf', dr), LF); if (!o.name) { toast('Name is required', 'err'); return; }
      if (isNew) o.source_page = 'admin';
      const { error } = isNew ? await sb.from('leads').insert(o) : await sb.from('leads').update(o).eq('id', l.id);
      if (error) { toast(errMsg(error), 'err'); return; }
      toast('Saved', 'ok'); closeDrawer(true); load();
    };
    if (!isNew) {
      const loadNotes = async () => { const { data } = await sb.from('lead_notes').select('*').eq('lead_id', l.id).order('created_at', { ascending: false }); $('#notes', dr).innerHTML = (data || []).length ? data.map((n) => `<div class="note"><div class="m">${esc(n.author)} · ${fmtDT(n.created_at)}</div>${esc(n.note).replace(/\n/g, '<br>')}</div>`).join('') : '<div class="muted sm">No notes yet.</div>'; };
      loadNotes();
      const addNote = async () => { const t = $('#noteIn', dr).value.trim(); if (!t) return; const { error } = await sb.from('lead_notes').insert({ lead_id: l.id, note: t, author: ME.name || ME.email }); if (error) toast(errMsg(error), 'err'); else { $('#noteIn', dr).value = ''; loadNotes(); } };
      $('#noteBtn', dr).onclick = addNote; $('#noteIn', dr).onkeydown = (e) => { if (e.key === 'Enter') addNote(); };
      $('#delLead', dr).onclick = async () => { if (await confirmBox('Delete this lead?', `${l.name} and all notes will be removed. This cannot be undone. Tip: mark it “lost” or “spam” instead to keep the history.`)) { const { error } = await sb.from('leads').delete().eq('id', l.id); if (error) toast(errMsg(error), 'err'); else { toast('Lead deleted', 'ok'); closeDrawer(true); load(); } } };
      if (l.status === 'new') { /* opening a new lead does not change it; status stays until you set it */ }
    }
  }
  await load();
  if (id) openLead(id);
}

/* =================== blog posts =================== */
async function pagePosts() {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>Blog posts</h1><p>Write, schedule and publish articles. Each one gets its own page at /blog/&lt;slug&gt;.</p></div><div class="acts"><a class="btn" href="#/c/categories">${ic('tag')} Categories</a><a class="btn pri" href="#/posts/new">${ic('plus')} New post</a></div></div>
  <div class="bar"><div class="seg" id="sf"></div><span class="sp"></span><label class="search">${ic('search')}<input id="q" placeholder="Search posts"></label></div><div id="pl">${loading()}</div>`;
  const { data, error } = await sb.from('posts').select('id,slug,title,status,published_at,updated_at,views,featured,cover_url,categories(name)').order('updated_at', { ascending: false });
  if (error) { $('#pl').innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  let st = 'all', cat = '';
  const sel = new Set();
  const now = new Date();
  const stat = (p) => (p.status === 'draft' ? 'draft' : new Date(p.published_at) > now ? 'scheduled' : 'published');
  const cats = [...new Set(data.map((p) => p.categories?.name).filter(Boolean))].sort();
  $('.bar', box).insertAdjacentHTML('beforeend', `<select class="sel" id="cf" style="width:auto"><option value="">All categories</option>${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select>`);
  $('#pl').insertAdjacentHTML('beforebegin', `<div class="bar" id="bulk" hidden><b id="bn"></b><button class="btn sm" data-b="publish">Publish</button><button class="btn sm" data-b="draft">Move to drafts</button><button class="btn sm" data-b="feature">Feature</button><button class="btn sm dan" data-b="delete">${ic('trash')} Delete</button><button class="btn sm ghost" data-b="clear">Clear selection</button></div>`);
  const visible = () => { const q = $('#q').value.trim().toLowerCase(); return data.filter((p) => (st === 'all' || stat(p) === st) && (!cat || p.categories?.name === cat) && (!q || p.title.toLowerCase().includes(q))); };
  const draw = () => {
    $('#sf').innerHTML = ['all', 'published', 'scheduled', 'draft'].map((s) => `<button data-s="${s}" class="${s === st ? 'on' : ''}">${s[0].toUpperCase() + s.slice(1)} <span class="n">${s === 'all' ? data.length : data.filter((p) => stat(p) === s).length}</span></button>`).join('');
    const list = visible();
    $('#bulk').hidden = !sel.size; $('#bn').textContent = `${sel.size} selected`;
    $('#pl').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:36px"><input type="checkbox" id="all" aria-label="Select all"${list.every((p) => sel.has(p.id)) ? ' checked' : ''}></th><th class="hm"></th><th>Title</th><th>Status</th><th class="hm">Category</th><th class="hm">Published</th><th class="hm">Views</th><th></th></tr></thead><tbody>${list.map((p) => `<tr data-id="${p.id}"><td onclick="event.stopPropagation()"><input type="checkbox" data-pick aria-label="Select ${esc(p.title)}"${sel.has(p.id) ? ' checked' : ''}></td><td class="hm">${mediaThumb(p.cover_url)}</td><td class="t clip" data-label="Title"><button class="star${p.featured ? ' on' : ''}" data-feat aria-label="${p.featured ? 'Remove from featured' : 'Feature this post'}" title="${p.featured ? 'Featured — tap to remove' : 'Tap to feature at the top of the blog'}">★</button> ${esc(p.title)}</td><td data-label="Status"><select class="cell st-sel b-${stat(p)}" data-pk="status" aria-label="Status of ${esc(p.title)}"><option value="draft"${p.status === 'draft' ? ' selected' : ''}>Draft</option><option value="published"${p.status !== 'draft' ? ' selected' : ''}>${stat(p) === 'scheduled' ? 'Scheduled' : 'Published'}</option></select></td><td class="hm">${esc(p.categories?.name || '')}</td><td class="hm muted sm">${p.published_at ? fmtDT(p.published_at) : '—'}</td><td class="hm">${p.views}</td><td class="acts"><button class="btn ic ghost" data-dup title="Duplicate">${ic('copy')}</button>${stat(p) === 'published' ? `<a class="btn ic ghost" href="/blog/${esc(p.slug)}" target="_blank" onclick="event.stopPropagation()" title="View">${ic('ext')}</a>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No posts here yet. <a href="#/posts/new" style="font-weight:600">Write your first post</a>.</div>';
  };
  $('#sf').onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) { st = b.dataset.s; draw(); } };
  $('#cf').onchange = (e) => { cat = e.target.value; draw(); };
  $('#q').oninput = draw;
  $('#pl').onclick = async (e) => {
    if (e.target.id === 'all') { const on = e.target.checked; visible().forEach((p) => (on ? sel.add(p.id) : sel.delete(p.id))); return draw(); }
    const tr = e.target.closest('tr[data-id]'); if (!tr) return;
    if (e.target.closest('.cell')) return;
    if (e.target.closest('[data-feat]')) {
      const p = data.find((x) => x.id === tr.dataset.id); const v = !p.featured;
      if (await saveField('posts', p.id, { featured: v }, { featured: p.featured }, v ? 'Featured' : 'Not featured', (o) => { p.featured = o.featured; draw(); })) { p.featured = v; draw(); }
      return;
    }
    if (e.target.closest('[data-pick]')) { e.target.checked ? sel.add(tr.dataset.id) : sel.delete(tr.dataset.id); return draw(); }
    if (e.target.closest('[data-dup]')) {
      e.stopPropagation();
      const { data: full } = await sb.from('posts').select('*').eq('id', tr.dataset.id).single();
      const c = { ...full }; ['id', 'created_at', 'updated_at', 'views'].forEach((k) => delete c[k]);
      c.title += ' (copy)'; c.slug = c.slug + '-copy-' + Date.now().toString(36).slice(-4); c.status = 'draft'; c.featured = false; c.published_at = null;
      const { data: n, error } = await sb.from('posts').insert(c).select('id').single();
      if (error) return toast(errMsg(error), 'err');
      toast('Copied as a draft', 'ok'); location.hash = '#/posts/' + n.id; return;
    }
    if (!e.target.closest('a')) location.hash = '#/posts/' + tr.dataset.id;
  };
  $('#pl').addEventListener('change', async (e) => {
    const el = e.target.closest('[data-pk]'); if (!el) return;
    const tr = el.closest('tr[data-id]'); const p = data.find((x) => x.id === tr.dataset.id);
    const patch = { status: el.value }; if (el.value === 'published' && !p.published_at) patch.published_at = new Date().toISOString();
    const old = { status: p.status, published_at: p.published_at };
    el.disabled = true;
    const ok = await saveField('posts', p.id, patch, old, 'Status', (o) => { Object.assign(p, o); draw(); });
    el.disabled = false;
    if (ok) { Object.assign(p, patch); draw(); } else el.value = p.status === 'draft' ? 'draft' : 'published';
  });
  $('#bulk').onclick = async (e) => {
    const b = e.target.closest('[data-b]'); if (!b) return; const ids = [...sel]; const act = b.dataset.b;
    if (act === 'clear') { sel.clear(); return draw(); }
    if (act === 'delete' && !(await confirmBox(`Delete ${ids.length} post${ids.length > 1 ? 's' : ''}?`, 'They will be removed from the blog. This cannot be undone.'))) return;
    let res;
    if (act === 'delete') res = await sb.from('posts').delete().in('id', ids);
    if (act === 'draft') res = await sb.from('posts').update({ status: 'draft' }).in('id', ids);
    if (act === 'feature') res = await sb.from('posts').update({ featured: true }).in('id', ids);
    if (act === 'publish') {
      for (const id of ids) { const p = data.find((x) => x.id === id); await sb.from('posts').update({ status: 'published', published_at: p.published_at || new Date().toISOString() }).eq('id', id); }
      res = {};
    }
    if (res && res.error) return toast(errMsg(res.error), 'err');
    toast('Done', 'ok'); pagePosts();
  };
  draw();
}

let postDirty = false;
async function pagePostEdit(id) {
  const box = $('#content'); box.innerHTML = loading();
  const [{ data: cats }, res] = await Promise.all([sb.from('categories').select('id,name').order('sort'), id === 'new' ? Promise.resolve({ data: null }) : sb.from('posts').select('*').eq('id', id).single()]);
  const isNew = id === 'new';
  const p = res.data || { title: '', slug: '', excerpt: '', body: '', status: 'draft', author_name: ME.name || 'Softgenie Team', tags: [], featured: false, seo_title: '', seo_desc: '', cover_url: '', category_id: cats?.[0]?.id || null };
  if (!isNew && !res.data) { box.innerHTML = '<div class="empty">Post not found.</div>'; return; }
  box.innerHTML = `<div class="ph"><div><a href="#/posts" class="muted sm">← All posts</a><h1>${isNew ? 'New post' : 'Edit post'}</h1></div><div class="acts">${!isNew && p.status !== 'draft' ? `<a class="btn" href="/blog/${esc(p.slug)}" target="_blank">${ic('ext')} View</a>` : ''}${isNew ? '' : `<button class="btn dan" id="delPost">${ic('trash')} Delete</button>`}<button class="btn" id="prevPost">${ic('ext')} Preview</button><button class="btn" id="saveDraft">Save draft</button><button class="btn pri" id="publish">${p.status === 'draft' ? 'Publish' : 'Update'}</button></div></div>
  <div class="ed-grid" id="pf">
    <div style="display:grid;gap:14px;min-width:0">
      <label class="fld"><span>Title</span><input class="in" name="title" value="${esc(p.title)}" style="font-size:20px;font-weight:700;min-height:52px" placeholder="Write a clear, helpful title"></label>
      <label class="fld"><span>Address</span><div style="display:flex;align-items:center;gap:6px"><span class="muted sm">${esc(new URL(C.site || location.origin).host)}/blog/</span><input class="in" name="slug" value="${esc(p.slug)}"></div></label>
      <label class="fld"><span>Short summary <span class="cnt" data-cnt="excerpt" data-max="200"></span></span><textarea class="in" name="excerpt" rows="3" placeholder="Shown on blog cards and under the title">${esc(p.excerpt)}</textarea></label>
      <div class="fld"><span>Article <span class="muted sm" id="wc"></span></span><div id="rte"></div></div>
    </div>
    <div style="display:grid;gap:14px">
      <div class="card" style="display:grid;gap:12px"><h2>Publishing</h2>
        ${fieldHtml({ k: 'status', label: 'Status', type: 'select', opts: [['draft', 'Draft (hidden)'], ['published', 'Published']] }, p.status === 'scheduled' ? 'published' : p.status)}
        ${fieldHtml({ k: 'published_at', label: 'Publish date & time', type: 'datetime', help: 'Pick a future time to schedule the post.' }, p.published_at)}
        ${fieldHtml({ k: 'featured', label: 'Feature at the top of the blog', type: 'bool' }, p.featured)}
        ${fieldHtml({ k: 'author_name', label: 'Author' }, p.author_name)}
      </div>
      <div class="card" style="display:grid;gap:12px"><h2>Cover &amp; category</h2>
        ${fieldHtml({ k: 'cover_url', label: 'Cover picture or video (1200×630 is ideal)', type: 'media' }, p.cover_url)}
        ${fieldHtml({ k: 'category_id', label: 'Category', type: 'select', opts: [['', '— none —'], ...(cats || []).map((c) => [c.id, c.name])] }, p.category_id || '')}
        <label class="fld"><span>Tags</span><input class="in" name="tags" value="${esc((p.tags || []).join(', '))}" placeholder="seo, website, ai"><small>Separate with commas</small></label>
      </div>
      <div class="card" style="display:grid;gap:12px"><h2>Google preview</h2>
        <div class="serp"><div class="u">${esc(new URL(C.site || location.origin).host)} › blog › <span id="sU"></span></div><div class="t" id="sT"></div><div class="d" id="sD"></div></div>
        ${fieldHtml({ k: 'seo_title', label: 'Google title', max: 60, help: 'Leave empty to use the post title.' }, p.seo_title)}
        ${fieldHtml({ k: 'seo_desc', label: 'Google description', type: 'textarea', rows: 3, max: 160, help: 'Leave empty to use the summary.' }, p.seo_desc)}
      </div>
    </div>
  </div>`;
  const pf = $('#pf'); bindFields(pf);
  const rte = mountRTE($('#rte'), p.body, 'post_body');
  postDirty = false; pf.addEventListener('input', () => (postDirty = true)); $('#rte').addEventListener('input', () => (postDirty = true));
  const title = $('[name=title]', pf), slug = $('[name=slug]', pf); let slugTouched = !!p.slug;
  slug.addEventListener('input', () => (slugTouched = true));
  const words = () => { const t = $('.rte-area').innerText.trim(); return t ? t.split(/\s+/).length : 0; };
  const prev = () => { $('#sU').textContent = slug.value || '…'; $('#sT').textContent = ($('[name=seo_title]', pf).value || title.value || 'Post title') + ' | Softgenie Blog'; $('#sD').textContent = $('[name=seo_desc]', pf).value || $('[name=excerpt]', pf).value || 'Summary…'; const w = words(); $('#wc').textContent = `· ${w} words · ${Math.max(1, Math.round(w / 200))} min read`; };
  title.addEventListener('input', () => { if (!slugTouched) slug.value = slugify(title.value); prev(); });
  pf.addEventListener('input', prev); $('.rte-area').addEventListener('input', prev); prev();
  const save = async (publish) => {
    const o = readFields(pf, [{ k: 'title' }, { k: 'slug' }, { k: 'excerpt' }, { k: 'status' }, { k: 'published_at', type: 'datetime' }, { k: 'featured', type: 'bool' }, { k: 'author_name' }, { k: 'cover_url' }, { k: 'category_id' }, { k: 'seo_title' }, { k: 'seo_desc' }]);
    if (!o.title) { toast('Please add a title', 'err'); title.focus(); return; }
    o.slug = slugify(o.slug || o.title); o.body = sanitize(rte.get());
    o.tags = $('[name=tags]', pf).value.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
    o.category_id = o.category_id || null; o.read_min = Math.max(1, Math.round(words() / 200));
    if (publish === true) o.status = 'published'; if (publish === false) o.status = 'draft';
    if (o.status === 'published') { if (!o.published_at) o.published_at = new Date().toISOString(); if (new Date(o.published_at) > new Date()) o.status = 'scheduled'; }
    const btns = $$('#saveDraft,#publish'); btns.forEach((b) => (b.disabled = true));
    const { data, error } = isNew ? await sb.from('posts').insert(o).select('id').single() : await sb.from('posts').update(o).eq('id', id).select('id').single();
    btns.forEach((b) => (b.disabled = false));
    if (error) { toast(error.code === '23505' ? 'That address is already used by another post.' : errMsg(error), 'err'); return; }
    postDirty = false;
    toast(o.status === 'draft' ? 'Draft saved' : o.status === 'scheduled' ? `Scheduled for ${fmtDT(o.published_at)}` : 'Published — live on the website', 'ok');
    if (isNew) location.hash = '#/posts/' + data.id; else pagePostEdit(id);
  };
  $('#prevPost').onclick = () => {
    const catSel = $('[name=category_id]', pf); const catName = catSel.selectedIndex > 0 ? catSel.options[catSel.selectedIndex].text : '';
    const pv = { slug: slug.value || 'preview', title: title.value || 'Untitled', excerpt: $('[name=excerpt]', pf).value, body: sanitize(rte.get()), cover_url: $('[name=cover_url]', pf).value, author_name: $('[name=author_name]', pf).value, published_at: new Date().toISOString(), read_min: Math.max(1, Math.round(words() / 200)), category: catName, tags: $('[name=tags]', pf).value.split(',').map((t) => t.trim()).filter(Boolean) };
    const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="${location.origin}/"><link rel="stylesheet" href="/assets/css/site.css"></head><body class="js">${sprite()}${postBody(pv, [])}</body></html>`;
    const dr = openDrawer('Preview — as visitors will see it', `<div class="seg" id="pvw" style="justify-self:start"><button class="on" data-w="100%">Desktop</button><button data-w="390px">Phone</button></div><iframe id="pvf" title="Post preview" style="width:100%;height:72vh;border:0;border-radius:14px;background:#efe9df;justify-self:center"></iframe>`, '', true);
    $('#pvf', dr).srcdoc = html;
    $('#pvw', dr).onclick = (e) => { const b = e.target.closest('[data-w]'); if (!b) return; $$('#pvw button', dr).forEach((x) => x.classList.toggle('on', x === b)); $('#pvf', dr).style.width = b.dataset.w; };
  };
  $('#saveDraft').onclick = () => save(false);
  $('#publish').onclick = () => save(true);
  const del = $('#delPost'); if (del) del.onclick = async () => { if (await confirmBox('Delete this post?', `“${p.title}” will be removed from the blog. This cannot be undone.`)) { const { error } = await sb.from('posts').delete().eq('id', id); if (error) toast(errMsg(error), 'err'); else { postDirty = false; toast('Post deleted', 'ok'); location.hash = '#/posts'; } } };
}
addEventListener('beforeunload', (e) => { if (postDirty || drawerDirty) { e.preventDefault(); e.returnValue = ''; } });

/* =================== subscribers =================== */
async function pageSubscribers() {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>Subscribers</h1><p>People who joined your email list from the footer form.</p></div><div class="acts"><button class="btn" id="exp">${ic('dl')} Export CSV</button></div></div><div class="bar"><label class="search">${ic('search')}<input id="q" placeholder="Search email"></label><span class="sp"></span><span class="muted sm" id="cnt"></span></div><div id="sl">${loading()}</div>`;
  const { data, error } = await sb.from('subscribers').select('*').order('created_at', { ascending: false });
  if (error) { $('#sl').innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase(), list = data.filter((s) => s.email.includes(q));
    $('#cnt').textContent = `${data.filter((s) => s.status === 'active').length} active`;
    $('#sl').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Email</th><th>Status</th><th class="hm">Joined</th><th></th></tr></thead><tbody>${list.map((s) => `<tr data-id="${s.id}"><td class="t">${esc(s.email)}</td><td><span class="badge b-${s.status}">${s.status}</span></td><td class="hm muted sm">${fmtDT(s.created_at)}</td><td class="acts"><button class="btn sm" data-tg>${s.status === 'active' ? 'Unsubscribe' : 'Re-activate'}</button><button class="btn ic ghost" data-del>${ic('trash')}</button></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No subscribers yet.</div>';
  };
  $('#q').oninput = draw;
  $('#exp').onclick = () => csv(data.filter((s) => s.status === 'active'), [['email', 'Email'], ['created_at', 'Joined']], 'softgenie-subscribers.csv');
  $('#sl').onclick = async (e) => {
    const tr = e.target.closest('tr[data-id]'); if (!tr) return; const s = data.find((x) => x.id === tr.dataset.id);
    if (e.target.closest('[data-tg]')) { const ns = s.status === 'active' ? 'unsubscribed' : 'active'; const { error } = await sb.from('subscribers').update({ status: ns }).eq('id', s.id); if (error) toast(errMsg(error), 'err'); else { s.status = ns; draw(); } }
    if (e.target.closest('[data-del]') && (await confirmBox('Delete subscriber?', `${s.email} will be removed permanently.`))) { const { error } = await sb.from('subscribers').delete().eq('id', s.id); if (error) toast(errMsg(error), 'err'); else { data.splice(data.indexOf(s), 1); draw(); } }
  };
  draw();
}

/* =================== media =================== */
async function pageMedia() {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>Media library</h1><p>Pictures are resized to fast WebP automatically. Videos are kept as they are.</p></div></div><div class="drop-zone" id="dz">${ic('img')}<div><b>Click or drop pictures or videos here</b></div><div class="sm">Pictures: JPG, PNG, WebP, SVG, GIF up to 15 MB · Videos: MP4 or WebM up to 50 MB</div></div><div style="height:16px"></div><div id="ml">${loading()}</div>`;
  const load = async () => {
    const { data, error } = await sb.storage.from('media').list('uploads', { limit: 1000, sortBy: { column: 'created_at', order: 'desc' } });
    if (error) { $('#ml').innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
    const files = (data || []).filter((f) => f.id);
    $('#ml').innerHTML = files.length ? `<div class="media-grid">${files.map((f) => { const url = sb.storage.from('media').getPublicUrl('uploads/' + f.name).data.publicUrl; const kb = Math.round((f.metadata?.size || 0) / 1024); return `<div class="mi">${isVideo(url) ? `<video src="${esc(url)}" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause()"></video>` : `<img src="${esc(url)}" alt="" loading="lazy">`}<div class="mm"><span title="${esc(f.name)}">${isVideo(url) ? '▶ ' : ''}${kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb + ' KB'}</span><span><button class="btn ic ghost sm" data-copy="${esc(url)}" title="Copy link">${ic('copy')}</button><button class="btn ic ghost sm" data-del="${esc(f.name)}" title="Delete">${ic('trash')}</button></span></div></div>`; }).join('')}</div>` : '<div class="empty">No pictures yet.</div>';
  };
  const up = async (files) => { for (const f of files) { try { await uploadImage(f); toast(`Uploaded ${f.name}`, 'ok'); } catch (err) { toast(`${f.name}: ${errMsg(err)}`, 'err'); } } load(); };
  const dz = $('#dz');
  dz.onclick = async () => up(await pickFile('image/*,video/mp4,video/webm', true));
  dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('on'); }; dz.ondragleave = () => dz.classList.remove('on');
  dz.ondrop = (e) => { e.preventDefault(); dz.classList.remove('on'); up([...e.dataTransfer.files].filter((f) => /^(image|video)\//.test(f.type))); };
  $('#ml').onclick = async (e) => {
    const c = e.target.closest('[data-copy]'); if (c) { await navigator.clipboard.writeText(c.dataset.copy); toast('Link copied', 'ok'); return; }
    const del = e.target.closest('[data-del]');
    if (del && (await confirmBox('Delete picture?', 'Pages that use this picture will show an empty space. This cannot be undone.'))) { const { error } = await sb.storage.from('media').remove(['uploads/' + del.dataset.del]); if (error) toast(errMsg(error), 'err'); else { toast('Deleted', 'ok'); load(); } }
  };
  load();
}

/* =================== settings =================== */
const SETTINGS = [
  ['General', [{ k: 'site_name', label: 'Business name' }, { k: 'tagline', label: 'Tagline' }, { k: 'footer_bio', label: 'Footer text', type: 'textarea', rows: 2, full: 1 }, { k: 'announcement', label: 'Top-bar announcement', full: 1, help: 'Short message in the blue top bar. Leave empty to hide.' }, { k: 'whatsapp_message', label: 'WhatsApp starting message', full: 1 }]],
  ['Home page — top section', [{ k: 'hero_badge', label: 'Small badge text', full: 1 }, { k: 'hero_title', label: 'Headline (dark part)' }, { k: 'hero_highlight', label: 'Headline (blue part)' }, { k: 'hero_text', label: 'Paragraph', type: 'textarea', rows: 3, full: 1 }, { k: 'hero_cta', label: 'Main button' }, { k: 'hero_cta2', label: 'Second button' }, { k: 'hero_facts', label: 'Three quick facts', type: 'facts', full: 1 }]],
  ['Theme & look', [{ k: 'theme', label: 'Website theme', type: 'theme', full: 1 }, { k: 'slide_seconds', label: 'Seconds per hero slide', type: 'number', min: 3, maxv: 20 }, { k: 'show_stats', label: 'Show the live number cards', type: 'bool' }]],
  ['Banners & pictures', [{ k: 'hero_media', label: 'Home page banner (right side of the top section)', type: 'media', full: 1, help: 'Leave empty to keep the animated “building your product” panel.' }, { k: 'services_banner', label: 'Services page banner', type: 'media', full: 1 }, { k: 'blog_banner', label: 'Blog page banner', type: 'media', full: 1 }, { k: 'og_image', label: 'Picture shown when the site is shared (WhatsApp, LinkedIn…) — 1200×630', type: 'image', full: 1 }]],
  ['Home page film', [{ k: 'hero_film', label: 'Play the film behind the top of the home page (once, then the normal top section returns)', type: 'bool', full: 1 }, { k: 'show_film', label: 'Show the film section lower on the home page', type: 'bool' }, { k: 'film_title', label: 'Heading', ph: 'Your idea, granted.' }, { k: 'film_text', label: 'Text under the heading', type: 'textarea', rows: 2, full: 1 }, { k: 'film_url', label: 'Film (MP4, up to 50 MB) — leave empty for the Softgenie genie film', type: 'media', full: 1 }, { k: 'film_poster', label: 'Cover picture shown before it plays (optional)', type: 'image', full: 1 }]],
  ['Offers & ads', [{ k: 'offers_title', label: 'Heading above the offer cards', ph: 'Offers running now' }, { k: 'show_offers', label: 'Show offers on the website', type: 'bool' }]],
  ['Built-for strip', [{ k: 'industries_title', label: 'Heading', ph: 'Built for growing businesses' }, { k: 'industries_speed', label: 'Scroll time (seconds — lower is faster)', type: 'number', min: 10, maxv: 120 }, { k: 'show_industries', label: 'Show the strip', type: 'bool' }]],
  ['Contact section', [{ k: 'cta_title', label: 'Heading', full: 1 }, { k: 'cta_text', label: 'Text', type: 'textarea', rows: 2, full: 1 }]],
  ['Show or hide sections', [{ k: 'show_prices', label: 'Packages & prices', type: 'bool' }, { k: 'show_demos', label: 'Live demos', type: 'bool' }, { k: 'show_testimonials', label: 'Testimonials', type: 'bool' }, { k: 'show_blog', label: 'Latest blog posts', type: 'bool' }, { k: 'price_note', label: 'Note under prices', type: 'textarea', rows: 2, full: 1 }]],
  ['Google & tracking', [{ k: 'seo_title', label: 'Home page Google title', max: 60, full: 1 }, { k: 'seo_description', label: 'Home page Google description', type: 'textarea', rows: 2, max: 160, full: 1 }, { k: 'ga4_id', label: 'Google Analytics ID (optional)', ph: 'G-XXXXXXX', help: 'Your own visitor dashboard works without it.' }]],
];
async function pageSettings() {
  const box = $('#content');
  if (!isManager()) { box.innerHTML = '<div class="empty">Only owners and admins can change settings.</div>'; return; }
  box.innerHTML = loading();
  const { data, error } = await sb.from('settings').select('*');
  if (error) { box.innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  const v = Object.fromEntries(data.map((r) => [r.key, r.value]));
  box.innerHTML = `<div class="ph"><div><h1>Website settings</h1><p>Changes go live on the website as soon as you save.</p></div><div class="acts"><a class="btn" href="/" target="_blank">${ic('ext')} View site</a><button class="btn pri" id="saveSet">Save settings</button></div></div>
  <form id="sf" onsubmit="return false" style="display:grid;gap:16px">${SETTINGS.map(([t, fs]) => `<div class="card"><h2>${esc(t)}</h2><div class="grid2">${fs.map((f) => (f.type === 'facts' ? factsHtml(f, v[f.k] || []) : fieldHtml(f, v[f.k]))).join('')}</div></div>`).join('')}
  <div class="card"><h2>Colours &amp; patterns</h2><p class="muted">Pick your own colours, one colour or two-colour split, and several patterns per page in the <a href="#/design" style="color:var(--blue);font-weight:600">Design studio</a>.</p></div><div class="card"><h2>Contacts, phones &amp; emails</h2><p class="muted">Managed in <a href="#/c/contacts" style="color:var(--blue);font-weight:600">Contacts &amp; social</a> — add as many as you need and pick where each shows.</p></div></form>`;
  const sf = $('#sf'); bindFields(sf);
  sf.addEventListener('click', (e) => { if (e.target.closest('[data-addfact]')) { $('.facts-ed', sf).insertAdjacentHTML('beforeend', factRow({})); } if (e.target.closest('[data-delfact]')) e.target.closest('.fr').remove(); });
  $('#saveSet').onclick = async () => {
    const all = SETTINGS.flatMap(([, fs]) => fs);
    const o = readFields(sf, all.filter((f) => f.type !== 'facts'));
    o.hero_facts = $$('.fr', sf).map((r) => ({ value: $('[data-fv]', r).value.trim(), label: $('[data-fl]', r).value.trim() })).filter((x) => x.value || x.label);
    const rows = Object.entries(o).map(([key, value]) => ({ key, value, is_public: true }));
    const { error } = await sb.from('settings').upsert(rows);
    if (error) toast(errMsg(error), 'err'); else toast('Settings saved — live now', 'ok');
  };
}
const factRow = (f) => `<div class="fr"><input class="in" data-fv value="${esc(f.value || '')}" placeholder="3–5 days"><input class="in" data-fl value="${esc(f.label || '')}" placeholder="Portfolio sites live"><button type="button" class="btn ic ghost" data-delfact aria-label="Remove">${ic('close')}</button></div>`;
const factsHtml = (f, list) => `<div class="fld" style="grid-column:1/-1"><span>${esc(f.label)}</span><div class="facts-ed">${list.map(factRow).join('')}</div><button type="button" class="btn sm" data-addfact>${ic('plus')} Add fact</button></div>`;

/* =================== design studio (colours + patterns per page) =================== */
const DZ_COLORS = [['left', 'Left half / main colour', '#0f5257'], ['right', 'Right half', '#7a3412'], ['accent', 'Buttons & highlights', '#f99a2c'], ['seamA', 'Seam line (light)', '#ffc27a'], ['seamB', 'Seam line (deep)', '#e2560b'], ['pattern', 'Pattern lines', '#f6a04d'], ['canvas', 'Page background', '#f3eee7']];
const DZ_TABS = [['all', 'All pages'], ['home', 'Home'], ['services', 'Services list'], ['service', 'Each service'], ['blog', 'Blog list'], ['post', 'Each article'], ['page', 'Policy pages']];
const dzGet = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const dzSet = (o, p, v) => { const ks = p.split('.'); let a = o; ks.slice(0, -1).forEach((k, i) => { if (a[k] == null) a[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[k]; }); a[ks.at(-1)] = v; };

async function pageDesign() {
  const box = $('#content');
  if (!isManager()) { box.innerHTML = '<div class="empty">Only owners and admins can change the design.</div>'; return; }
  box.innerHTML = loading();
  const D = await import('/assets/js/design.js');
  const { data, error } = await sb.from('settings').select('key,value').in('key', ['design', 'theme']);
  if (error) { box.innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  const got = Object.fromEntries(data.map((r) => [r.key, r.value]));
  let ds = structuredClone(got.design && typeof got.design === 'object' ? got.design : {}); ds.colors ||= {}; ds.pages ||= {}; ds.custom ||= [];
  let saved = JSON.stringify(ds), tab = 'all';
  const dirty = () => JSON.stringify(ds) !== saved;

  const patOpts = (v) => `<optgroup label="Patterns">${Object.entries(D.SHAPES).map(([k, s]) => `<option value="${k}"${v === k ? ' selected' : ''}>${esc(s[0])}</option>`).join('')}</optgroup>${ds.custom.length ? `<optgroup label="Your patterns">${ds.custom.map((c) => `<option value="${esc(c.id)}"${v === c.id ? ' selected' : ''}>${esc(c.name || 'My pattern')}</option>`).join('')}</optgroup>` : ''}`;
  const swatch = (L, bg = '#5a240b') => { const p = D.patternUrl(L, ds.custom, ds.colors.pattern || '#f6a04d'); return `<i class="dz-sw" style="${esc(`background:${p ? (p.image ? `${p.url} 0 0/${Math.round(p.tile / 2)}px auto repeat,` : `${p.url} 0 0/100% 100% no-repeat,`) : ''}${bg}`)}"></i>`; };
  const range = (path, label, min, max, def, unit = '%') => { const v = dzGet(ds, path) ?? def; return `<label class="dz-r"><span>${label} <b data-out="${path}">${v}${unit}</b></span><input type="range" min="${min}" max="${max}" value="${v}" data-p="${path}" data-num></label>`; };
  const colorIn = (path, def, auto = true) => { const v = dzGet(ds, path) || ''; return `<span class="dz-c"><input type="color" value="${esc(v || def)}" data-p="${path}" aria-label="Colour"><input class="in" value="${esc(v)}" placeholder="${auto ? 'theme' : def}" data-p="${path}" data-hex maxlength="7"></span>`; };
  const layerRow = (base, i, L, kind = 'layer') => `<div class="dz-layer">
      ${swatch(L)}
      <label class="fld"><span>${kind === 'layer' ? (i === 0 ? 'Pattern (moves)' : 'Pattern') : 'Pattern'}</span><select class="sel" data-p="${base}.key" data-re>${patOpts(L.key)}</select></label>
      ${kind === 'layer' ? `<label class="fld"><span>Where</span><select class="sel" data-p="${base}.side" data-re>${[['right', 'Right half'], ['left', 'Left half'], ['full', 'Whole banner']].map(([v, l]) => `<option value="${v}"${(L.side || 'right') === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
      <label class="fld"><span>Colour</span>${colorIn(base + '.color', ds.colors.pattern || '#f6a04d')}</label>
      <div class="dz-rs">${range(base + '.strength', 'Strength', 10, 300, 100)}${range(base + '.size', 'Size', 25, 400, 100)}${range(base + '.angle', 'Angle', 0, 180, 0, '°')}</div>
      ${kind === 'layer' ? `<button type="button" class="btn ic ghost" data-dellayer="${i}" aria-label="Remove pattern">${ic('close')}</button>` : ''}
    </div>`;

  const pageCard = () => {
    const P = ds.pages[tab] || {}; const def = D.DEFAULT_PAGE[tab === 'all' ? 'services' : tab] || D.DEFAULT_PAGE.page;
    const on = !!P.on, style = P.style || def.style;
    const layers = P.layers?.length ? P.layers : def.layers.map((l) => ({ ...l }));
    const base = `pages.${tab}`;
    return `<div class="dz-top"><label class="sw"><input type="checkbox" data-p="${base}.on" data-bool data-re${on ? ' checked' : ''}><i></i>${tab === 'all' ? 'Use this design on every page (pages with their own design keep theirs)' : 'Give this page its own design'}</label>${on ? `<button type="button" class="btn sm" data-resetpage>Back to the built-in look</button>` : ''}</div>
    ${on ? `<div class="dz-grid">
      <div class="fld"><span>Style</span><div class="seg" role="radiogroup">${[['split', 'Two colours, split'], ['solid', 'One colour'], ['blend', 'Two colours, blended']].map(([v, l]) => `<button type="button" role="radio" aria-checked="${style === v}" class="${style === v ? 'on' : ''}" data-style="${v}">${l}</button>`).join('')}</div></div>
      ${style === 'split' ? range(base + '.seam', 'Where the colours meet', 25, 85, P.seam ?? def.seam) : ''}
      <label class="fld"><span>Pattern motion</span><select class="sel" data-p="${base}.motion">${[['down', 'Slow drift down'], ['up', 'Slow drift up'], ['breathe', 'Gentle glow'], ['still', 'Still']].map(([v, l]) => `<option value="${v}"${(P.motion || def.motion) === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    </div>
    <h3 class="dz-h">Banner patterns <small>Layer up to 4. The first one moves; the rest stay still.</small></h3>
    <div class="dz-layers">${layers.map((L, i) => layerRow(`${base}.layers.${i}`, i, L)).join('')}</div>
    ${layers.length < 4 ? `<button type="button" class="btn sm" data-addlayer>${ic('plus')} Add pattern layer</button>` : ''}
    <h3 class="dz-h">Wide bands <small>Coloured sections lower on the page.</small></h3>${layerRow(`${base}.band`, 0, P.band || def.band, 'band')}
    <h3 class="dz-h">Call-to-action boxes</h3>${layerRow(`${base}.cta`, 0, P.cta || def.cta, 'cta')}` : `<p class="muted">${tab === 'all' ? 'Off: every page keeps its own built-in pattern.' : 'Off: this page uses the “All pages” design if that is on, otherwise its built-in pattern.'}</p>`}`;
  };

  const customCard = () => `<div class="dz-custom">${ds.custom.map((c, i) => `<div class="dz-layer">
      ${swatch({ key: c.id })}
      <label class="fld"><span>Name</span><input class="in" data-p="custom.${i}.name" value="${esc(c.name || '')}" placeholder="My pattern"></label>
      <label class="fld"><span>Made from</span><select class="sel" data-p="custom.${i}.base" data-re>${Object.entries(D.SHAPES).map(([k, s]) => `<option value="${k}"${c.base === k ? ' selected' : ''}>${esc(s[0])}</option>`).join('')}<option value="image"${c.base === 'image' ? ' selected' : ''}>My own picture (tile)</option></select></label>
      ${c.base === 'image' ? `<div class="fld"><span>Picture</span><button type="button" class="btn sm" data-upl="${i}">${ic('img')} ${c.image ? 'Change picture' : 'Upload picture'}</button></div>` : `<label class="fld"><span>Colour</span>${colorIn(`custom.${i}.color`, ds.colors.pattern || '#f6a04d')}</label>`}
      <div class="dz-rs">${c.base === 'image' ? '' : range(`custom.${i}.strength`, 'Strength', 10, 300, 100) + range(`custom.${i}.angle`, 'Angle', 0, 180, 0, '°')}${range(`custom.${i}.size`, 'Size', 25, 400, 100)}</div>
      <button type="button" class="btn ic ghost" data-delcustom="${i}" aria-label="Delete pattern">${ic('trash')}</button>
    </div>`).join('') || '<p class="muted">No patterns of your own yet.</p>'}
    <button type="button" class="btn sm" data-addcustom>${ic('plus')} Make a pattern</button></div>`;

  const previewHtml = () => {
    const t = tab === 'all' ? 'services' : tab;
    const css = D.designCss(ds).replace(/html\[data-theme\]/g, '.dz-prev').replace(/html \[data-page=/g, '.dz-prev [data-page=');
    return `<style>${css}</style><div data-page="${t}">${t === 'home' ? `<div class="hero-slider dz-ph"><div class="hs-split"></div><b>Rise Beyond Code.</b></div>` : `<div class="page-hero dz-ph"><b>${esc((DZ_TABS.find((x) => x[0] === tab) || [])[1] || '')} title</b></div>`}<div class="band dz-pb"></div><div class="cta-box dz-pc"><b>Ready to build?</b></div></div>`;
  };

  const render = () => {
    box.innerHTML = `<div class="ph"><div><h1>Design studio</h1><p>Colours and patterns for every page. Saved changes go live straight away.</p></div><div class="acts"><a class="btn" href="/" target="_blank">${ic('ext')} View site</a><button class="btn pri" id="dzSave">Save design</button></div></div>
    <div class="dz">
      <div class="dz-main">
        <div class="card"><h2>Colours <small class="muted">Empty = theme colour</small></h2><div class="dz-colors">${DZ_COLORS.map(([k, l, def]) => `<label class="fld"><span>${l}</span>${colorIn('colors.' + k, def)}</label>`).join('')}</div></div>
        <div class="card"><h2>Pages</h2><div class="seg dz-tabs">${DZ_TABS.map(([k, l]) => `<button type="button" class="${tab === k ? 'on' : ''}" data-tab="${k}">${l}${ds.pages[k]?.on ? ' •' : ''}</button>`).join('')}</div><div id="dzPage">${pageCard()}</div></div>
        <div class="card"><h2>Your own patterns <small class="muted">Use them in any page above</small></h2><div id="dzCustom">${customCard()}</div></div>
      </div>
      <aside class="dz-side"><div class="card dz-sticky"><h2>Preview</h2><div class="dz-prev" id="dzPrev">${previewHtml()}</div><p class="muted" style="font-size:12px;margin-top:8px">Banner, band and call-to-action box as they will look on the site.</p></div></aside>
    </div>`;
  };
  const refreshPrev = () => { const p = $('#dzPrev'); if (p) p.innerHTML = previewHtml(); };
  render();

  box.oninput = (e) => {
    const el = e.target.closest('[data-p]'); if (!el) return;
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (el.dataset.num != null) { v = Number(v); const o = box.querySelector(`[data-out="${el.dataset.p}"]`); if (o) o.textContent = v + (el.dataset.p.endsWith('angle') ? '°' : '%'); }
    if (el.dataset.hex != null) { if (v && !/^#[0-9a-f]{6}$/i.test(v)) return; const c = el.previousElementSibling; if (c && v) c.value = v; }
    if (el.type === 'color') { const t = el.nextElementSibling; if (t) t.value = v; }
    // make sure a page being edited carries its starting layers before the first change
    const m = el.dataset.p.match(/^pages\.(\w+)\.(layers|band|cta)/); if (m && !dzGet(ds, `pages.${m[1]}.${m[2]}`)) { const def = D.DEFAULT_PAGE[m[1] === 'all' ? 'services' : m[1]] || D.DEFAULT_PAGE.page; dzSet(ds, `pages.${m[1]}.${m[2]}`, structuredClone(def[m[2]])); }
    dzSet(ds, el.dataset.p, v === '' ? undefined : v);
    if (el.dataset.re != null) { $('#dzPage').innerHTML = pageCard(); $('#dzCustom').innerHTML = customCard(); }
    else { const row = el.closest('.dz-layer'); const sw = row && row.querySelector('.dz-sw'); if (sw) { const path = (el.dataset.p.match(/^(.*\.(?:layers\.\d+|band|cta)|custom\.\d+)/) || [])[1]; const L = path && dzGet(ds, path); if (L) sw.outerHTML = swatch(path.startsWith('custom') ? { key: L.id } : L); } }
    refreshPrev();
  };
  box.onchange = box.oninput;
  box.onclick = async (e) => {
    const t = e.target.closest('button'); if (!t) return;
    const P = () => { ds.pages[tab] ||= {}; const p = ds.pages[tab]; const def = D.DEFAULT_PAGE[tab === 'all' ? 'services' : tab] || D.DEFAULT_PAGE.page; if (!p.layers?.length) p.layers = structuredClone(def.layers); return p; };
    if (t.dataset.tab) { tab = t.dataset.tab; render(); return; }
    if (t.dataset.style) { P().style = t.dataset.style; $('#dzPage').innerHTML = pageCard(); }
    else if (t.hasAttribute('data-addlayer')) { const p = P(); p.layers.push({ key: 'halftone', side: 'full', strength: 80 }); $('#dzPage').innerHTML = pageCard(); }
    else if (t.dataset.dellayer) { const p = P(); p.layers.splice(+t.dataset.dellayer, 1); $('#dzPage').innerHTML = pageCard(); }
    else if (t.hasAttribute('data-resetpage')) { if (await confirmBox('Back to the built-in look?', 'This page loses its own colours and patterns when you save.', 'Reset', false)) { delete ds.pages[tab]; render(); } return; }
    else if (t.hasAttribute('data-addcustom')) { ds.custom.push({ id: 'my-' + Date.now().toString(36), name: 'My pattern ' + (ds.custom.length + 1), base: 'quilt', size: 100, strength: 100 }); $('#dzCustom').innerHTML = customCard(); $('#dzPage').innerHTML = pageCard(); }
    else if (t.dataset.delcustom) { const c = ds.custom[+t.dataset.delcustom]; if (!(await confirmBox('Delete this pattern?', 'Pages using it fall back to their built-in pattern.'))) return; ds.custom.splice(+t.dataset.delcustom, 1); Object.values(ds.pages).forEach((p) => { if (p.layers) p.layers = p.layers.filter((l) => l.key !== c.id); ['band', 'cta'].forEach((k) => { if (p[k]?.key === c.id) delete p[k]; }); }); render(); }
    else if (t.dataset.upl) { const [f] = await pickFile('image/png,image/jpeg,image/webp'); if (!f) return; t.disabled = true; try { ds.custom[+t.dataset.upl].image = await uploadImage(f, 800); toast('Picture added', 'ok'); } catch (err) { toast(errMsg(err), 'err'); } $('#dzCustom').innerHTML = customCard(); $('#dzPage').innerHTML = pageCard(); }
    else if (t.id === 'dzSave') {
      t.disabled = true;
      const clean = JSON.parse(JSON.stringify(ds));
      const { error: err } = await sb.from('settings').upsert([{ key: 'design', value: clean, is_public: true }]);
      t.disabled = false;
      if (err) toast(errMsg(err), 'err'); else { saved = JSON.stringify(ds); toast('Design saved — live now', 'ok'); }
      return;
    } else return;
    refreshPrev();
  };
  pageDesign.dirty = dirty;
}

/* =================== team (staff logins) =================== */
const ROLE_INFO = {
  owner: 'Everything, including other owners',
  admin: 'Everything: leads, content, blog, settings, staff',
  editor: 'Website content, blog and pictures — no leads or settings',
  sales: 'Dashboard and leads only — follow up enquiries',
};
async function staffApi(body) {
  const { data, error } = await sb.functions.invoke('staff-admin', { body });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch {} throw new Error(m); }
  if (data && data.error) throw new Error(data.error);
  return data;
}
function genPassword() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', s = '@#$%&*!', r = crypto.getRandomValues(new Uint32Array(12));
  let p = ''; for (let i = 0; i < 10; i++) p += a[r[i] % a.length];
  return p.slice(0, 5) + s[r[10] % s.length] + p.slice(5) + (r[11] % 10);
}
function credsCard(m, pw) {
  const url = location.origin + '/admin/';
  const msg = `Hi ${m.name || ''}, your Softgenie admin login is ready.\n\nLink: ${url}\nEmail: ${m.email}\nPassword: ${pw}\n\nPlease sign in and change your password from "My account".`;
  const ph = String(m.phone || '').replace(/\D/g, ''), waN = ph.length === 10 ? '91' + ph : ph;
  return `<div class="card" style="border:2px solid var(--green);display:grid;gap:10px">
    <h2 style="margin:0">Login ready for ${esc(m.name || m.email)}</h2>
    <dl class="kv"><dt>Link</dt><dd>${esc(url)}</dd><dt>Email</dt><dd>${esc(m.email)}</dd><dt>Password</dt><dd><code style="font-size:16px;font-weight:700">${esc(pw)}</code></dd></dl>
    <p class="muted sm">This password is shown only now. Share it privately; they can change it in “My account”.</p>
    <div class="quick"><button class="btn" data-copycreds>${ic('copy')} Copy details</button>${waN ? `<a class="btn" style="color:#128c4a" target="_blank" href="https://wa.me/${esc(waN)}?text=${encodeURIComponent(msg)}">${ic('whatsapp')} Send on WhatsApp</a>` : ''}<a class="btn" href="mailto:${esc(m.email)}?subject=${encodeURIComponent('Your Softgenie admin login')}&body=${encodeURIComponent(msg)}">${ic('mail')} Email</a></div>
    <textarea hidden data-msg>${esc(msg)}</textarea></div>`;
}
async function pageTeam() {
  const box = $('#content'); box.innerHTML = loading();
  const mgr = isManager();
  let team = [];
  try {
    if (mgr) team = (await staffApi({ action: 'list' })).team;
    else { const { data } = await sb.from('admins').select('*').order('created_at'); team = data || []; }
  } catch (e) { box.innerHTML = `<div class="empty">${esc(errMsg(e))}<br><span class="sm">If this says the function was not found, the staff-admin function still needs deploying.</span></div>`; return; }
  box.innerHTML = `<div class="ph"><div><h1>Team &amp; staff</h1><p>Create logins for your staff. They can sign in straight away with the password you set.</p></div>${mgr ? `<div class="acts"><button class="btn pri" id="addM">${ic('plus')} Add staff</button></div>` : ''}</div>
  <div class="grid3" style="margin-bottom:16px;grid-template-columns:repeat(4,1fr)">${Object.entries(ROLE_INFO).map(([r, t]) => `<div class="card" style="padding:14px"><span class="badge b-${r}">${r}</span><p class="sm muted" style="margin-top:6px">${esc(t)}</p></div>`).join('')}</div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th class="hm">Email</th><th>Role</th><th>Access</th><th class="hm">Last sign-in</th><th></th></tr></thead><tbody>${team.map((a) => `<tr data-e="${esc(a.email)}"><td class="t">${esc(a.name || '—')}${a.email === ME.email ? ' <span class="muted sm">(you)</span>' : ''}<div class="muted sm">${esc(a.phone || '')}</div></td><td class="hm">${esc(a.email)}</td><td><span class="badge b-${a.role}">${a.role}</span></td><td>${a.active === false ? '<span class="badge b-lost">off</span>' : a.has_login === false ? '<span class="badge b-draft">no login</span>' : '<span class="badge b-active">on</span>'}</td><td class="hm muted sm">${a.last_sign_in_at ? ago(a.last_sign_in_at) : '—'}</td><td class="acts">${mgr && a.email !== ME.email && !(a.role === 'owner' && ME.role !== 'owner') ? `<button class="btn sm" data-pw>New password</button><button class="btn sm" data-tg>${a.active === false ? 'Switch on' : 'Switch off'}</button><button class="btn ic ghost" data-del title="Remove">${ic('trash')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
  if (!mgr) return;
  const roleOpts = (ME.role === 'owner' ? ['sales', 'editor', 'admin', 'owner'] : ['sales', 'editor', 'admin']).map((r) => [r, r[0].toUpperCase() + r.slice(1) + ' — ' + ROLE_INFO[r]]);
  const edit = (a) => {
    const isNew = !a;
    const dr = openDrawer(isNew ? 'Add staff' : 'Edit staff', `<form class="grid2" id="tf" onsubmit="return false">
      ${fieldHtml({ k: 'name', label: 'Full name', req: 1 }, a?.name)}
      ${fieldHtml({ k: 'phone', label: 'Mobile (for WhatsApp)', ph: '+91' }, a?.phone)}
      ${fieldHtml({ k: 'email', label: 'Login email', type: 'email', req: 1, full: 1 }, a?.email)}
      ${fieldHtml({ k: 'role', label: 'Role', type: 'select', opts: roleOpts, full: 1 }, a?.role || 'sales')}
      ${isNew ? `<label class="fld" style="grid-column:1/-1"><span>Password</span><div style="display:flex;gap:6px"><input class="in" name="password" value="${genPassword()}" autocomplete="new-password"><button type="button" class="btn" id="gen">Generate</button></div><small>At least 8 characters. You will see it once more after saving, to share.</small></label>` : ''}
    </form><div id="cr"></div>`, `<span style="flex:1"></span><button class="btn" data-close2>Close</button><button class="btn pri" id="saveM">${isNew ? 'Create login' : 'Save'}</button>`);
    if (!isNew) $('[name=email]', dr).readOnly = true;
    $('[data-close2]', dr).onclick = () => closeDrawer(!drawerDirty);
    const gen = $('#gen', dr); if (gen) gen.onclick = () => { $('[name=password]', dr).value = genPassword(); };
    $('#saveM', dr).onclick = async () => {
      const o = readFields($('#tf', dr), [{ k: 'name' }, { k: 'phone' }, { k: 'email' }, { k: 'role' }, ...(isNew ? [{ k: 'password' }] : [])]);
      o.email = o.email.toLowerCase();
      if (!o.name) return toast('Please add the name', 'err');
      if (!/^\S+@\S+\.\S+$/.test(o.email)) return toast('Enter a valid email', 'err');
      if (isNew && o.password.length < 8) return toast('Password must be at least 8 characters', 'err');
      const btn = $('#saveM', dr); btn.disabled = true;
      try {
        await staffApi({ action: isNew ? 'create' : 'update', ...o });
        drawerDirty = false;
        if (isNew) { $('#tf', dr).hidden = true; btn.hidden = true; $('#cr', dr).innerHTML = credsCard(o, o.password); bindCreds(dr); toast('Login created', 'ok'); }
        else { toast('Saved', 'ok'); closeDrawer(true); }
        pageTeam();
      } catch (e) { toast(errMsg(e), 'err'); }
      btn.disabled = false;
    };
  };
  const bindCreds = (dr) => { const c = $('[data-copycreds]', dr); if (c) c.onclick = async () => { await navigator.clipboard.writeText($('[data-msg]', dr).value); toast('Login details copied', 'ok'); }; };
  $('#addM').onclick = () => edit(null);
  $('tbody', box).onclick = async (e) => {
    const tr = e.target.closest('tr'); if (!tr) return; const a = team.find((x) => x.email === tr.dataset.e);
    try {
      if (e.target.closest('[data-pw]')) {
        const pw = genPassword();
        if (!(await confirmBox('Set a new password?', `${a.name || a.email} will need the new password to sign in. Their old one stops working.`, 'Set new password', false))) return;
        await staffApi({ action: 'set_password', email: a.email, password: pw });
        const dr = openDrawer('New password', credsCard(a, pw)); bindCreds(dr); return;
      }
      if (e.target.closest('[data-tg]')) {
        const on = a.active === false;
        if (!on && !(await confirmBox('Switch off access?', `${a.name || a.email} will be signed out and cannot sign in until you switch them on again.`, 'Switch off'))) return;
        await staffApi({ action: 'set_active', email: a.email, active: on }); toast(on ? 'Access switched on' : 'Access switched off', 'ok'); return pageTeam();
      }
      if (e.target.closest('[data-del]')) {
        if (!(await confirmBox('Remove this person?', `${a.name || a.email} and their login will be deleted. Their past notes and activity stay. This cannot be undone.`, 'Remove'))) return;
        await staffApi({ action: 'remove', email: a.email }); toast('Removed', 'ok'); return pageTeam();
      }
    } catch (err) { toast(errMsg(err), 'err'); return; }
    if (a.email !== ME.email && !(a.role === 'owner' && ME.role !== 'owner')) edit(a);
  };
}

/* =================== my account =================== */
function pageAccount() {
  const box = $('#content');
  box.innerHTML = `<div class="ph"><div><h1>My account</h1><p>Signed in as <b>${esc(ME.email)}</b> · <span class="badge b-${ME.role}">${ME.role}</span></p></div></div>
  <div class="card" style="max-width:520px"><h2>Change password</h2><form id="pwf" style="display:grid;gap:12px" onsubmit="return false">
    <label class="fld"><span>New password</span><input class="in" type="password" name="p1" autocomplete="new-password" minlength="8"></label>
    <label class="fld"><span>Type it again</span><input class="in" type="password" name="p2" autocomplete="new-password" minlength="8"><small>At least 8 characters. Use something you don't use anywhere else.</small></label>
    <button class="btn pri" id="pwb" style="justify-self:start">Update password</button></form></div>`;
  $('#pwb').onclick = async () => {
    const f = $('#pwf'), p1 = f.p1.value, p2 = f.p2.value;
    if (p1.length < 8) return toast('Password must be at least 8 characters', 'err');
    if (p1 !== p2) return toast('The two passwords do not match', 'err');
    const { error } = await sb.auth.updateUser({ password: p1 });
    if (error) toast(errMsg(error), 'err'); else { f.reset(); toast('Password updated', 'ok'); }
  };
}

/* =================== activity =================== */
async function pageActivity() {
  const box = $('#content'); box.innerHTML = loading();
  const { data, error } = await sb.from('activity_log').select('*').order('ts', { ascending: false }).limit(400);
  if (error) { box.innerHTML = `<div class="empty">${esc(errMsg(error))}</div>`; return; }
  const ents = [...new Set(data.map((a) => a.entity))].sort();
  box.innerHTML = `<div class="ph"><div><h1>Activity log</h1><p>Every change made in the admin, and every form sent from the website.</p></div></div><div class="bar"><select class="sel" id="ef" style="width:auto"><option value="">Everything</option>${ents.map((e) => `<option>${esc(e)}</option>`).join('')}</select></div><div id="al"></div>`;
  const verb = { insert: 'added', update: 'changed', delete: 'deleted' };
  const draw = () => { const f = $('#ef').value; const list = data.filter((a) => !f || a.entity === f); $('#al').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead><tbody>${list.map((a) => `<tr style="cursor:default"><td class="muted sm" title="${fmtDT(a.ts)}">${ago(a.ts)}</td><td>${esc(a.actor)}</td><td><span class="badge">${esc(a.entity)}</span> ${verb[a.action] || a.action} <b>${esc(a.detail)}</b></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No activity yet.</div>'; };
  $('#ef').onchange = draw; draw();
}

/* =================== shell, auth & router =================== */
let ME = { email: '', name: '', role: '' };
const isManager = () => ['owner', 'admin'].includes(ME.role);
const canContent = () => ['owner', 'admin', 'editor'].includes(ME.role);
const canLeads = () => ['owner', 'admin', 'sales'].includes(ME.role);
const NAV = () => [
  ['Overview', [['dashboard', 'Dashboard', 'dash'], ...(canLeads() ? [['leads', 'Leads', 'inbox']] : [])]],
  ...(canContent() ? [
    ['Blog', [['posts', 'Posts', 'pen'], ['c/categories', 'Categories', 'tag']]],
    ['Website', [['c/services', 'Services', 'web'], ['c/packages', 'Packages', 'tag'], ['c/slides', 'Hero slider', 'img'], ['c/stats', 'Live numbers', 'chart'], ['c/offers', 'Offers & ads', 'megaphone'], ['c/industries', 'Built-for strip', 'briefcase'], ['c/projects', 'Live demos', 'box'], ['c/testimonials', 'Testimonials', 'quote'], ['c/faqs', 'FAQs', 'help'], ['c/steps', 'Process', 'steps'], ['c/reasons', 'Why us', 'target'], ['c/pages', 'Pages', 'file'], ['media', 'Media', 'img']]],
  ] : []),
  ['Business', [...(canContent() ? [['c/contacts', 'Contacts', 'phone']] : []), ...(isManager() ? [['subscribers', 'Subscribers', 'mail'], ['design', 'Design studio', 'img'], ['settings', 'Settings', 'cog']] : []), ['team', 'Team & staff', 'users'], ['activity', 'Activity', 'act'], ['account', 'My account', 'user']]],
];
const DOM = (r) => ({ dashboard: 'dash', leads: 'leads', 'c/offers': 'subs', posts: 'content', 'c/categories': 'content', 'c/contacts': 'alert', subscribers: 'subs', settings: 'traffic', design: 'site', team: 'team', activity: 'team', account: 'team' }[r] || (r.startsWith('c/') || r === 'media' ? 'site' : 'dash'));
const TITLES = { dashboard: 'Dashboard', leads: 'Leads', posts: 'Blog posts', subscribers: 'Subscribers', media: 'Media', settings: 'Settings', design: 'Design studio', team: 'Team & staff', activity: 'Activity', account: 'My account' };

function shell() {
  d.getElementById('root').innerHTML = `<div class="app">
  <aside class="side" id="side">
    <a class="brand" href="#/dashboard"><img src="/assets/img/emblem-96.png" alt="" width="28" height="30"><img src="/assets/img/wordmark-noin-300.png" alt="softgenie" width="110" height="26" style="height:24px"><span>ADMIN</span></a>
    ${NAV().map(([g, items]) => `<div class="grp">${g}</div>${items.map(([h, l, i]) => `<a class="it" href="#/${h}" data-r="${h}" data-dom="${DOM(h)}">${ic(i)}${l}${h === 'leads' ? '<span class="badge b-new" id="newBadge" hidden></span>' : ''}</a>`).join('')}`).join('')}
    <div class="foot"><a class="it" href="/" target="_blank">${ic('ext')}View website</a><a class="it" href="#" id="signOut">${ic('out')}Sign out</a></div>
  </aside>
  <div class="main">
    <header class="top"><button class="btn ic menu-btn" id="menuBtn" aria-label="Menu">${ic('menu')}</button><span class="ttl" id="ttl"></span><span class="sp"></span>
      <span class="live" title="Visitors on the website in the last 5 minutes"><i></i><b id="liveN">0</b><span class="t">live</span></span>
      <button class="btn ic ghost hide-m" id="notif" title="Desktop alerts for new leads">${ic('bell')}</button>
      <span class="me" title="${esc(ME.email)}"><b>${esc((ME.name || ME.email)[0].toUpperCase())}</b><span class="hide-m">${esc(ME.name || ME.email)}</span><span class="badge b-${ME.role}">${ME.role}</span></span>
    </header>
    <main class="content" id="content"></main>
  </div></div>`;
  $('#signOut').onclick = async (e) => { e.preventDefault(); await sb.auth.signOut(); location.hash = ''; location.reload(); };
  $('#menuBtn').onclick = () => { d.body.classList.toggle('nav-open'); if (d.body.classList.contains('nav-open')) { const s = scrim(() => { d.body.classList.remove('nav-open'); s.remove(); }); s.style.zIndex = 94; $('#side').addEventListener('click', (e) => { if (e.target.closest('a')) { d.body.classList.remove('nav-open'); s.remove(); } }, { once: true }); } };
  $('#notif').onclick = async () => { if (!('Notification' in window)) return toast('This browser has no desktop alerts', 'err'); const p = await Notification.requestPermission(); toast(p === 'granted' ? 'Desktop alerts on for new leads' : 'Alerts blocked in browser settings', p === 'granted' ? 'ok' : 'err'); };
  addEventListener('hashchange', router);
  router();
  liveLoop();
  if (canLeads()) realtime();
}
function route() { const h = location.hash.replace(/^#\/?/, ''); const [path, q] = h.split('?'); const parts = path.split('/').filter(Boolean); return { p: parts[0] || 'dashboard', a: parts[1], qs: new URLSearchParams(q || '') }; }
async function router() {
  if (postDirty && !(await confirmBox('Leave without saving?', 'Your post has unsaved changes.', 'Leave'))) { history.back(); return; }
  postDirty = false; closeDrawer(true);
  { const c = $('#content'); if (c) c.oninput = c.onchange = c.onclick = null; }
  const { p, a, qs } = route();
  const key = p === 'c' ? 'c/' + a : p;
  const dom = DOM(key);
  $('#content').dataset.dom = dom; d.body.dataset.dom = dom;
  $$('.side .it').forEach((x) => x.classList.toggle('on', x.dataset.r === key || (p === 'posts' && x.dataset.r === 'posts')));
  $('#ttl').textContent = p === 'c' ? COL[a]?.title || '' : TITLES[p] || '';
  d.title = ($('#ttl').textContent || 'Admin') + ' · Softgenie Admin';
  scrollTo(0, 0);
  try {
    if (p === 'dashboard') return pageDashboard();
    if (p === 'leads' && canLeads()) return pageLeads(a, qs);
    if (p === 'posts' && canContent()) return a ? pagePostEdit(a) : pagePosts();
    if (p === 'c' && COL[a] && canContent()) return pageCollection(a);
    if (p === 'subscribers' && isManager()) return pageSubscribers();
    if (p === 'media' && canContent()) return pageMedia();
    if (p === 'settings' && isManager()) return pageSettings();
    if (p === 'design' && isManager()) return pageDesign();
    if (p === 'team') return pageTeam();
    if (p === 'activity') return pageActivity();
    if (p === 'account') return pageAccount();
    location.hash = '#/dashboard';
  } catch (err) { $('#content').innerHTML = `<div class="empty">${esc(errMsg(err))}</div>`; }
}
async function liveLoop() {
  const tick = async () => { if (d.hidden) return; const { data } = await sb.rpc('admin_stats', { p_days: 1 }); if (data) { setLive(data.live); const b = $('#newBadge'); if (b) { b.textContent = data.leads_new; b.hidden = !data.leads_new; } } };
  tick(); setInterval(tick, 60000);
}
function realtime() {
  sb.channel('leads-live').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, (pl) => {
    const l = pl.new; if (l.source_page === 'admin') return;
    toast(`New lead: ${l.name} — ${l.service || 'enquiry'}`, 'lead', () => (location.hash = '#/leads/' + l.id));
    if ('Notification' in window && Notification.permission === 'granted' && d.hidden) new Notification('New Softgenie lead', { body: `${l.name} · ${l.service || ''}`, icon: '/assets/apple-touch-icon.png' });
    const b = $('#newBadge'); if (b) { b.textContent = (+b.textContent || 0) + 1; b.hidden = false; }
    const r = route(); if (r.p === 'leads' && pageLeads.reload) pageLeads.reload(); if (r.p === 'dashboard') drawDash(true);
  }).subscribe();
}

/* ---------- auth screens ---------- */
function authScreen(mode = 'login', note = '') {
  const t = { login: ['Sign in', 'Welcome back. Sign in to manage your website.'], signup: ['Create account', 'For invited team members only. Use the email the owner added.'], forgot: ['Reset password', 'We will email you a link to set a new password.'], reset: ['Set a new password', 'Choose a strong password you have not used elsewhere.'] }[mode];
  d.getElementById('root').innerHTML = `<div class="auth"><div class="auth-card">
    <div class="logo"><img src="/assets/img/emblem-96.png" alt="" width="32" height="34"><img src="/assets/img/wordmark-noin-300.png" alt="softgenie" width="120" height="28"></div>
    <h1>${t[0]}</h1><p class="muted">${t[1]}</p>
    ${note ? `<div class="card" style="margin-bottom:14px;background:var(--blue-3);border-color:transparent;color:var(--blue);font-weight:600">${esc(note)}</div>` : ''}
    <form id="af" novalidate>
      ${mode !== 'reset' ? `<label class="fld"><span>Email</span><input class="in" name="email" type="email" autocomplete="email" required></label>` : ''}
      ${mode === 'login' || mode === 'signup' || mode === 'reset' ? `<label class="fld"><span>${mode === 'login' ? 'Password' : 'New password'}</span><input class="in" name="password" type="password" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" required minlength="8"><small>${mode === 'login' ? '' : 'At least 8 characters'}</small></label>` : ''}
      <button class="btn pri" style="min-height:46px">${t[0]}</button>
      <div class="form-err" id="ae" style="color:var(--red);font-weight:600;font-size:13.5px"></div>
    </form>
    <div class="auth-links">${mode === 'login' ? '<a data-m="forgot">Forgot password?</a><a data-m="signup">Create account</a>' : '<a data-m="login">← Back to sign in</a>'}</div>
  </div></div>`;
  $$('[data-m]').forEach((a) => (a.onclick = () => authScreen(a.dataset.m)));
  $('#af').onsubmit = async (e) => {
    e.preventDefault(); const f = e.target, err = $('#ae'); err.textContent = '';
    const email = f.email?.value.trim().toLowerCase(), pw = f.password?.value;
    const btn = $('button', f); btn.disabled = true;
    try {
      if (mode === 'login') { const { error } = await sb.auth.signInWithPassword({ email, password: pw }); if (error) throw error; return start(); }
      if (mode === 'signup') { if ((pw || '').length < 8) throw new Error('Password must be at least 8 characters'); const { data, error } = await sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: location.origin + '/admin/' } }); if (error) throw error; if (data.session) return start(); return authScreen('login', 'Check your inbox and click the confirmation link, then sign in.'); }
      if (mode === 'forgot') { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/admin/' }); if (error) throw error; return authScreen('login', 'If that email has an account, a reset link is on its way.'); }
      if (mode === 'reset') { if ((pw || '').length < 8) throw new Error('Password must be at least 8 characters'); const { error } = await sb.auth.updateUser({ password: pw }); if (error) throw error; toast('Password updated', 'ok'); return start(); }
    } catch (x) { err.textContent = errMsg(x) === 'Invalid login credentials' ? 'Wrong email or password.' : errMsg(x); }
    btn.disabled = false;
  };
}
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return authScreen('login');
  const { data: role } = await sb.rpc('admin_role');
  if (!role) {
    d.getElementById('root').innerHTML = `<div class="auth"><div class="auth-card"><h1>No access yet</h1><p class="muted">You are signed in as <b>${esc(session.user.email)}</b>, but this email is not on the team list. Ask the owner to add it in Team, then sign in again.</p><button class="btn pri" id="so">Sign out</button></div></div>`;
    $('#so').onclick = async () => { await sb.auth.signOut(); authScreen('login'); };
    return;
  }
  const { data: me } = await sb.from('admins').select('name,role').ilike('email', session.user.email).maybeSingle();
  ME = { email: session.user.email, name: me?.name || '', role };
  shell();
}
sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') authScreen('reset'); });
if (/type=recovery/.test(location.hash)) authScreen('reset'); else start();
