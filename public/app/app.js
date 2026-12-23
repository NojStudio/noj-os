// No'j OS · app del equipo (sin framework, sin build)
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = {
  home: '<path d="M3 12l9-8 9 8M5 10v10h14V10"/>', inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>', grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pano: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M9 6v12M15 6v12"/>',
  left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
  save: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="1"/><path d="M12 4v4M9 13v2M15 13v2M2 14h2M20 14h2"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  copyi: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
  type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  up: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const REEL = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm6 6v7l6-3.5z"/></svg>';
const CARR = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM3 7h2v12h12v2H4a1 1 0 0 1-1-1z"/></svg>';
const ST = { borrador: 'Borrador', prod: 'En producción', lista: 'Lista', aprob: 'En aprobación', ok: 'Aprobada', cambio: 'Cambio pedido', pub: 'Publicada' };
const KIND = { foto: 'Foto', carr: 'Carrusel', reel: 'Reel', historia: 'Historia' };
const isH = (x) => x && x.kind === 'historia';
// Código visible: P# para publicaciones del feed, H# para historias (numeradas aparte, en orden de creación).
const code = (x) => { if (!isH(x)) return 'P' + String(x.number).padStart(2, '0'); const hs = (app.posts || []).filter(isH).sort((a, b) => a.number - b.number); const i = hs.findIndex((h) => h.id === x.id); return 'H' + String(i >= 0 ? i + 1 : '?').padStart(2, '0'); };
const HTYPE = { diseno: 'Diseño', material: 'Solo material' };
// Diseño: piezas sueltas que no son publicación (flyers, cartas, tarjetas). Todas miden 1080 de ancho; cambia el alto.
// Las impresas se descargan en alta (sc = escala) y llevan medida de papel para el PDF.
const FMT = {
  '4:5': { l: 'Post · 4:5', h: 1350 }, '1:1': { l: 'Cuadrado · 1:1', h: 1080 }, '9:16': { l: 'Historia · 9:16', h: 1920 },
  carta: { l: 'Carta · 21.6 × 27.9 cm', h: 1398, paper: '8.5in 11in', sc: 2.5 },
  media: { l: 'Media carta · 14 × 21.6 cm', h: 1669, paper: '5.5in 8.5in', sc: 2 },
  a4: { l: 'A4 · 21 × 29.7 cm', h: 1527, paper: '210mm 297mm', sc: 2.5 },
  a5: { l: 'A5 · 14.8 × 21 cm', h: 1527, paper: '148mm 210mm', sc: 1.8 },
  tarjeta: { l: 'Tarjeta · 10 × 15 cm', h: 1620, paper: '4in 6in', sc: 1.5 },
};
const D_KIND = { flyer: 'Flyer', carta: 'Carta o menú', tarjeta: 'Tarjeta', invitacion: 'Invitación', cartel: 'Cartel', otro: 'Otro' };
const D_ST = { borrador: 'Borrador', revision: 'En revisión', lista: 'Lista', entregada: 'Entregada' };
const D_STC = { borrador: 'var(--borrador)', revision: 'var(--aprob)', lista: 'var(--lista)', entregada: 'var(--ok)' };
const weekOf = (s0) => { const dd = D(s0), dow = (dd.getUTCDay() + 6) % 7, st = add(s0, -dow); return { start: st, end: add(st, 6) }; };
const TASK_ST = { pendiente: 'Pendiente', en_proceso: 'En proceso', en_espera: 'En espera', terminado: 'Terminado · sin enviar', cerrado: 'Cerrado' };
const stc = (s) => `var(--${s})`;

// ---------- fechas ----------
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESL = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const S = (d) => d.toISOString().slice(0, 10);
const add = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return S(d); };
const lastDay = (s) => { const d = D(s); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); };
const today = () => new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10); // CDMX
const label = (s) => { const d = D(s); return d.getUTCDate() + ' ' + MES[d.getUTCMonth()]; };
function period(type, anchor) {
  const d = D(anchor), y = d.getUTCFullYear(), m = d.getUTCMonth(), day = d.getUTCDate();
  const pad = (n) => String(n).padStart(2, '0'), ym = `${y}-${pad(m + 1)}`;
  if (type === 'semana') { const dow = (d.getUTCDay() + 6) % 7; const start = add(anchor, -dow); return { start, end: add(start, 6) }; }
  if (type === 'mes') return { start: `${ym}-01`, end: `${ym}-${pad(lastDay(anchor))}` };
  return day <= 15 ? { start: `${ym}-01`, end: `${ym}-15` } : { start: `${ym}-16`, end: `${ym}-${pad(lastDay(anchor))}` };
}
const periodLabel = (type, p) => type === 'mes' ? MESL[D(p.start).getUTCMonth()] + ' ' + D(p.start).getUTCFullYear() : `${label(p.start)} – ${label(p.end)}`;

// ---------- api ----------
async function api(path, opts = {}) {
  const o = { ...opts, headers: { ...(opts.headers || {}) } };
  if (o.body && !(o.body instanceof FormData)) { o.headers['content-type'] = 'application/json'; o.body = JSON.stringify(o.body); }
  const r = await fetch('/api/team' + path, o);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Error ' + r.status);
  return data;
}
function askConfirm({ title, text, ok = 'Sí, borrar' }) {
  return new Promise((res) => {
    const el = document.createElement('div'); el.className = 'cscrim';
    el.innerHTML = `<div class="confirm" role="alertdialog" aria-modal="true" aria-labelledby="cft"><span class="ci" style="background:color-mix(in srgb,var(--cambio) 14%,transparent);color:var(--cambio)">${ic('trash')}</span><h3 id="cft">${esc(title)}</h3><p>${esc(text)}</p><div class="row"><button class="btn" data-c="0">Cancelar</button><button class="btn red" data-c="1">${esc(ok)}</button></div></div>`;
    const done = (v) => { el.remove(); document.removeEventListener('keydown', key, true); res(v); };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); done(false); } };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) done(b.dataset.c === '1'); else if (e.target === el) done(false); });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(el); el.querySelector('[data-c="0"]').focus();
  });
}
const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); };
// Aviso que se queda mientras dura un proceso largo (comprimir y subir).
const progress = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); };
// ---------- copias ligeras para el preview del cliente ----------
const PV = () => import('/app/preview.js');
const MAX_UP = 95 * 1024 * 1024;
const mediaSrc = (m) => m.preview || m.url;
// Miniatura ligera: la portada si existe, si no el preview.
const thumb = (m, lazy) => m.video
  ? (m.poster ? `<img src="${esc(m.poster)}" alt=""${lazy ? ' loading="lazy"' : ''}>` : `<video src="${esc(mediaSrc(m))}#t=0.5" muted playsinline preload="metadata"></video>`)
  : `<img src="${esc(mediaSrc(m))}" alt=""${lazy ? ' loading="lazy"' : ''}>`;
const needsPreview = (m) => m.state !== 'ok' && !m.preview && !String(m.url || '').startsWith('/media/seed/') && (m.video || (m.size || 0) > 3 * 1024 * 1024);
const mb = (n) => (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + ' MB';
async function uploadWithPreview(pid, files) {
  const { makePreview } = await PV();
  let det = null, pend = 0;
  for (let i = 0; i < files.length; i++) {
    const f = files[i], tag = files.length > 1 ? ` ${i + 1}/${files.length}` : '';
    progress(`Optimizando${tag}…`);
    const r = await makePreview(f, (x) => progress(`Optimizando${tag} · ${Math.round(x * 100)}%`));
    const fd = new FormData();
    if (f.size > MAX_UP) {
      // El original no cabe en el OS: se sube la copia ligera como archivo principal.
      if (!r.preview) throw new Error(`${f.name} pesa ${mb(f.size)} y este navegador no pudo comprimirlo. Exporta una versión más ligera.`);
      fd.append('file', r.preview); fd.append('preview_state', 'ok');
    } else {
      fd.append('file', f); fd.append('preview_state', r.state);
      if (r.preview) fd.append('preview', r.preview);
    }
    if (r.poster) fd.append('poster', r.poster);
    if (r.state === 'pending') pend++;
    progress(`Subiendo${tag}…`);
    det = await api('/posts/' + pid + '/media', { method: 'POST', body: fd });
  }
  return { det, pend };
}
async function optimizeMedia(list) {
  const { makePreview } = await PV();
  let det = null, fails = 0;
  for (let i = 0; i < list.length; i++) {
    const m = list[i], tag = list.length > 1 ? ` ${i + 1}/${list.length}` : '';
    progress(`Descargando original${tag}…`);
    const blob = await (await fetch(m.url)).blob();
    const f = new File([blob], m.url.split('/').pop(), { type: m.mime || blob.type });
    const r = await makePreview(f, (x) => progress(`Optimizando${tag} · ${Math.round(x * 100)}%`));
    if (r.state === 'pending') fails++;
    const fd = new FormData(); fd.append('preview_state', r.state);
    if (r.preview) fd.append('preview', r.preview);
    if (r.poster) fd.append('poster', r.poster);
    progress(`Guardando${tag}…`);
    det = await api('/media/' + m.id + '/preview', { method: 'POST', body: fd });
  }
  return { det, fails };
}
const avatar = (m, size = 28) => m ? `<span class="avs" title="${esc(m.name)}" style="width:${size}px;height:${size}px;background:color-mix(in srgb, ${m.color} 28%, var(--panel));color:color-mix(in srgb, ${m.color} 45%, var(--ink))">${esc(m.initials)}</span>` : '';

// ---------- estado ----------
const app = { pview: (() => { try { return localStorage.getItem('nojos_pview') || 'cal'; } catch { return 'cal'; } })(), psort: 'num', pfilter: 'todas', me: null, view: null, client: null, posts: [], sel: null, detail: null, per: { type: 'quincena', anchor: null }, clean: false, ptab: 'contenido', ctab: 'parrilla', tasks: [], requests: [], ai: null, reply: null, nudge: null, agents: [], agentsOn: {} };
const setTheme = (t) => { document.documentElement.dataset.theme = t; try { localStorage.setItem('nojos_theme', t); } catch {} };
const member = (id) => app.me.members.find((m) => m.id === id);
const agentOn = (id) => !!app.agentsOn[id];
async function loadAgents() { try { const r = await api('/agents'); app.agents = r.agents; app.agentsConfigured = r.configured; app.agentsOn = Object.fromEntries(r.agents.map((a) => [a.id, a.enabled])); } catch { app.agents = []; } }

async function boot() {
  try { app.me = await api('/me'); await loadAgents(); }
  catch (e) { $('#root').innerHTML = `<div class="loading">${esc(e.message)}</div>`; return; }
  try { app.clean = localStorage.getItem('nojos_clean') === '1'; const p = localStorage.getItem('nojos_per'); if (p) app.per.type = p; } catch {}
  window.addEventListener('hashchange', route);
  route();
}

function shell(inner, crumbs) {
  const ws = app.me.workspace;
  return `<div class="shell">
  <aside class="side">
    <a class="ws" href="#/hoy"><span class="lg"><img src="/logo-mark.svg" alt=""></span><span style="flex:1;min-width:0"><span class="wm">No'j <em>OS</em></span><small>${esc(ws.name)} · ${app.me.members.length} personas</small></span></a>
    <nav class="navg" aria-label="Secciones">
      <h6>Estudio</h6>
      <a class="nv ${app.view === 'hoy' ? 'on' : ''}" href="#/hoy">${ic('home')}Hoy</a>
      <a class="nv ${app.view === 'tareas' ? 'on' : ''}" href="#/pendientes">${ic('check')}Pendientes</a>
      <a class="nv ${app.view === 'banco' ? 'on' : ''}" href="#/banco">${ic('film')}Banco de media</a>
      <a class="nv ${app.view === 'agentes' ? 'on' : ''}" href="#/agentes">${ic('bot')}Agentes<span class="ct">${app.agents.filter((a) => a.enabled).length}</span></a>
      <h6>Clientes</h6>
      ${app.me.clients.map((c) => `<a class="nv ${app.client && app.client.id === c.id ? 'on' : ''}" href="#/c/${c.id}">${c.avatar ? `<img class="av" src="${esc(c.avatar)}" alt="">` : `<span class="avs" style="width:18px;height:18px;font-size:9px;background:var(--sunk)">${esc(c.name[0])}</span>`}<span>${esc(c.name)}</span>${c.last_request === 'abierta' ? '<span class="dot" style="background:var(--aprob)"></span>' : ''}</a>`).join('')}
    </nav>
    <div class="me">${avatar(app.me.member, 30)}<span class="nm"><span>${esc(app.me.member.name)}</span><small>${app.me.member.role === 'admin' ? 'Admin' : 'Editor'}</small></span><button class="theme" data-act="theme" aria-label="Cambiar a modo ${document.documentElement.dataset.theme === 'dark' ? 'claro' : 'oscuro'}">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button></div>
  </aside>
  <div class="main">
    <header class="top">
      <button class="iconbtn menubtn" data-act="menu" aria-label="Abrir menú">${ic('menu')}</button>
      <nav class="crumbs" aria-label="Ruta">${crumbs}</nav>
      <div class="row" style="gap:12px">
        <div class="team">${app.me.members.map((m) => avatar(m, 24)).join('')}</div>
        <button class="iconbtn" data-act="bell" aria-label="Notificaciones">${ic('bell')}${app.me.unread ? `<span class="badge">${app.me.unread}</span>` : ''}</button>
      </div>
    </header>
    ${inner}
  </div>
  <div class="navscrim" data-act="menu"></div>
  <nav class="tabbar" aria-label="Navegación">
    <a href="#/hoy" class="${app.view === 'hoy' ? 'on' : ''}">${ic('home')}<span>Hoy</span></a>
    <a href="#/pendientes" class="${app.view === 'tareas' ? 'on' : ''}">${ic('check')}<span>Pendientes</span></a>
    ${app.me.clients[0] ? `<a href="#/c/${(app.client || app.me.clients[0]).id}" class="${app.view === 'cliente' ? 'on' : ''}">${ic('grid')}<span>Parrilla</span></a>` : ''}
    <a href="#/banco" class="${app.view === 'banco' ? 'on' : ''}">${ic('film')}<span>Banco</span></a>
    <a href="#/agentes" class="${app.view === 'agentes' ? 'on' : ''}">${ic('bot')}<span>Agentes</span></a>
  </nav></div>
  <aside class="drawer" id="drawer" aria-label="Notificaciones"></aside>`;
}

async function route() {
  const h = location.hash.replace(/^#/, '') || '/hoy';
  const m = h.match(/^\/c\/([^/]+)(?:\/(\w+))?/);
  if (m) {
    app.view = 'cliente';
    if (!app.client || app.client.id !== m[1]) { app.client = null; app.sel = null; app.detail = null; app.per.anchor = null; app.nudge = null; }
    app.ctab = m[2] || 'parrilla';
    return loadClient(m[1]);
  }
  app.client = null;
  if (h.startsWith('/pendientes')) { app.view = 'tareas'; return loadTasks(); }
  if (h.startsWith('/agentes')) { app.view = 'agentes'; return loadAgentsPage(); }
  if (h.startsWith('/banco')) { app.view = 'banco'; return loadBank(); }
  app.view = 'hoy'; return loadHoy();
}

// ================= HOY =================
async function loadHoy() {
  $('#root').innerHTML = shell('<div class="loading">Cargando…</div>', '<b>Hoy</b>');
  const [tasks, act] = await Promise.all([api('/tasks'), api('/activity')]);
  app.tasks = tasks;
  const open = tasks.filter((t) => !['cerrado', 'terminado'].includes(t.status));
  const mine = open.filter((t) => t.assignee === app.me.member.id);
  const waiting = open.filter((t) => t.bucket === 'cliente');
  const late = open.filter((t) => t.due_on && t.due_on < today());
  const d = D(today());
  const hello = new Date().getHours() < 12 ? 'Buenos días' : new Date().getHours() < 19 ? 'Buenas tardes' : 'Buenas noches';
  const hoyT = open.filter((t) => t.bucket === 'hoy'), rest = open.filter((t) => t.bucket !== 'hoy');
  const inner = `<div class="page">
    <div class="hello"><h1 class="h1">${hello}, ${esc(app.me.member.name.split(' ')[0])}</h1><p class="lede">${WD[d.getUTCDay()]} ${d.getUTCDate()} de ${MESL[d.getUTCMonth()].toLowerCase()} · ${mine.length ? `tienes ${mine.length} pendiente${mine.length === 1 ? '' : 's'} a tu nombre` : 'no tienes pendientes a tu nombre'}${waiting.length ? ` y ${waiting.length} esperando a clientes` : ''}.</p></div>
    <div class="dash"><div>
      <section class="card">${cardH('bolt', 'Acciones rápidas')}
        <div class="qa">
          <button data-act="qa" data-go="post"><span class="ci" style="background:var(--i1)">${ic('plus')}</span>Nueva publicación</button>
          <button data-act="qa" data-go="send"><span class="ci" style="background:var(--i2)">${ic('send')}</span>Enviar a aprobación</button>
          <button data-act="qa" data-go="task"><span class="ci" style="background:var(--i3)">${ic('check')}</span>Nuevo pendiente</button>
          <button data-act="qa" data-go="agents"><span class="ci" style="background:var(--i4)">${ic('pen')}</span>Pedir a un agente</button>
        </div></section>
      <section class="card">${cardH('grid', 'Resumen', '<a class="vbtn" href="#/pendientes">Ver todo</a>')}
        <div class="stats">
          ${stat(mine.length, 'Tus pendientes abiertos', 'check')}
          ${stat(waiting.length, 'Esperando al cliente', 'clock')}
          ${stat(late.length, 'Atrasados', 'bell')}
          ${stat(app.me.clients.length, app.me.clients.length === 1 ? 'Cliente activo' : 'Clientes activos', 'users')}
        </div></section>
      <section class="card">${cardH('list', 'Pendientes del estudio', `<span class="count">${rest.length}</span>`)}${taskGroups(rest, true)}</section>
    </div><div>
      <section class="card">${cardH('check', 'Para hoy', hoyT.length ? `<span class="count">${hoyT.length}</span>` : '')}${hoyT.length ? `<div class="list">${hoyT.map((x) => taskRow(x, true)).join('')}</div>` : calm()}</section>
      <section class="card">${cardH('inbox', 'Actividad', '<button class="vbtn" data-act="bell">Ver todo</button>')}<div class="list feed" style="padding-bottom:10px">${act.items.slice(0, 8).map(feedItem).join('') || '<div class="empty">Sin actividad todavía</div>'}</div></section>
    </div></div></div>`;
  $('#root').innerHTML = shell(inner, '<b>Hoy</b>');
}
const cardH = (icon, title, right = '') => `<div class="card-h"><span class="t"><span class="hbox">${ic(icon)}</span>${title}</span>${right}</div>`;
const stat = (v, l, icon) => `<div class="stat"><div><b>${v}</b><span>${esc(l)}</span></div><span class="ci">${ic(icon)}</span></div>`;
const calm = () => `<div class="calm"><svg viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="108" rx="80" ry="6" fill="var(--sunk)"/><path d="M40 30h86a6 6 0 0 1 6 6v52H34V36a6 6 0 0 1 6-6z" fill="var(--card-2)" stroke="var(--ink)" stroke-width="2"/><path d="M24 88h120l-8 12H32z" fill="var(--brand)" stroke="var(--ink)" stroke-width="2"/><path d="M68 58l10 10 20-22" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M152 66h22v24a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M174 72h4a6 6 0 0 1 0 12h-4" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M158 56c0-4 4-4 4-8M166 56c0-4 4-4 4-8" stroke="var(--dim)" stroke-width="2" fill="none" stroke-linecap="round"/></svg><b>¡Eso es todo por hoy!</b><span>Te ganaste un café.</span></div>`;
const kpi = (l, v, sub, c) => `<div class="kpi"><span class="k"><span class="dot" style="background:${c}"></span>${l}</span><b>${v}</b><span class="s">${esc(sub)}</span></div>`;
const feedItem = (a) => `<div class="it"><span class="dot" style="background:${a.kind.startsWith('request') ? 'var(--aprob)' : a.kind === 'post.status' ? 'var(--lista)' : a.kind === 'request.answered' ? 'var(--cambio)' : 'var(--dim)'}"></span><div class="grow"><span>${esc(a.text)}</span><span class="dim">${esc(ago(a.created_at))}</span></div></div>`;
function ago(s) { const t = new Date(s.replace(' ', 'T') + 'Z').getTime(), m = Math.round((Date.now() - t) / 60000); if (m < 1) return 'ahora'; if (m < 60) return `hace ${m} min`; const h = Math.round(m / 60); if (h < 24) return `hace ${h} h`; const d = Math.round(h / 24); return d === 1 ? 'ayer' : `hace ${d} días`; }

function taskGroups(list, withClient, withDone) {
  const G = [['hoy', 'Para hoy', 'var(--lista)'], ['equipo', "Por hacer · No'j", 'var(--prod)'], ['cliente', 'Esperando al cliente', 'var(--aprob)']];
  const isDone = (x) => ['cerrado', 'terminado'].includes(x.status);
  if (withDone) G.push(['__done', 'Terminados', 'var(--dim)']);
  return G.map(([k, t, c]) => { const items = list.filter((x) => (k === '__done' ? isDone(x) : x.bucket === k && !(withDone && isDone(x)))); if (!items.length) return '';
    return `<div class="group-h"><span class="t"><span class="dot" style="background:${c}"></span>${t}</span><span class="ct">${items.length}</span></div><div class="list">${items.map((x) => taskRow(x, withClient)).join('')}</div>`; }).join('') || '<div class="empty">Nada pendiente. Buen trabajo.</div>';
}
function taskRow(t, withClient) {
  const done = ['cerrado', 'terminado'].includes(t.status), m = member(t.assignee), late = t.due_on && t.due_on < today() && !done;
  return `<div class="it ${done ? 'done' : ''}">
    <button class="chk ${done ? 'on' : ''}" data-act="task-toggle" data-id="${t.id}" aria-label="${done ? 'Reabrir' : 'Cerrar'}: ${esc(t.title)}">${done ? '✓' : ''}</button>
    <div class="grow"><b>${esc(t.title)}</b><span class="dim">${esc([withClient && t.client_name, t.waiting_on && 'Espera a ' + t.waiting_on, t.detail].filter(Boolean).join(' · '))}</span></div>
    <select class="st" data-act="task-status" data-id="${t.id}" aria-label="Estatus">${Object.entries(TASK_ST).map(([k, v]) => `<option value="${k}" ${k === t.status ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <span class="due ${late ? 'late' : ''}">${t.due_on ? label(t.due_on) : ''}</span>
    ${m ? avatar(m, 24) : `<span class="avs" style="width:24px;height:24px;font-size:9px;background:color-mix(in srgb,var(--aprob) 16%,var(--panel));color:var(--aprob)" title="${esc(t.waiting_on)}">${esc((t.waiting_on || 'C')[0])}</span>`}
  </div>`;
}

// ================= PENDIENTES (todos) =================
// Filtros reales (persona, cliente, estado, búsqueda); el formulario de alta va aparte, detrás de "Nuevo pendiente".
const TF = (() => { try { return { show: 'abiertos', who: '', client: '', q: '', ...JSON.parse(localStorage.getItem('nojos_tf') || '{}'), q: '' }; } catch { return { show: 'abiertos', who: '', client: '', q: '' }; } })();
const saveTF = () => { try { localStorage.setItem('nojos_tf', JSON.stringify({ show: TF.show, who: TF.who, client: TF.client })); } catch {} };
function filterTasks(list, cid) {
  const t0 = today(), wq = TF.q.toLowerCase().split(/\s+/).filter(Boolean);
  const open = (t) => t.status !== 'cerrado';
  return list.filter((t) => (cid ? t.client_id === cid : !TF.client || (TF.client === '-' ? !t.client_id : t.client_id === TF.client))
    && (!TF.who || (TF.who === '-' ? !t.assignee : t.assignee === TF.who))
    && (TF.show === 'abiertos' ? open(t) : TF.show === 'hoy' ? open(t) && (t.bucket === 'hoy' || t.due_on === t0) : TF.show === 'cliente' ? open(t) && t.bucket === 'cliente'
      : TF.show === 'atrasados' ? open(t) && t.due_on && t.due_on < t0 : TF.show === 'terminados' ? ['cerrado', 'terminado'].includes(t.status) : true)
    && wq.every((w) => [t.title, t.detail, t.client_name, t.waiting_on].join(' ').toLowerCase().includes(w)));
}
function taskBar(cid) {
  const S = [['abiertos', 'Abiertos'], ['hoy', 'Para hoy'], ['cliente', 'Esperan al cliente'], ['atrasados', 'Atrasados'], ['terminados', 'Terminados'], ['todos', 'Todos']];
  const base = app.tasks.filter((t) => !cid || t.client_id === cid), n = filterTasks(base, cid).length;
  return `<section class="card tbar">
    <div class="row tfil"><div class="seg" role="group" aria-label="Estado">${S.map(([k, l]) => `<button class="${TF.show === k ? 'on' : ''}" data-act="tf" data-k="show" data-v="${k}">${l}</button>`).join('')}</div>
      <select data-tf="who" aria-label="Persona"><option value="">Todas las personas</option>${app.me.members.map((m) => `<option value="${m.id}" ${TF.who === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}<option value="-" ${TF.who === '-' ? 'selected' : ''}>Sin asignar</option></select>
      ${cid ? '' : `<select data-tf="client" aria-label="Cliente"><option value="">Todos los clientes</option>${app.me.clients.map((c) => `<option value="${c.id}" ${TF.client === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}<option value="-" ${TF.client === '-' ? 'selected' : ''}>Sin cliente</option></select>`}
      <label class="tsearch">${ic('search')}<input type="search" data-tf="q" value="${esc(TF.q)}" placeholder="Buscar…"></label></div>
    <div class="between"><span class="dim" style="font-size:12.5px">${n} pendiente${n === 1 ? '' : 's'}${TF.show !== 'abiertos' || TF.who || TF.client || TF.q ? ` · <button class="linkbtn" data-act="tf-clear">Quitar filtros</button>` : ''}</span><button class="btn sm ${app.tfNew ? '' : 'pri'}" data-act="tf-new">${app.tfNew ? ic('x') + 'Cerrar' : ic('plus') + 'Nuevo pendiente'}</button></div>
    ${app.tfNew ? `<div class="tnew"><span class="lbl">Nuevo pendiente</span>${taskForm(cid)}</div>` : ''}</section>`;
}
const renderTasks = () => { $('#root').innerHTML = shell(`<div class="page"><div class="hello"><span class="eyebrow">Todo el estudio</span><h1 class="h1">Pendientes</h1></div>${taskBar(null)}<section class="card">${taskGroups(filterTasks(app.tasks, null), true, TF.show === 'terminados' || TF.show === 'todos')}</section></div>`, '<b>Pendientes</b>'); };
async function loadTasks() {
  $('#root').innerHTML = shell('<div class="loading">Cargando…</div>', '<b>Pendientes</b>');
  app.tasks = await api('/tasks');
  renderTasks();
}
const rerenderTasks = () => { if (app.view === 'tareas') renderTasks(); else if (app.view === 'cliente') renderClient(); };
const taskForm = (cid) => `<form class="newtask" data-form="task" data-client="${cid || ''}">
  <input name="title" placeholder="Escribe un pendiente nuevo…" required>
  <label>Lista<select name="bucket"><option value="equipo">Por hacer · No'j</option><option value="hoy">Para hoy</option><option value="cliente">Espera al cliente</option></select></label>
  <label>Responsable<select name="assignee"><option value="">Sin asignar</option>${app.me.members.map((m) => `<option value="${m.id}" ${m.id === app.me.member.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
  ${cid ? '' : `<label>Cliente<select name="client_id"><option value="">Sin cliente</option>${app.me.clients.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>`}
  <label>Fecha<input name="due_on" type="date"></label>
  <button class="btn pri" type="submit">${ic('plus')}Agregar</button></form>`;

// ================= AGENTES =================
async function loadAgentsPage(cached) {
  if (!cached) { $('#root').innerHTML = shell('<div class="loading">Cargando…</div>', '<b>Agentes</b>'); await loadAgents(); }
  const admin = app.me.member.role === 'admin';
  const on = app.agents.filter((a) => a.status === 'disponible'), soon = app.agents.filter((a) => a.status !== 'disponible');
  const card = (a) => `<article class="card agent ${a.enabled ? 'on' : ''} ${a.status !== 'disponible' ? 'soon' : ''}">
    <div class="between"><span class="mono-mark">${mark(a)}</span>${a.status === 'disponible'
      ? `<button class="switch ${a.enabled ? 'on' : ''}" data-act="agent-toggle" data-id="${a.id}" data-on="${a.enabled ? 1 : 0}" ${admin ? '' : 'disabled title="Solo un admin puede cambiarlo"'} aria-label="${a.enabled ? 'Apagar' : 'Prender'} ${esc(a.name)}">${a.enabled ? 'Prendido' : 'Apagado'}<i></i></button>`
      : '<span class="tag">Pronto</span>'}</div>
    <div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">${esc(a.category)}</span><h3>${esc(a.name)}</h3></div>
    <p class="mu" style="font-size:13.5px;flex:1">${esc(a.tagline)}</p>
    <div class="agmeta"><span>${esc(a.surface)}</span><span>${esc(a.price)}</span>${a.requires ? `<span>Requiere ${esc(a.requires)}</span>` : ''}${a.status === 'disponible' ? `<span>${a.runs_month} ${a.runs_month === 1 ? "uso" : "usos"} este mes</span>` : ''}</div></article>`;
  const inner = `<div class="page">
    <div class="hello"><span class="eyebrow">Plataforma</span><h1 class="h1">Agentes</h1><p class="lede">Especialistas que se prenden por espacio y trabajan dentro de la parrilla, los comentarios y los pendientes.${app.agentsConfigured ? '' : ' <span style="color:var(--prod)">Falta conectar la llave de IA para que respondan.</span>'}</p></div>
    <span class="lbl">Disponibles</span><div class="agrid">${on.map(card).join('')}</div>
    <span class="lbl">En camino</span><div class="agrid">${soon.map(card).join('')}</div></div>`;
  $('#root').innerHTML = shell(inner, '<b>Agentes</b>');
}

const MARKS = { slides: 'Ds', etiquetas: 'Et', campana: 'Ca', copy: 'Co', respuestas: 'Re', seguimiento: 'Se', fechas: 'Fe', reporte: 'Rm', whatsapp: 'Wa', publicador: 'Pu', propuestas: 'Pr', stock: 'St' };
const mark = (a) => esc(MARKS[a.id] || a.name.slice(0, 2));

// ================= CLIENTE =================
async function loadClient(cid) {
  if (!app.client) $('#root').innerHTML = shell('<div class="loading">Cargando…</div>', '<a href="#/hoy">Clientes</a>');
  const [client, posts] = await Promise.all([api('/clients/' + cid), api('/clients/' + cid + '/posts')]);
  app.client = client; app.posts = posts;
  // La parrilla abre siempre en el periodo en el que estamos hoy; las flechas sirven para moverse.
  if (!app.per.anchor) app.per.anchor = today();
  if (app.ctab === 'pendientes') app.tasks = await api('/tasks');
  if (app.ctab === 'envios') app.requests = await api('/clients/' + cid + '/requests');
  if (app.ctab === 'diseno') app.designs = await api('/clients/' + cid + '/designs');
  if (!app.sel) { const p = period(app.per.type, app.per.anchor); const first = posts.filter((x) => x.publish_on >= p.start && x.publish_on <= p.end).sort((a, b) => a.number - b.number)[0]; app.sel = first ? first.id : posts[0] && posts[0].id; }
  if (app.sel && app.ctab === 'parrilla') app.detail = await api('/posts/' + app.sel);
  renderClient();
  if (app.pending && app.ctab === 'parrilla') { const act = app.pending; app.pending = null; const b = document.querySelector(`[data-act="${act}"]`); b && b.click(); }
}

function renderClient() {
  const c = app.client, owner = member(c.owner_member);
  const tabs = [['parrilla', 'Parrilla'], ['pendientes', 'Pendientes'], ['envios', 'Envíos'], ['diseno', 'Diseño'], ['ficha', 'Ficha de marca']];
  const head = `<div class="chead">
    <div class="between"><div class="who">${c.avatar ? `<img src="${esc(c.avatar)}" alt="">` : '<span class="ph"></span>'}<div><h1 class="h1">${esc(c.name)}</h1><div class="meta">${esc([c.handle && '@' + c.handle, c.services, owner && 'Responsable: ' + owner.name].filter(Boolean).join('  ·  '))}</div></div></div>
    ${app.ctab === 'parrilla' ? `<div class="row">${agentOn('campana') ? `<button class="btn" data-act="campaign">${ic('grid')}Planear campaña</button>` : ''}<button class="btn" data-act="new-post">${ic('plus')}Publicación</button><button class="btn" data-act="new-story">${ic('plus')}Historia</button><button class="btn pri" data-act="open-send">${ic('send')}Enviar a aprobación</button></div>` : ''}${app.ctab === 'diseno' ? `<div class="row"><button class="btn pri" data-act="dz-new">${ic('plus')}Nueva pieza</button></div>` : ''}</div>
    <nav class="tabs">${tabs.map(([k, l]) => `<a href="#/c/${c.id}/${k}" class="${app.ctab === k ? 'on' : ''}">${l}</a>`).join('')}</nav></div>`;
  let body = '';
  if (app.ctab === 'parrilla') body = parrilla();
  if (app.ctab === 'pendientes') body = `<div class="page">${agentOn('seguimiento') ? `<section class="card"><div class="agent-inline between"><span class="row" style="gap:14px;flex-wrap:nowrap"><span class="mono-mark">Se</span><span><b style="font-weight:500">Seguimiento de pendientes</b><br><span class="mu" style="font-size:13px">Redacta el recordatorio para ${esc(c.approver_name || 'el cliente')} con todo lo que espera su respuesta.</span></span></span><button class="btn sm agentb" data-act="nudge">${ic('pen')}Redactar recordatorio</button></div>${app.nudge ? `<div style="padding:0 18px 18px;display:flex;flex-direction:column;gap:10px"><textarea id="nudge" rows="6" class="copy">${esc(app.nudge)}</textarea><div class="row"><button class="btn sm pri" data-act="copy-nudge">${ic('link')}Copiar mensaje</button><span class="dim">Pégalo en WhatsApp o correo</span></div></div>` : ''}</section>` : ''}${taskBar(c.id)}<section class="card">${taskGroups(filterTasks(app.tasks, c.id), false, TF.show === 'terminados' || TF.show === 'todos')}</section></div>`;
  if (app.ctab === 'envios') body = envios();
  if (app.ctab === 'diseno') body = disenoTab();
  if (app.ctab === 'ficha') body = ficha();
  $('#root').innerHTML = shell(head + body, `<a href="#/hoy">Clientes</a><span class="sep">/</span><b>${esc(c.name)}</b>`);
  wireUpload();
  const cal = $('.cal'), on = $('.day.on');
  if (cal && on) cal.scrollLeft = on.offsetLeft - cal.clientWidth / 2 + on.clientWidth / 2;
}

function parrilla() {
  const p = period(app.per.type, app.per.anchor);
  const inP = app.posts.filter((x) => !isH(x) && x.publish_on && x.publish_on >= p.start && x.publish_on <= p.end);
  const cnt = (s) => inP.filter((x) => x.status === s).length;
  const wk = weekOf(today()), goal = app.client.story_goal ?? 2;
  const hWeek = app.posts.filter((x) => isH(x) && x.publish_on && x.publish_on >= wk.start && x.publish_on <= wk.end).length;
  const order = ['ok', 'aprob', 'lista', 'cambio', 'prod', 'borrador'];
  const bar = order.map((s) => cnt(s) ? `<span style="flex:${cnt(s)};background:${stc(s)}"></span>` : '').join('');
  const ready = cnt('lista') + cnt('cambio');
  // calendario
  const days = []; for (let d = p.start; d <= p.end; d = add(d, 1)) days.push(d);
  const cls = app.per.type === 'semana' ? 'wk' : app.per.type === 'mes' ? 'mo' : '';
  const cal = days.map((d) => { const post = app.posts.find((x) => !isH(x) && x.publish_on === d); const dd = D(d);
    const hs = app.posts.filter((x) => isH(x) && x.publish_on === d).sort((a, b) => a.number - b.number);
    return `<div class="daycol ${cls}"><button class="day ${cls} ${post ? 'has' : ''} ${post && post.id === app.sel ? 'on' : ''}" data-act="${post ? 'pick' : 'new-post'}" data-id="${post ? post.id : ''}" data-date="${d}" aria-label="${label(d)}${post ? ' · P' + post.number + ' ' + esc(post.title) : ' · agregar publicación'}">
      <span class="hd"><span class="wd">${WD[dd.getUTCDay()]}</span><span class="n">${dd.getUTCDate()}</span></span>
      ${post ? `<span class="chip">${post.media[0] && !post.media[0].video ? `<img src="${esc(post.media[0].url)}" alt="" loading="lazy">` : `<span class="noimg">${esc(post.title)}</span>`}<span class="lb"><i style="background:${stc(post.status)}"></i>${code(post)}<span class="k"> · ${KIND[post.kind]}</span></span></span>` : '<span class="add">+</span>'}</button>
      <div class="hlane">${hs.map((h) => `<button class="hchip ${h.id === app.sel ? 'on' : ''}" data-act="pick" data-id="${h.id}" title="${code(h)} · ${esc(h.title)} · ${ST[h.status]}"><i style="background:${stc(h.status)}"></i>${code(h)}<span> · ${esc(h.title)}</span></button>`).join('')}<button class="hadd" data-act="new-story" data-date="${d}" aria-label="Agregar historia el ${label(d)}">+ historia</button></div></div>`; }).join('');
  // grid del perfil: lo publicado + lo programado hasta el fin del periodo
  const fd = feed(p), grid = fd.list;
  const c = app.client;
  const phone = `<div class="phone ${app.clean ? 'clean' : ''}"><div class="notch"><i></i></div><div class="scroll">
    <div class="igbar">${esc(c.handle || c.name)}<svg class="i" viewBox="0 0 24 24" style="width:20px;height:20px">${ICON.bell}</svg></div>
    <div class="igprof">${c.avatar ? `<img class="av" src="${esc(c.avatar)}" alt="">` : '<span class="av" style="display:block"></span>'}<div class="igstats"><span><b>${grid.filter((x) => !x._next).length}</b>publicaciones</span><span><b>—</b>seguidores</span><span><b>—</b>seguidos</span></div></div>
    <div class="igbio"><b>${esc(c.name)}</b>${c.bio ? '<br>' + esc(c.bio) : ''}</div>
    ${c.highlights.length ? `<div class="ighl">${c.highlights.map((h) => `<span>${h.image ? `<img src="${esc(h.image)}" alt="">` : '<i></i>'}${esc(h.label)}</span>`).join('')}</div>` : ''}
    <div class="iggrid">${phTiles(fd.ph)}${grid.map(tile).join('')}</div></div></div>`;
  return `<div class="page">
    <div class="toolbar">
      <div class="row">
        <div class="seg" role="group" aria-label="Periodo">${['semana', 'quincena', 'mes'].map((t) => `<button class="${app.per.type === t ? 'on' : ''}" data-act="per-type" data-v="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div>
        <div class="range"><button data-act="per-shift" data-v="-1" aria-label="Periodo anterior">‹</button><span>${periodLabel(app.per.type, p)}</span><button data-act="per-shift" data-v="1" aria-label="Periodo siguiente">›</button></div>
      </div>
      <div class="row" style="gap:16px"><div class="seg vseg" role="group" aria-label="Vista de la parrilla"><button class="${app.pview !== 'lista' ? 'on' : ''}" data-act="pview" data-v="cal">${ic('grid')}Calendario</button><button class="${app.pview === 'lista' ? 'on' : ''}" data-act="pview" data-v="lista">${ic('list')}Lista</button></div><button class="btn sm" data-act="present">${ic('play')}Presentar</button><span class="hgoal ${hWeek >= goal ? 'ok' : ''}" title="Historias con fecha en la semana del ${label(wk.start)} al ${label(wk.end)}">Historias esta semana <b>${hWeek} de ${goal}</b></span><div class="progress"><span><b>${ready}</b> de ${inP.length} listas para enviar</span><span class="bar" title="${order.filter(cnt).map((s) => cnt(s) + ' ' + ST[s].toLowerCase()).join(' · ')}">${bar}</span></div></div>
    </div>
    ${app.pview === 'lista' ? '' : `<section class="cal" aria-label="Calendario del periodo">${cal}</section>`}
    <div class="mswitch seg" role="group" aria-label="Vista"><button class="${app.mview !== 'prev' ? 'on' : ''}" data-act="mview" data-v="edit">Publicación</button><button class="${app.mview === 'prev' ? 'on' : ''}" data-act="mview" data-v="prev">${app.pview === 'lista' ? 'Lista' : 'Vista previa'}</button></div>
    <div class="work ${app.pview === 'lista' ? 'listmode' : ''} ${app.mview === 'prev' ? 'mprev' : 'medit'}">
      ${app.pview === 'lista' ? postTable() : `<section class="prev" aria-label="Vista previa en Instagram"><div class="between"><span class="eyebrow">Así se verá en Instagram</span><button class="switch ${app.clean ? 'on' : ''}" data-act="clean">Vista limpia<i></i></button></div>${phone}</section>`}
      <section class="insp card" aria-label="Publicación seleccionada">${inspector()}</section>
    </div></div>`;
}

// Vista de lista: todas las publicaciones del cliente en orden, como tabla.
const ST_ORDER = ['borrador', 'prod', 'lista', 'cambio', 'aprob', 'ok', 'pub'];
function postTable() {
  let list = app.posts.slice();
  const t = today();
  if (app.pfilter === 'pendientes') list = list.filter((x) => x.status !== 'pub');
  if (app.pfilter === 'proximas') list = list.filter((x) => x.status !== 'pub' && x.publish_on && x.publish_on >= t);
  if (app.pfilter === 'publicadas') list = list.filter((x) => x.status === 'pub');
  if (app.pfilter === 'historias') list = list.filter(isH); else if (app.pfilter !== 'todas') list = list.filter((x) => !isH(x));
  const by = { num: (a, b) => a.number - b.number, fecha: (a, b) => (a.publish_on || '9999').localeCompare(b.publish_on || '9999') || a.number - b.number, estatus: (a, b) => ST_ORDER.indexOf(a.status) - ST_ORDER.indexOf(b.status) || a.number - b.number };
  list.sort(by[app.psort] || by.num);
  const th = (k, l) => `<th><button class="${app.psort === k ? 'on' : ''}" data-act="psort" data-v="${k}">${l}${app.psort === k ? ' ↓' : ''}</button></th>`;
  const F = [['todas', 'Todas'], ['pendientes', 'Sin publicar'], ['proximas', 'Próximas'], ['publicadas', 'Publicadas'], ['historias', 'Historias']];
  const rows = list.map((x) => { const m = x.media[0], o = member(x.owner), late = x.status !== 'pub' && x.publish_on && x.publish_on < t;
    return `<tr class="${x.id === app.sel ? 'sel' : ''}" data-act="pick" data-id="${x.id}" tabindex="0">
      <td class="pn">${code(x)}</td>
      <td class="th">${m ? thumb(m, true) : '<span class="noimg"></span>'}</td>
      <td class="tt"><b>${esc(x.title)}</b><span class="dim">${x.media.length} archivo${x.media.length === 1 ? '' : 's'}${isH(x) ? ` · ${HTYPE[(x.extra || {}).type] || 'Historia'}${(x.extra || {}).bank ? ' · ' + esc(x.extra.bank) : ''}` : x.copy ? ' · copy listo' : ' · <span style="color:var(--prod)">sin copy</span>'}${x.comments ? ` · ${x.comments} comentario${x.comments === 1 ? '' : 's'}` : ''}</span></td>
      <td>${KIND[x.kind]}</td>
      <td class="fe ${late ? 'late' : ''}">${x.publish_on ? `${WD[D(x.publish_on).getUTCDay()]} ${label(x.publish_on)}` : '<span class="dim">Sin fecha</span>'}</td>
      <td><span class="pill" style="color:${stc(x.status)}"><span class="dot"></span>${ST[x.status]}</span></td>
      <td>${o ? avatar(o, 24) : ''}</td></tr>`; }).join('');
  return `<section class="card ptable" aria-label="Lista de publicaciones">
    <div class="between ptbar"><div class="seg" role="group" aria-label="Filtro">${F.map(([k, l]) => `<button class="${app.pfilter === k ? 'on' : ''}" data-act="pfilter" data-v="${k}">${l}</button>`).join('')}</div><span class="dim">${list.length} publicacion${list.length === 1 ? '' : 'es'}</span></div>
    <div class="ptwrap"><table><thead><tr>${th('num', 'No.')}<th></th><th>Publicación</th><th>Formato</th>${th('fecha', 'Fecha')}${th('estatus', 'Estatus')}<th>Resp.</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="7" class="empty">No hay publicaciones con ese filtro.</td></tr>'}</tbody></table></div></section>`;
}

// Feed con filas completas: si faltan, se completan con las siguientes publicaciones.
function feed(p) {
  const base = app.posts.filter((x) => !isH(x) && (x.status === 'pub' || (x.publish_on && x.publish_on <= p.end)));
  const need = (3 - (base.length % 3)) % 3;
  const next = app.posts.filter((x) => !isH(x) && x.status !== 'pub' && x.publish_on && x.publish_on > p.end).sort((a, b) => a.publish_on.localeCompare(b.publish_on)).slice(0, need).reverse().map((x) => ({ ...x, _next: true }));
  return { list: [...next, ...base], ph: need - next.length };
}
const phTiles = (n) => '<span class="tile ph"><span class="noimg">Próxima</span></span>'.repeat(Math.max(0, n));

function tile(x) {
  const m = x.media[0];
  return `<button class="tile ${x.status === 'pub' ? 'pub' : ''} ${x._next ? 'next' : ''} ${x.id === app.sel ? 'sel' : ''}" data-act="pick" data-id="${x.id}" aria-label="${code(x)} · ${esc(x.title)} · ${ST[x.status]}">
    ${m ? thumb(m, true) : `<span class="noimg">${code(x)}<br>${esc(x.title)}</span>`}
    ${x.kind === 'reel' ? REEL : x.kind === 'carr' ? CARR : ''}
    <span class="pn">${code(x)}</span><span class="st" style="color:${stc(x.status)}"><i></i>${ST[x.status]}</span></button>`;
}

function inspector() {
  const d = app.detail;
  if (!d) return '<div class="empty">Elige una publicación del calendario o del perfil.</div>';
  const h = isH(d), ex = d.extra || {};
  const flow = h ? ['borrador', 'prod', 'lista', 'pub'] : ['borrador', 'prod', 'lista', 'aprob', 'ok', 'pub'];
  const ci = d.status === 'cambio' ? flow.indexOf('aprob') : flow.indexOf(d.status);
  const tabs = [['contenido', 'Contenido'], ['comentarios', 'Comentarios' + (d.comments.length ? `<span class="ct">${d.comments.length}</span>` : '')], ['historial', 'Historial']];
  let body = '';
  if (app.ptab === 'contenido') body = `<div class="ibody">
    <div class="between mtools"><span class="lbl">Material${d.media.length ? `<span class="dim" style="font-weight:500;margin-left:8px">${d.media.length} archivo${d.media.length === 1 ? '' : 's'}</span>` : ''}</span><div class="row"><label class="btn sm" for="file">${ic('up')}Subir</label>${d.media.some(needsPreview) ? `<button class="btn sm" data-act="opt-media">${ic('bolt')}Optimizar preview</button>` : ''}<button class="btn sm" data-act="slides">${ic('layers')}Diseñar slides${d.design && d.design.slides && d.design.slides.length ? `<span class="ct">${d.design.slides.length}</span>` : ''}</button>${h ? '' : `<button class="btn sm" data-act="pano">${ic('pano')}Panorámica a carrusel</button>`}</div></div>
    <div class="media" id="drop">${d.media.map((m, i) => `<div class="m">${m.video ? `<video src="${esc(mediaSrc(m))}" ${m.poster ? `poster="${esc(m.poster)}"` : ''} controls muted playsinline preload="metadata"></video>` : `<img src="${esc(mediaSrc(m))}" alt="">`}<span class="pos">${i + 1}</span>${needsPreview(m) ? '<span class="pvb" title="El cliente ve el archivo original: puede tardar en cargar en el celular">Sin preview ligero</span>' : ''}<button data-act="del-media" data-id="${m.id}" aria-label="Quitar archivo">${ic('x')}</button>${d.media.length > 1 ? `<span class="mv">${i ? `<button data-act="mv-media" data-id="${m.id}" data-dir="-1" aria-label="Mover a la izquierda">${ic('left')}</button>` : ''}${i < d.media.length - 1 ? `<button data-act="mv-media" data-id="${m.id}" data-dir="1" aria-label="Mover a la derecha">${ic('right')}</button>` : ''}</span>` : ''}</div>`).join('')}
      <label class="up" for="file">${ic('up')}<span>Subir material</span><span class="dim" style="font-size:11px">Foto o video · arrastra aquí</span></label><input id="file" type="file" accept="image/*,video/*" multiple class="sr"></div>
    <div class="fields">
      <label>Publica<input type="date" data-field="publish_on" value="${d.publish_on || ''}"></label>
      <label>Formato<select data-field="kind">${Object.entries(KIND).map(([k, v]) => `<option value="${k}" ${k === d.kind ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>Responsable<select data-field="owner"><option value="">—</option>${app.me.members.map((m) => `<option value="${m.id}" ${m.id === d.owner ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
      <label>Ubicación<input data-field="location" value="${esc(d.location)}"></label>
    </div>
    ${h ? `<div class="fields">
      <label>Tipo<select data-extra="type">${Object.entries(HTYPE).map(([k, v]) => `<option value="${k}" ${ex.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>Destacada<select data-extra="highlight"><option value="">No se guarda</option>${app.client.highlights.map((x) => `<option ${ex.highlight === x.label ? 'selected' : ''}>${esc(x.label)}</option>`).join('')}${ex.highlight && !app.client.highlights.some((x) => x.label === ex.highlight) ? `<option selected>${esc(ex.highlight)}</option>` : ''}</select></label>
      <label style="grid-column:1/-1">Tomas del banco de media<input data-extra="bank" value="${esc(ex.bank || '')}" placeholder="Ej. C3383, C3344"></label>
      <label style="grid-column:1/-1">Se agrega en Instagram<input data-extra="ig" value="${esc(ex.ig || '')}" placeholder="Música, sticker de ubicación, link, encuesta…"></label>
    </div>` : ''}
    <div style="display:flex;flex-direction:column;gap:8px">
      <div class="lbl"><label for="copy">${h ? 'Texto en pantalla o guion' : 'Copy'}</label><span class="dim"><span id="cl">${d.copy.length}</span> / 2,200</span></div>
      <textarea id="copy" class="copy" data-field="copy" rows="${h ? 3 : 5}" placeholder="${h ? 'Lo que dice la historia, si lleva texto…' : 'Escribe el texto de la publicación…'}">${esc(d.copy)}</textarea>
      ${agentOn('copy') && !h ? `<div class="row"><button class="btn sm agentb" data-act="ai">${ic('pen')}Proponer copys</button><span class="dim" style="font-size:12px">Redactor de copys · usa el tono de la ficha de marca</span></div>` : ''}
      ${app.ai ? `<div class="ai">${app.ai.map((o, i) => `<button data-act="ai-use" data-i="${i}">${esc(o)}</button>`).join('')}</div>` : ''}
    </div>
    <label style="display:flex;flex-direction:column;gap:8px"><span class="lbl">Notas internas</span><textarea data-field="notes" rows="2" placeholder="Solo las ve el equipo">${esc(d.notes)}</textarea></label>
  </div>`;
  if (app.ptab === 'comentarios') body = `<div class="ibody"><div class="thread">${d.comments.map((k) => { const m = member(k.author_id); return `<div class="cmt ${k.author_type === 'client' ? 'client' : ''}">${m ? avatar(m) : `<span class="avs" style="background:color-mix(in srgb,var(--aprob) 16%,var(--panel));color:var(--aprob)">${esc(k.author_name.slice(0, 2).toUpperCase())}</span>`}<div class="b"><span class="who"><b>${esc(k.author_name)}</b>${k.author_type === 'client' ? ' · cliente' : k.to_client ? ' · <span style="color:var(--aprob)">visible al cliente</span>' : ''} · ${esc(ago(k.created_at))}</span><span class="tx">${esc(k.body)}</span></div></div>`; }).join('') || '<div class="empty" style="padding:20px 0">Sin comentarios todavía.</div>'}</div>
    ${app.reply ? `<div class="ai">${app.reply.options.map((o, i) => `<button data-act="reply-use" data-i="${i}">${esc(o)}</button>`).join('')}${app.reply.fix ? `<div class="note"><b style="font-weight:500">Sugerencia para el equipo:</b> ${esc(app.reply.fix)}</div>` : ''}</div>` : ''}
    <form data-form="comment" style="display:flex;flex-direction:column;gap:8px"><textarea name="body" id="cbody" rows="2" placeholder="Comenta para el equipo…" required></textarea>
      <div class="between"><label class="row mu" style="font-size:12px;gap:6px;cursor:pointer"><input type="checkbox" name="to_client" id="tocl" style="width:auto"> Visible para el cliente en su link</label>
      <div class="row">${agentOn('respuestas') && d.comments.some((k) => k.author_type === 'client') ? `<button type="button" class="btn sm agentb" data-act="reply-ai">${ic('pen')}Proponer respuesta</button>` : ''}<button class="btn sm" type="submit">Comentar</button></div></div></form></div>`;
  if (app.ptab === 'historial') body = `<div class="ibody hist">${d.history.map((h) => `<div><span>${esc(ago(h.created_at))}</span><span style="color:var(--ink-2)">${esc(h.text)}</span></div>`).join('') || '<span class="mu">Sin movimientos.</span>'}</div>`;
  const fl = flow.map((s, i) => `<button class="${i < ci ? 'done' : ''} ${i === ci ? 'cur' : ''}" style="--c:${stc(d.status === 'cambio' && i === ci ? 'cambio' : s)}" data-act="status" data-v="${s}" aria-pressed="${i === ci}"><span class="o"></span>${d.status === 'cambio' && i === ci ? 'Cambio pedido' : ST[s]}</button>`).join('');
  return `<div class="ihead">
      <div class="meta"><span class="l"><span class="tag">${code(d)}</span>${KIND[d.kind]}${d.date ? ' · ' + d.date : ''}</span><span class="pill" style="color:${stc(d.status)}"><span class="dot"></span>${ST[d.status]}</span></div>
      <input class="title" data-field="title" value="${esc(d.title)}" aria-label="Título">
      <div class="flow" role="group" aria-label="Estatus">${fl}</div>
      ${d.status === 'cambio' ? `<div class="alert">El cliente pidió un cambio. Revisa los comentarios y, cuando quede, márcala como lista para reenviarla.</div>` : ''}
    </div>
    <div class="tabs" style="margin:18px 26px 0">${tabs.map(([k, l]) => `<button class="${app.ptab === k ? 'on' : ''}" data-act="ptab" data-v="${k}">${l}</button>`).join('')}</div>
    ${body}
    <div class="ifoot"><span class="row" style="gap:12px">${d.status !== 'pub' ? `<button class="btn sm ghost danger" data-act="del-post">${ic('trash')}Borrar</button>` : ''}<span id="saved">${d.updated_at ? 'Guardado · ' + ago(d.updated_at) : ''}</span></span><div class="row">${!h && d.status !== 'cambio' && d.status !== 'pub' ? `<button class="btn sm ghost" data-act="status" data-v="cambio">Marcar cambio pedido</button>` : ''}${!['lista', 'aprob', 'ok', 'pub'].includes(d.status) ? `<button class="btn sm pri" data-act="status" data-v="lista">Marcar como lista</button>` : ''}</div></div>`;
}

function envios() {
  return `<div class="page"><section class="card">${cardH('send', 'Envíos a aprobación', `<span class="count">${app.requests.length}</span>`)}<div class="list">${app.requests.map((r) => `<div class="it">
    <span class="dot" style="background:${r.status === 'abierta' ? 'var(--aprob)' : 'var(--ok)'}"></span>
    <div class="grow"><b>${r.period_type[0].toUpperCase() + r.period_type.slice(1)} · ${label(r.period_start)} – ${label(r.period_end)}</b><span class="dim">${r.status === 'abierta' ? 'Esperando respuesta' : 'Respondida'} · ${r.ok}/${r.total} aprobadas${r.cambio ? ' · ' + r.cambio + ' con cambio' : ''} · enviada ${esc(ago(r.created_at))}${r.sent_to ? ' a ' + esc(r.sent_to) : ''}</span></div>
    <button class="btn sm" data-act="copy-link" data-link="${esc(r.link)}">${ic('link')}Copiar link</button><a class="btn sm" href="${esc(r.link)}" target="_blank" rel="noopener">${ic('eye')}Abrir</a></div>`).join('') || '<div class="empty">Todavía no se ha enviado ninguna parrilla.</div>'}</div></section></div>`;
}

// ================= DISEÑO (piezas sueltas) =================
const DZF = [['todas', 'Todas'], ['proceso', 'En proceso'], ['lista', 'Listas'], ['entregada', 'Entregadas']];
function disenoTab() {
  const all = app.designs || [], f = app.dfilter || 'todas';
  const list = all.filter((x) => f === 'todas' || (f === 'proceso' ? ['borrador', 'revision'].includes(x.status) : x.status === f));
  const n = (k) => all.filter((x) => k === 'todas' || (k === 'proceso' ? ['borrador', 'revision'].includes(x.status) : x.status === k)).length;
  const card = (x) => { const o = member(x.owner), fm = FMT[x.format] || FMT.carta;
    return `<article class="dz-card">
      <button class="dz-cover" data-act="dz-open" data-id="${x.id}" aria-label="Abrir ${esc(x.title)}"><span class="dz-paper" style="aspect-ratio:1080/${fm.h}">${x.cover ? `<img src="${esc(x.cover)}" alt="" loading="lazy">` : `<span class="dz-noimg">${esc(x.title)}</span>`}</span></button>
      <div class="dz-meta"><b>${esc(x.title)}</b><span class="dim">${esc(D_KIND[x.kind] || x.kind)} · ${esc(fm.l.split(' · ')[0])}${x.pages > 1 ? ` · ${x.pages} páginas` : ''}</span>
        <div class="between"><span class="row" style="gap:8px"><span class="dz-st" style="color:${D_STC[x.status]}"><i></i>${D_ST[x.status]}</span>${avatar(o, 22)}</span><span class="dim" style="font-size:12px">${esc(ago(x.updated_at))}</span></div>
        <div class="dz-acts">${x.files.length ? `<button class="btn sm" data-act="dz-dl" data-id="${x.id}">${ic('up')}Descargar</button>` : ''}<button class="iconbtn" data-act="dz-dup" data-id="${x.id}" aria-label="Duplicar" title="Duplicar">${ic('copyi')}</button><button class="iconbtn" data-act="dz-del" data-id="${x.id}" aria-label="Borrar" title="Borrar">${ic('trash')}</button></div></div></article>`; };
  return `<div class="page"><div class="dz-top"><div class="seg" role="group" aria-label="Filtrar piezas">${DZF.map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-act="dz-filter" data-v="${k}">${l}<span class="ct">${n(k)}</span></button>`).join('')}</div>
    <span class="mu" style="font-size:13px">Flyers, cartas, tarjetas y todo lo que no va directo a la parrilla.</span></div>
    ${list.length ? `<div class="dz-grid">${list.map(card).join('')}</div>` : `<section class="card"><div class="empty">${all.length ? 'No hay piezas con este filtro.' : `Todavía no hay piezas de diseño para ${esc(app.client.name)}.<br><button class="btn pri" data-act="dz-new" style="margin-top:16px">${ic('plus')}Nueva pieza</button>`}</div></section>`}</div>`;
}
function openNewDesign() {
  const c = app.client, el = document.createElement('div'); el.className = 'scrim'; el.id = 'modal';
  el.innerHTML = `<form class="modal" data-form="dz-new" role="dialog" aria-label="Nueva pieza de diseño">
    <div class="mh"><div style="display:flex;flex-direction:column;gap:8px"><span class="eyebrow">Diseño · ${esc(c.name)}</span><div class="h2">Nueva pieza</div></div><button type="button" class="iconbtn" data-act="close-modal" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="mb"><div class="form">
      <label class="full">Nombre<input name="title" required placeholder="Ej. Carta navideña" autocomplete="off"></label>
      <label>Tipo<select name="kind">${Object.entries(D_KIND).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
      <label>Formato<select name="format">${Object.entries(FMT).map(([k, v]) => `<option value="${k}" ${k === 'carta' ? 'selected' : ''}>${v.l}</option>`).join('')}</select></label>
      <label>Responsable<select name="owner">${app.me.members.map((m) => `<option value="${m.id}" ${m.id === app.me.member.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
      <label class="full">Brief (opcional)<textarea name="brief" rows="4" placeholder="Qué pidió el cliente, textos, fechas, precios… Lo usa el agente para proponer la pieza."></textarea></label></div>
      <span class="mu" style="font-size:13px">Usa el kit de marca de ${esc(c.name)}. El formato se puede cambiar después dentro del editor.</span></div>
    <div class="mf"><span></span><div class="row"><button type="button" class="btn" data-act="close-modal">Cancelar</button><button class="btn pri">${ic('pen')}Crear y diseñar</button></div></div></form>`;
  document.body.appendChild(el); setTimeout(() => el.querySelector('input[name=title]').focus(), 50);
}
async function downloadFiles(files, base) {
  for (const f of files) { const a = document.createElement('a'); a.href = f.url || URL.createObjectURL(f.blob); a.download = f.name || base; document.body.appendChild(a); a.click(); a.remove(); await new Promise((r) => setTimeout(r, 350)); }
}

function ficha() {
  const c = app.client;
  return `<div class="page"><form class="card form" data-form="client" style="padding:22px">
    <label>Nombre<input name="name" value="${esc(c.name)}"></label>
    <label>Usuario de Instagram<input name="handle" value="${esc(c.handle)}"></label>
    <label>Servicios<input name="services" value="${esc(c.services)}"></label>
    <label>Responsable en No'j<select name="owner_member"><option value="">—</option>${app.me.members.map((m) => `<option value="${m.id}" ${m.id === c.owner_member ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
    <label>Quién aprueba<input name="approver_name" value="${esc(c.approver_name)}"></label>
    <label>Correo de quien aprueba<input name="approver_email" type="email" value="${esc(c.approver_email)}"></label>
    <label class="full">Bio del perfil<textarea name="bio" rows="4">${esc(c.bio)}</textarea></label>
    <label class="full">Tono de marca (guía para la IA)<textarea name="brand_tone" rows="4">${esc(c.brand_tone)}</textarea></label>
    <div class="full row"><button class="btn pri" type="submit">Guardar ficha</button></div></form>
    <section class="card" style="padding:20px;display:flex;flex-direction:column;gap:16px"><span class="lbl">Imágenes del perfil · para que la vista previa sea igual a Instagram</span>
      <div class="row" style="gap:18px;align-items:flex-start">
        <label class="up-img" style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer">${c.avatar ? `<img src="${esc(c.avatar)}" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover">` : '<span style="width:72px;height:72px;border-radius:50%;background:var(--sunk);display:block"></span>'}<span class="mu">Foto de perfil</span><input type="file" accept="image/*" class="sr" data-upload="avatar"></label>
        ${c.highlights.map((h) => `<label style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer">${h.image ? `<img src="${esc(h.image)}" alt="" style="width:60px;height:60px;border-radius:50%;object-fit:cover">` : '<span style="width:60px;height:60px;border-radius:50%;background:var(--sunk);display:block"></span>'}<span class="mu">${esc(h.label)}</span><input type="file" accept="image/*" class="sr" data-upload="hl" data-id="${h.id}"></label>`).join('')}
      </div></section>
    ${kitCard()}</div>`;
}

// ---------- envío ----------
function openSend() {
  const p = period(app.per.type, app.per.anchor), c = app.client;
  // El envío puede estirarse más allá del periodo: sirve para los puentes de fin de año,
  // donde una publicación del 2 de enero tiene que ir en el mismo link que las de diciembre.
  const upTo = (end) => app.posts.filter((x) => !isH(x) && x.publish_on && x.publish_on >= p.start && x.publish_on <= end).sort((a, b) => a.number - b.number);
  const rows = (list) => list.map((x) => { const ok = ['lista', 'cambio'].includes(x.status); return `<div class="r ${ok ? '' : 'off'}"><span class="chk ${ok ? 'on' : ''}">${ok ? '✓' : ''}</span>${x.media[0] && !x.media[0].video ? `<img src="${esc(x.media[0].url)}" alt="">` : '<span class="ph"></span>'}<span style="flex:1;min-width:0">${code(x)} · ${esc(x.title)}</span><span class="s" style="color:${ok ? 'var(--lista)' : stc(x.status)}">${ok ? 'Se envía' : ST[x.status]}</span></div>`; }).join('') || '<div class="empty">No hay publicaciones en este periodo.</div>';
  const sendable = (list) => list.some((x) => ['lista', 'cambio'].includes(x.status));
  const inP = upTo(p.end);
  const due = add(p.start, -4);
  const el = document.createElement('div'); el.className = 'scrim'; el.id = 'modal';
  el.innerHTML = `<form class="modal" data-form="send" role="dialog" aria-label="Enviar a aprobación">
    <div class="mh"><div style="display:flex;flex-direction:column;gap:8px"><span class="eyebrow">Enviar a aprobación · ${app.per.type}</span><div class="h2">${esc(c.name)}<br><em style="font-style:italic">${periodLabel(app.per.type, p)}</em></div></div><button type="button" class="iconbtn" data-act="close-modal" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="mb">
      <div class="sendlist">${rows(inP)}</div>
      <span class="mu">Lo que no está listo le aparece al cliente como «En producción» y se envía después.</span>
      <div class="form"><label>Correo de quien aprueba<input name="sent_to" type="email" value="${esc(c.approver_email)}" placeholder="correo@cliente.com"></label><label>Responder antes de<input name="due_at" type="date" value="${due}"></label>
      <label>Incluir hasta<input name="include_until" type="date" value="${p.end}" min="${p.end}"></label>
      <label class="full">Mensaje (opcional)<textarea name="message" rows="2" placeholder="Ej. Esta quincena incluye el reel de la barra."></textarea></label></div>
    </div>
    <div class="mf"><span class="dim">El link no requiere cuenta</span><div class="row"><button type="button" class="btn" data-act="close-modal">Cancelar</button><button class="btn pri" type="submit" ${sendable(inP) ? '' : 'disabled'}>${ic('send')}Enviar link</button></div></div></form>`;
  document.body.appendChild(el);
  // Al mover «Incluir hasta» la lista se recalcula, para que veas exactamente qué se va a enviar.
  const until = el.querySelector('[name="include_until"]');
  until.addEventListener('change', () => {
    const list = upTo(until.value > p.end ? until.value : p.end);
    el.querySelector('.sendlist').innerHTML = rows(list);
    el.querySelector('.mf .btn.pri').disabled = !sendable(list);
  });
}

// ---------- notificaciones ----------
async function openBell() {
  const dr = $('#drawer'); const act = await api('/activity');
  dr.innerHTML = `<div class="dh"><span class="h2" style="font-size:26px">Notificaciones</span><button class="iconbtn" data-act="close-drawer" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="list feed" style="overflow-y:auto">${act.items.map((a) => feedItem(a).replace('class="it"', `class="it ${!act.last_seen || a.created_at > act.last_seen ? 'unread' : ''}"`)).join('') || '<div class="empty">Nada nuevo por aquí.</div>'}</div>`;
  dr.classList.add('open');
  await api('/activity/read', { method: 'POST' }); app.me.unread = 0;
  const b = document.querySelector('.iconbtn .badge'); if (b) b.remove();
}

// ---------- guardado ----------
let saveT = null;
function queueSave(field, value) {
  clearTimeout(saveT); $('#saved') && ($('#saved').textContent = 'Guardando…');
  saveT = setTimeout(() => savePost({ [field]: value }), 600);
}
async function savePost(patch, rerender = false) {
  try {
    const d = await api('/posts/' + app.sel, { method: 'PATCH', body: patch });
    app.detail = d;
    const i = app.posts.findIndex((x) => x.id === d.id); if (i >= 0) app.posts[i] = { ...app.posts[i], ...d };
    if (rerender) renderClient(); else $('#saved') && ($('#saved').textContent = 'Guardado · ahora');
  } catch (e) { toast(e.message); }
}

function wireUpload() {
  const f = $('#file'), drop = $('#drop');
  const send = async (files) => { if (!files.length) return; const pid = app.sel;
    try { const { det, pend } = await uploadWithPreview(pid, [...files]); if (app.sel === pid) app.detail = det; app.posts = await api('/clients/' + app.client.id + '/posts'); renderClient();
      toast(pend ? `Material subido · ${pend} sin preview ligero: usa «Optimizar preview» desde Chrome en compu` : 'Material subido'); }
    catch (e) { toast(e.message); try { app.detail = await api('/posts/' + pid); renderClient(); } catch {} } };
  if (f) f.onchange = () => send(f.files);
  if (drop) { drop.ondragover = (e) => { e.preventDefault(); drop.querySelector('.up').classList.add('drag'); }; drop.ondragleave = () => drop.querySelector('.up').classList.remove('drag'); drop.ondrop = (e) => { e.preventDefault(); send(e.dataTransfer.files); }; }
  document.querySelectorAll('[data-upload]').forEach((inp) => inp.onchange = async () => {
    const fd = new FormData(); fd.append('file', inp.files[0]);
    try { await api(inp.dataset.upload === 'avatar' ? '/clients/' + app.client.id + '/avatar' : '/highlights/' + inp.dataset.id + '/image', { method: 'POST', body: fd }); app.client = await api('/clients/' + app.client.id); renderClient(); toast('Imagen actualizada'); } catch (e) { toast(e.message); }
  });
}

// ---------- eventos ----------
document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  try {
    if (a === 'pick') { if ((t.classList.contains('tile') || t.tagName === 'TR') && matchMedia('(max-width:900px)').matches) app.mview = 'edit'; app.sel = t.dataset.id; app.ai = null; app.reply = null; app.detail = await api('/posts/' + app.sel); renderClient(); }
    else if (a === 'qa') { const go = t.dataset.go, c0 = app.me.clients[0];
      if (go === 'agents') location.hash = '#/agentes';
      else if (go === 'task') { app.tfNew = true; location.hash = '#/pendientes'; setTimeout(() => $('.newtask input') && $('.newtask input').focus(), 600); }
      else if (c0) { app.pending = go === 'post' ? 'new-post' : 'open-send'; location.hash = '#/c/' + c0.id; } }
    else if (a === 'theme') { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); route(); }
    else if (a === 'menu') { $('.shell').classList.toggle('navopen'); }
    else if (a === 'tf') { TF[t.dataset.k] = t.dataset.v; saveTF(); rerenderTasks(); }
    else if (a === 'tf-clear') { Object.assign(TF, { show: 'abiertos', who: '', client: '', q: '' }); saveTF(); rerenderTasks(); }
    else if (a === 'tf-new') { app.tfNew = !app.tfNew; rerenderTasks(); if (app.tfNew) setTimeout(() => $('.tnew input[name=title]') && $('.tnew input[name=title]').focus(), 50); }
    else if (a === 'mview') { app.mview = t.dataset.v; renderClient(); }
    else if (a === 'pview') { app.pview = t.dataset.v; app.mview = 'prev'; try { localStorage.setItem('nojos_pview', app.pview); } catch {} renderClient(); }
    else if (a === 'psort') { app.psort = t.dataset.v; renderClient(); }
    else if (a === 'pfilter') { app.pfilter = t.dataset.v; renderClient(); }
    else if (a === 'per-type') { app.per.type = t.dataset.v; try { localStorage.setItem('nojos_per', app.per.type); } catch {} renderClient(); }
    else if (a === 'per-shift') { const p = period(app.per.type, app.per.anchor); app.per.anchor = +t.dataset.v > 0 ? add(p.end, 1) : add(p.start, -1); renderClient(); }
    else if (a === 'clean') { app.clean = !app.clean; try { localStorage.setItem('nojos_clean', app.clean ? '1' : '0'); } catch {} renderClient(); }
    else if (a === 'ptab') { app.ptab = t.dataset.v; renderClient(); }
    else if (a === 'status') { await savePost({ status: t.dataset.v }, true); }
    else if (a === 'new-post') { const date = t.dataset.date || null; const d = await api('/clients/' + app.client.id + '/posts', { method: 'POST', body: { title: 'Nueva publicación', publish_on: date } }); app.posts = await api('/clients/' + app.client.id + '/posts'); app.sel = d.id; app.detail = d; app.ptab = 'contenido'; renderClient(); $('.ihead input.title') && $('.ihead input.title').select(); }
    else if (a === 'new-story') { const date = t.dataset.date || null; const d = await api('/clients/' + app.client.id + '/posts', { method: 'POST', body: { title: 'Nueva historia', kind: 'historia', publish_on: date, extra: { type: 'material' } } }); app.posts = await api('/clients/' + app.client.id + '/posts'); app.sel = d.id; app.detail = d; app.ptab = 'contenido'; app.mview = 'edit'; renderClient(); $('.ihead input.title') && $('.ihead input.title').select(); }
    else if (a === 'present') openPresent();
    else if (a === 'pano') openPano();
    else if (a === 'slides') openSlides();
    else if (a === 'dz-new') openNewDesign();
    else if (a === 'dz-filter') { app.dfilter = t.dataset.v; renderClient(); }
    else if (a === 'dz-open') { t.disabled = true; const d = await api('/designs/' + t.dataset.id); t.disabled = false; openSlides(d); }
    else if (a === 'dz-dup') { await api('/designs/' + t.dataset.id + '/duplicate', { method: 'POST' }); app.designs = await api('/clients/' + app.client.id + '/designs'); renderClient(); toast('Pieza duplicada'); }
    else if (a === 'dz-del') { const d = app.designs.find((x) => x.id === t.dataset.id); if (await askConfirm({ title: `¿Borrar «${d.title}»?`, text: 'Se borran el diseño, sus fotos y los archivos finales guardados. Esto no se puede deshacer.' })) { await api('/designs/' + d.id, { method: 'DELETE' }); app.designs = await api('/clients/' + app.client.id + '/designs'); renderClient(); toast('Pieza borrada'); } }
    else if (a === 'dz-dl') { const d = app.designs.find((x) => x.id === t.dataset.id); await downloadFiles(d.files, d.title); }
    else if (a.startsWith('bk-')) await bankAction(a, t);
    else if (a === 'kit-save') { app.client = await api('/clients/' + app.client.id, { method: 'PATCH', body: { brand_kit: kitFromForm() } }); toast('Kit de marca guardado'); }
    else if (a === 'campaign') openCampaign();
    else if (a === 'opt-media') { const pid = app.sel, list = app.detail.media.filter(needsPreview); t.disabled = true;
      try { const { det, fails } = await optimizeMedia(list); if (app.sel === pid) app.detail = det; app.posts = await api('/clients/' + app.client.id + '/posts'); renderClient(); toast(fails ? `${fails} archivo(s) no se pudieron optimizar en este navegador` : 'Preview optimizado'); }
      catch (e) { toast(e.message); t.disabled = false; } }
    else if (a === 'mv-media') { const ids = app.detail.media.map((m) => m.id), i = ids.indexOf(t.dataset.id), j = i + +t.dataset.dir; [ids[i], ids[j]] = [ids[j], ids[i]]; app.detail = await api('/posts/' + app.sel + '/order', { method: 'POST', body: { ids } }); app.posts = await api('/clients/' + app.client.id + '/posts'); renderClient(); }
    else if (a === 'del-post') { const d = app.detail; if (await askConfirm({ title: `¿Borrar ${code(d)} · ${d.title}?`, text: 'Se borran también su material, comentarios y lo que el cliente haya respondido sobre ella. Esto no se puede deshacer.' })) { await api('/posts/' + d.id, { method: 'DELETE' }); app.posts = await api('/clients/' + app.client.id + '/posts'); app.sel = null; app.detail = null; const p = period(app.per.type, app.per.anchor); const first = app.posts.filter((x) => x.publish_on >= p.start && x.publish_on <= p.end).sort((x, y) => x.number - y.number)[0] || app.posts[0]; if (first) { app.sel = first.id; app.detail = await api('/posts/' + first.id); } renderClient(); toast('Publicación borrada'); } }
    else if (a === 'del-media') { if (await askConfirm({ title: '¿Quitar este archivo?', text: 'Se quita de la publicación y ya no lo verá el cliente.', ok: 'Sí, quitar' })) { app.detail = await api('/media/' + t.dataset.id, { method: 'DELETE' }); app.posts = await api('/clients/' + app.client.id + '/posts'); renderClient(); } }
    else if (a === 'ai') { t.disabled = true; t.textContent = 'Pensando…'; const r = await api('/agents/copy/run', { method: 'POST', body: { post_id: app.sel } }); app.ai = r.options; renderClient(); }
    else if (a === 'ai-use') { const v = app.ai[+t.dataset.i]; app.ai = null; await savePost({ copy: v }, true); }
    else if (a === 'reply-ai') { t.disabled = true; t.textContent = 'Pensando…'; app.reply = await api('/agents/respuestas/run', { method: 'POST', body: { post_id: app.sel } }); renderClient(); }
    else if (a === 'reply-use') { const v = app.reply.options[+t.dataset.i]; $('#cbody').value = v; $('#tocl').checked = true; $('#cbody').focus(); }
    else if (a === 'nudge') { t.disabled = true; t.textContent = 'Redactando…'; const r = await api('/agents/seguimiento/run', { method: 'POST', body: { client_id: app.client.id } }); app.nudge = r.message; renderClient(); }
    else if (a === 'copy-nudge') { await navigator.clipboard.writeText($('#nudge').value); toast('Mensaje copiado'); }
    else if (a === 'agent-toggle') { const r = await api('/agents/' + t.dataset.id, { method: 'PATCH', body: { enabled: t.dataset.on !== '1' } }); app.agents = r.agents; app.agentsOn = Object.fromEntries(r.agents.map((x) => [x.id, x.enabled])); loadAgentsPage(true); }
    else if (a === 'open-send') openSend();
    else if (a === 'close-modal') $('#modal') && $('#modal').remove();
    else if (a === 'copy-link') { await navigator.clipboard.writeText(t.dataset.link); toast('Link copiado'); }
    else if (a === 'bell') openBell();
    else if (a === 'close-drawer') $('#drawer').classList.remove('open');
    else if (a === 'task-toggle') { const tk = app.tasks.find((x) => x.id === t.dataset.id); const done = ['cerrado', 'terminado'].includes(tk.status); await api('/tasks/' + tk.id, { method: 'PATCH', body: { status: done ? 'pendiente' : 'cerrado' } }); route(); }
  } catch (err) { toast(err.message); if (['ai', 'reply-ai', 'nudge'].includes(a)) renderClient(); }
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.dataset.act === 'task-status') { try { await api('/tasks/' + t.dataset.id, { method: 'PATCH', body: { status: t.value } }); toast('Estatus actualizado'); } catch (err) { toast(err.message); } return; }
  if (t.dataset.field && (t.tagName === 'SELECT' || t.type === 'date')) savePost({ [t.dataset.field]: t.value }, true);
  if (t.dataset.extra && app.detail) savePost({ extra: { [t.dataset.extra]: t.value } }, t.tagName === 'SELECT');
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.field && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type !== 'date'))) { queueSave(t.dataset.field, t.value); if (t.id === 'copy') $('#cl').textContent = t.value.length; }
});
document.addEventListener('submit', async (e) => {
  const f = e.target; if (!f.dataset.form) return; e.preventDefault();
  const data = Object.fromEntries(new FormData(f).entries());
  try {
    if (f.dataset.form === 'task') { if (f.dataset.client) data.client_id = f.dataset.client; await api('/tasks', { method: 'POST', body: data }); app.tfNew = false; toast('Pendiente agregado'); route(); }
    if (f.dataset.form === 'comment') { app.detail = await api('/posts/' + app.sel + '/comments', { method: 'POST', body: { body: data.body, to_client: !!data.to_client } }); app.reply = null; renderClient(); }
    if (f.dataset.form === 'client') { app.client = await api('/clients/' + app.client.id, { method: 'PATCH', body: data }); toast('Ficha guardada'); renderClient(); }
    if (f.dataset.form === 'dz-new') { f.querySelector('.btn.pri').disabled = true; const d = await api('/clients/' + app.client.id + '/designs', { method: 'POST', body: data }); $('#modal') && $('#modal').remove(); app.designs = await api('/clients/' + app.client.id + '/designs'); renderClient(); openSlides(d); }
    if (f.dataset.form === 'send') {
      const p = period(app.per.type, app.per.anchor);
      const r = await api('/clients/' + app.client.id + '/requests', { method: 'POST', body: { ...data, period_type: app.per.type, period_start: p.start, period_end: p.end } });
      $('#modal .mb').innerHTML = `<div style="display:flex;flex-direction:column;gap:12px"><b class="h2">Parrilla <em>enviada.</em></b><span>${r.items} publicaciones pasaron a «En aprobación».</span>
        <span class="mu">${r.mail.sent ? 'Le llegó un correo a ' + esc(data.sent_to) + ' con el link.' : 'El correo automático todavía no está configurado: copia el link y mándalo por WhatsApp o correo.'}</span>
        <div class="row" style="flex-wrap:nowrap"><input value="${esc(r.link)}" readonly><button type="button" class="btn" data-act="copy-link" data-link="${esc(r.link)}">${ic('link')}Copiar</button></div></div>`;
      $('#modal .mf').innerHTML = `<span></span><button type="button" class="btn pri" data-act="close-modal">Listo</button>`;
      app.posts = await api('/clients/' + app.client.id + '/posts'); app.detail = await api('/posts/' + app.sel);
      const keep = $('#modal'); renderClient(); document.body.appendChild(keep);
    }
  } catch (err) { toast(err.message); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#modal') && $('#modal').remove(); $('#drawer') && $('#drawer').classList.remove('open'); } });

// ================= MODO PRESENTACIÓN =================
function openPresent() {
  const c = app.client, p = period(app.per.type, app.per.anchor);
  const fd = feed(p), grid = fd.list;
  let cur = null;
  const el = document.createElement('div'); el.className = 'present';
  const handle = esc(c.handle || c.name);
  const profile = () => `<div class="igbar">${handle}${ic('bell')}</div>
    <div class="igprof">${c.avatar ? `<img class="av" src="${esc(c.avatar)}" alt="">` : '<span class="av"></span>'}<div class="igstats"><span><b>${grid.filter((x) => !x._next).length}</b>publicaciones</span><span><b>—</b>seguidores</span><span><b>—</b>seguidos</span></div></div>
    <div class="igbio"><b>${esc(c.name)}</b>${c.bio ? '<br>' + esc(c.bio) : ''}</div>
    ${c.highlights.length ? `<div class="ighl">${c.highlights.map((h) => `<span>${h.image ? `<img src="${esc(h.image)}" alt="">` : '<i></i>'}${esc(h.label)}</span>`).join('')}</div>` : ''}
    <div class="iggrid">${phTiles(fd.ph)}${grid.map((x) => { const m = x.media[0]; return `<button class="tile" data-p="open" data-id="${x.id}" aria-label="${esc(x.title)}">${m ? thumb(m) : `<span class="noimg">${esc(x.title)}</span>`}${x.kind === 'reel' ? REEL : x.kind === 'carr' || x.media.length > 1 ? CARR : ''}</button>`; }).join('')}</div>`;
  const slidesOf = (x) => { const v = x.media.filter((m) => m.video), im = x.media.filter((m) => !m.video); return x.kind === 'reel' && v.length ? [{ ...v[0], poster: v[0].poster || (im[0] && mediaSrc(im[0])) }] : x.media; };
  const post = (x) => { const sl = slidesOf(x); return `<div class="pv-top"><button data-p="back" aria-label="Volver al perfil">${ic('left')}</button><span>Publicaciones</span><i></i></div>
    <div class="pv-h">${c.avatar ? `<img src="${esc(c.avatar)}" alt="">` : '<span></span>'}<div><b>${handle}</b><small>${esc(x.location || '')}</small></div></div>
    <div class="pv-car ${x.kind === 'reel' ? 'reel' : ''}${isH(x) ? ' vert' : ''}"><div class="pv-slides">${sl.length ? sl.map((m) => m.video ? `<video src="${esc(mediaSrc(m))}" ${m.poster ? `poster="${esc(m.poster)}"` : ''} controls playsinline autoplay muted loop></video>` : `<img src="${esc(mediaSrc(m))}" alt="">`).join('') : '<div class="pv-empty">Material en producción</div>'}</div>${sl.length > 1 ? `<button class="pv-arr l" data-p="sl" data-d="-1" aria-label="Foto anterior">${ic('left')}</button><button class="pv-arr r" data-p="sl" data-d="1" aria-label="Foto siguiente">${ic('right')}</button><span class="pv-cnt">1/${sl.length}</span><div class="pv-dots">${sl.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>
    <div class="pv-acts">${ic('heart')}${ic('chat')}${ic('send')}<span style="flex:1"></span>${ic('save')}</div>
    <div class="pv-cap"><b>${handle}</b> ${esc(x.copy) || '<span style="opacity:.5">Copy en proceso</span>'}</div>
    <div class="pv-date">${x.date ? esc(x.date) : ''}</div>`; };
  const draw = () => {
    const sc = el.querySelector('.scroll');
    sc.innerHTML = cur ? post(grid.find((x) => x.id === cur)) : profile(); sc.scrollTop = 0;
    const sl = el.querySelector('.pv-slides');
    if (sl) { const upd = () => { const k = Math.round(sl.scrollLeft / sl.clientWidth), n = sl.children.length; const cn = el.querySelector('.pv-cnt'); if (cn) cn.textContent = `${k + 1}/${n}`; el.querySelectorAll('.pv-dots i').forEach((d, j) => d.classList.toggle('on', j === k)); const l = el.querySelector('.pv-arr.l'), r = el.querySelector('.pv-arr.r'); if (l) l.style.visibility = k > 0 ? 'visible' : 'hidden'; if (r) r.style.visibility = k < n - 1 ? 'visible' : 'hidden'; }; sl.onscroll = upd; upd(); }
    el.querySelector('.pnav.l').style.visibility = cur && grid.findIndex((x) => x.id === cur) > 0 ? 'visible' : 'hidden';
    el.querySelector('.pnav.r').style.visibility = cur && grid.findIndex((x) => x.id === cur) < grid.length - 1 ? 'visible' : 'hidden';
  };
  el.innerHTML = `<div class="pbar"><div><b>${esc(c.name)}</b><span>Parrilla · ${periodLabel(app.per.type, p)}</span></div><button class="btn sm" data-p="exit">${ic('x')}Salir</button></div>
    <div class="pstage"><button class="pnav l" data-p="prev" aria-label="Anterior">${ic('left')}</button><div class="phone pphone"><div class="notch"><i></i></div><div class="scroll"></div></div><button class="pnav r" data-p="next" aria-label="Siguiente">${ic('right')}</button></div>`;
  const step = (d) => { const i = grid.findIndex((x) => x.id === cur) + d; if (grid[i]) { cur = grid[i].id; draw(); } };
  const close = () => { el.remove(); document.removeEventListener('keydown', key, true); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); cur ? (cur = null, draw()) : close(); } else if (cur && e.key === 'ArrowRight') step(1); else if (cur && e.key === 'ArrowLeft') step(-1); };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; const v = b.dataset.p;
    if (v === 'exit') close(); else if (v === 'back') { cur = null; draw(); } else if (v === 'open') { cur = b.dataset.id; draw(); } else if (v === 'prev') step(-1); else if (v === 'next') step(1); else if (v === 'sl') { const sl = el.querySelector('.pv-slides'); sl.scrollBy({ left: +b.dataset.d * sl.clientWidth, behavior: 'smooth' }); } });
  document.addEventListener('keydown', key, true);
  document.body.appendChild(el); draw();
  if (el.requestFullscreen && matchMedia('(min-width:900px)').matches) el.requestFullscreen().catch(() => {});
}

// ================= PANORÁMICA A CARRUSEL =================
function openPano() {
  const d = app.detail; if (!d) return;
  const S = { img: null, n: 3, r: [4, 5], zoom: 1, ox: 0, oy: 0, replace: false };
  const el = document.createElement('div'); el.className = 'scrim'; el.id = 'pano';
  const imgs = d.media.filter((m) => !m.video);
  el.innerHTML = `<div class="modal wide" role="dialog" aria-label="Panorámica a carrusel">
    <div class="mh"><div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">${code(d)} · ${esc(d.title)}</span><div class="h2">Panorámica a carrusel</div></div><button class="iconbtn" data-x="close" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="mb">
      <div class="row pano-src"><label class="btn sm">${ic('up')}Subir foto<input type="file" accept="image/*" class="sr" id="panofile"></label>${imgs.map((m) => `<button class="pthumb" data-x="use" data-url="${esc(m.url)}"><img src="${esc(m.url)}" alt=""></button>`).join('')}<span class="dim" style="font-size:12.5px">${imgs.length ? 'o usa una de esta publicación' : ''}</span></div>
      <div class="pano-stage" id="pstage"><canvas id="pcv"></canvas><div class="pano-hint">Sube o elige una foto horizontal</div></div>
      <div class="pano-ctrl">
        <label>Fotos<div class="seg" id="pn">${[2, 3, 4, 5, 6].map((n) => `<button data-n="${n}" class="${n === 3 ? 'on' : ''}">${n}</button>`).join('')}</div></label>
        <label>Formato<div class="seg" id="pr"><button data-r="4,5" class="on">4:5 vertical</button><button data-r="1,1">1:1 cuadrada</button></div></label>
        <label style="flex:1;min-width:180px">Zoom<input type="range" id="pz" min="1" max="3" step="0.01" value="1"></label>
      </div>
      <label class="row mu" style="gap:8px;cursor:pointer;font-size:13.5px"><input type="checkbox" id="prep" style="width:auto"> Reemplazar el material actual de la publicación</label>
      <span class="dim" style="font-size:12.5px">Arrastra la foto para acomodar el encuadre. Las líneas marcan dónde se corta cada foto del carrusel (1080 px de ancho cada una).</span>
    </div>
    <div class="mf"><span class="dim" id="pinfo"></span><div class="row"><button class="btn" data-x="close">Cancelar</button><button class="btn pri" data-x="make" disabled>Crear fotos</button></div></div></div>`;
  document.body.appendChild(el);
  const cv = el.querySelector('#pcv'), ctx = cv.getContext('2d'), stage = el.querySelector('#pstage');
  const dims = () => { const W = stage.clientWidth, H = W * S.r[1] / (S.r[0] * S.n); return { W, H: Math.min(H, 520) }; };
  const cover = (W, H) => Math.max(W / S.img.width, H / S.img.height);
  const clamp = (W, H) => { const sc = cover(W, H) * S.zoom, iw = S.img.width * sc, ih = S.img.height * sc; S.ox = Math.min(0, Math.max(W - iw, S.ox)); S.oy = Math.min(0, Math.max(H - ih, S.oy)); return sc; };
  const draw = () => {
    if (!S.img) return; let { W, H } = dims(); const w0 = H * S.r[0] * S.n / S.r[1]; if (w0 < W) W = w0;
    cv.width = W * 2; cv.height = H * 2; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const sc = clamp(W, H); ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.drawImage(S.img, S.ox, S.oy, S.img.width * sc, S.img.height * sc);
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]);
    for (let i = 1; i < S.n; i++) { const x = W * i / S.n; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    ctx.setLineDash([]); ctx.font = '600 12px Inter, sans-serif';
    for (let i = 0; i < S.n; i++) { const x = W * i / S.n + 8; ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.roundRect(x, 8, 34, 20, 10); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(`${i + 1}/${S.n}`, x + 7, 22); }
    S.view = { W, H, sc };
    el.querySelector('#pinfo').textContent = `${S.n} fotos de 1080 × ${Math.round(1080 * S.r[1] / S.r[0])} px`;
    el.querySelector('[data-x="make"]').textContent = `Crear ${S.n} fotos`;
  };
  const load = (src) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { S.img = im; S.zoom = 1; el.querySelector('#pz').value = 1; S.ox = -1e9; S.oy = -1e9; const { W, H } = dims(); const sc = cover(W, H); S.ox = (W - im.width * sc) / 2; S.oy = (H - im.height * sc) / 2; stage.classList.add('on'); el.querySelector('[data-x="make"]').disabled = false; draw(); }; im.src = src; };
  el.querySelector('#panofile').onchange = (e) => { const f = e.target.files[0]; if (f) load(URL.createObjectURL(f)); };
  let drag = null;
  cv.onpointerdown = (e) => { if (!S.img) return; drag = { x: e.clientX, y: e.clientY, ox: S.ox, oy: S.oy }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = (e) => { if (!drag) return; S.ox = drag.ox + e.clientX - drag.x; S.oy = drag.oy + e.clientY - drag.y; draw(); };
  cv.onpointerup = () => { drag = null; };
  el.querySelector('#pz').oninput = (e) => { if (!S.img) return; const { W, H } = S.view; const cx = W / 2 - S.ox, cy = H / 2 - S.oy, before = S.view.sc; S.zoom = +e.target.value; const after = cover(W, H) * S.zoom; S.ox = W / 2 - cx * after / before; S.oy = H / 2 - cy * after / before; draw(); };
  const close = () => { el.remove(); window.removeEventListener('resize', draw); };
  window.addEventListener('resize', draw);
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-x],[data-n],[data-r]'); if (!b) { if (e.target === el) close(); return; }
    if (b.dataset.n) { S.n = +b.dataset.n; el.querySelectorAll('#pn button').forEach((x) => x.classList.toggle('on', x === b)); draw(); }
    else if (b.dataset.r) { S.r = b.dataset.r.split(',').map(Number); el.querySelectorAll('#pr button').forEach((x) => x.classList.toggle('on', x === b)); draw(); }
    else if (b.dataset.x === 'use') load(b.dataset.url);
    else if (b.dataset.x === 'close') close();
    else if (b.dataset.x === 'make') {
      b.disabled = true; b.textContent = 'Creando…';
      const { W, sc } = S.view, ow = 1080, oh = Math.round(1080 * S.r[1] / S.r[0]), f = ow * S.n / W, files = [];
      for (let i = 0; i < S.n; i++) {
        const c2 = document.createElement('canvas'); c2.width = ow; c2.height = oh; const x2 = c2.getContext('2d');
        x2.imageSmoothingQuality = 'high'; x2.setTransform(f, 0, 0, f, -i * ow, 0); x2.drawImage(S.img, S.ox, S.oy, S.img.width * sc, S.img.height * sc);
        const blob = await new Promise((r) => c2.toBlob(r, 'image/jpeg', 0.92));
        files.push(new File([blob], `panoramica_${i + 1}.jpg`, { type: 'image/jpeg' }));
      }
      try {
        if (el.querySelector('#prep').checked) for (const m of app.detail.media) await api('/media/' + m.id, { method: 'DELETE' });
        const fd = new FormData(); files.forEach((x) => fd.append('file', x));
        app.detail = await api('/posts/' + app.sel + '/media', { method: 'POST', body: fd });
        app.posts = await api('/clients/' + app.client.id + '/posts'); close(); renderClient(); toast(`${S.n} fotos agregadas al carrusel`);
      } catch (err) { toast(err.message); b.disabled = false; b.textContent = `Crear ${S.n} fotos`; }
    }
  });
}

// ================= PLANEADOR DE CAMPAÑAS =================
function openCampaign() {
  const c = app.client, p = period(app.per.type, app.per.anchor);
  const WDL = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const freq = [0, 0, 0, 0, 0, 0, 0]; app.posts.forEach((x) => x.publish_on && freq[D(x.publish_on).getUTCDay()]++);
  const top = Math.max(...freq); const days = new Set(freq.map((n, i) => (top && n >= top / 2 ? i : -1)).filter((i) => i >= 0));
  const S = { res: null };
  const el = document.createElement('div'); el.className = 'scrim'; el.id = 'camp';
  const countDates = () => { const f = el.querySelector('[name=start]').value, t = el.querySelector('[name=end]').value; let n = 0; if (f && t) for (let d = f; d <= t; d = add(d, 1)) if ([...el.querySelectorAll('[name=day]:checked')].some((x) => +x.value === D(d).getUTCDay())) n++; return n; };
  const form = () => `<div class="mb"><div class="form">
      <label class="full">Nombre de la campaña<input name="name" placeholder="Ej. Navidad en Garda" required></label>
      <label class="full">Objetivo y contexto<textarea name="goal" rows="3" placeholder="Qué queremos lograr, promociones, fechas importantes, qué hay de nuevo en el lugar…"></textarea></label>
      <label>Desde<input type="date" name="start" value="${p.start}"></label><label>Hasta<input type="date" name="end" value="${p.end}"></label>
      <label class="full">Días de publicación<div class="daypick">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<label><input type="checkbox" name="day" value="${i}" ${days.has(i) ? 'checked' : ''}><span>${WDL[i]}</span></label>`).join('')}</div></label>
      <label>Publicaciones<input type="number" name="count" min="1" max="30" value="6"></label>
      <label>Formatos<select name="mix"><option value="equilibrada entre foto, carrusel y reel">Equilibrado</option><option value="más reels que fotos">Más reels</option><option value="más carruseles">Más carruseles</option><option value="solo fotos">Solo fotos</option></select></label>
      <label class="full">Indicaciones para el agente (opcional)<textarea name="notes" rows="2" placeholder="Ej. incluir la cena del 24, cerrar con año nuevo, no usar la palabra 'mágico'."></textarea></label>
    </div><span class="dim" style="font-size:12.5px" id="cinfo"></span></div>
    <div class="mf"><span class="dim">Las propuestas se crean como borrador; nada se envía al cliente.</span><div class="row"><button class="btn" data-x="close">Cancelar</button><button class="btn pri" data-x="run">${ic('pen')}Proponer bloque</button></div></div>`;
  const results = () => { const r = S.res; return `<div class="mb"><div class="csum"><b>${esc(S.name)}</b><span>${esc(r.summary || '')}</span></div>
    <div class="clist">${r.posts.map((x, i) => { const taken = app.posts.find((y) => y.publish_on === x.date); return `<article class="cpost">
      <label class="cchk"><input type="checkbox" data-i="${i}" checked></label>
      <div class="cbody"><div class="row" style="gap:8px;flex-wrap:wrap"><input type="date" data-k="date" data-i="${i}" value="${esc(x.date)}" style="width:auto"><select data-k="kind" data-i="${i}" style="width:auto">${Object.entries(KIND).map(([k, v]) => `<option value="${k}" ${k === x.kind ? 'selected' : ''}>${v}</option>`).join('')}</select>${taken ? `<span class="warn">Ese día ya está ${code(taken)}</span>` : ''}</div>
      <input data-k="title" data-i="${i}" value="${esc(x.title)}" class="ctitle">
      <p class="mu">${esc(x.idea || '')}</p>
      <textarea data-k="copy" data-i="${i}" rows="3">${esc(x.copy || '')}</textarea>
      ${x.shots ? `<p class="shots"><b>Material:</b> ${esc(x.shots)}</p>` : ''}</div></article>`; }).join('')}</div></div>
    <div class="mf"><button class="btn ghost" data-x="back">${ic('left')}Ajustar y volver a proponer</button><div class="row"><button class="btn" data-x="close">Cancelar</button><button class="btn pri" data-x="make">Crear <span id="cn">${r.posts.length}</span> en borrador</button></div></div>`; };
  const frame = (inner) => `<div class="modal wide" role="dialog" aria-label="Planear campaña"><div class="mh"><div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">${esc(c.name)} · Agente Planeador de campañas</span><div class="h2">Planear campaña</div></div><button class="iconbtn" data-x="close" aria-label="Cerrar">${ic('x')}</button></div>${inner}</div>`;
  let saved = null;
  const showForm = () => { el.innerHTML = frame(form()); if (saved) Object.entries(saved).forEach(([k, v]) => { const f = el.querySelector(`[name=${k}]`); if (f && k !== 'day') f.value = v; }); const upd = () => { el.querySelector('#cinfo').textContent = `Hay ${countDates()} fechas disponibles en ese rango con los días elegidos.`; }; el.querySelectorAll('[name=start],[name=end],[name=day]').forEach((f) => f.onchange = upd); upd(); };
  document.body.appendChild(el); showForm();
  const close = () => el.remove();
  el.addEventListener('change', (e) => { const t = e.target; if (!S.res) return; if (t.matches('.cchk input')) { el.querySelector('#cn').textContent = el.querySelectorAll('.cchk input:checked').length; } else if (t.dataset.k) S.res.posts[+t.dataset.i][t.dataset.k] = t.value; });
  el.addEventListener('input', (e) => { const t = e.target; if (S.res && t.dataset.k) S.res.posts[+t.dataset.i][t.dataset.k] = t.value; });
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-x]'); if (!b) { if (e.target === el) close(); return; }
    const x = b.dataset.x;
    if (x === 'close') close();
    else if (x === 'back') { S.res = null; showForm(); }
    else if (x === 'run') {
      const v = (n) => el.querySelector(`[name=${n}]`).value;
      saved = { name: v('name'), goal: v('goal'), start: v('start'), end: v('end'), count: v('count'), mix: v('mix'), notes: v('notes') };
      if (!saved.name.trim()) { toast('Ponle nombre a la campaña'); return; }
      const dsel = [...el.querySelectorAll('[name=day]:checked')].map((i) => +i.value);
      b.disabled = true; b.innerHTML = 'El agente está planeando…';
      try {
        const r = await api('/agents/campana/run', { method: 'POST', body: { client_id: c.id, campaign: { ...saved, days: dsel } } });
        if (!r.posts || !r.posts.length) throw new Error('El agente no regresó propuestas. Intenta de nuevo.');
        S.res = r; S.name = saved.name; el.innerHTML = frame(results());
      } catch (err) { toast(err.message); b.disabled = false; b.innerHTML = `${ic('pen')}Proponer bloque`; }
    } else if (x === 'make') {
      const sel = [...el.querySelectorAll('.cchk input:checked')].map((i) => S.res.posts[+i.dataset.i]).sort((a, z) => a.date.localeCompare(z.date));
      if (!sel.length) { toast('Elige al menos una publicación'); return; }
      b.disabled = true; let n = 0;
      try {
        for (const q of sel) { b.textContent = `Creando ${++n} de ${sel.length}…`; await api('/clients/' + c.id + '/posts', { method: 'POST', body: { title: q.title, publish_on: q.date, kind: q.kind, copy: q.copy, notes: `Campaña: ${S.name}\nIdea: ${q.idea || ''}${q.shots ? '\nMaterial: ' + q.shots : ''}` } }); }
        app.posts = await api('/clients/' + c.id + '/posts'); close(); renderClient(); toast(`${sel.length} publicaciones creadas en borrador`);
      } catch (err) { toast(err.message); b.disabled = false; b.textContent = 'Reintentar'; }
    }
  });
}

// ================= BANCO DE MEDIA =================
const BK = { items: null, q: '', shoot: '', status: 'buena', orient: '', people: '', moment: '', fav: false, client: '' };
const BST = { buena: 'Buenas tomas', descartada: 'Descartadas', sin_escanear: 'Sin escanear', '': 'Todo' };
const secs = (v) => { v = Math.round(v || 0); return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`; };
const fpsL = (f) => { if (!f) return ''; const [a, b] = String(f).split('/').map(Number); const v = b ? a / b : a; return (Math.round(v * 100) / 100) + ' fps'; };
async function loadBank(cached) {
  if (!cached || !BK.items) { $('#root').innerHTML = shell('<div class="loading">Cargando…</div>', '<b>Banco de media</b>'); BK.items = (await api('/bank')).items; }
  renderBank();
}
function bankFiltered() {
  const words = BK.q.toLowerCase().split(/\s+/).filter(Boolean);
  return BK.items.filter((x) => (!BK.status || x.status === BK.status) && (!BK.shoot || x.shoot === BK.shoot) && (!BK.client || x.client_id === BK.client)
    && (!BK.orient || x.orientation === BK.orient) && (!BK.moment || x.moment === BK.moment) && (!BK.fav || x.fav)
    && (BK.people === '' || (BK.people === '0' ? x.people === 0 : x.people > 0))
    && words.every((w) => [x.file, x.description, x.shoot, ...(x.tags || [])].join(' ').toLowerCase().includes(w)));
}
function renderBank() {
  const all = BK.items, list = bankFiltered();
  const shoots = [...new Set(all.map((x) => x.shoot))];
  const good = all.filter((x) => x.status === 'buena'), tagged = good.filter((x) => x.tagged), pend = all.filter((x) => x.sheets.length && !x.tagged).length;
  const raw = all.filter((x) => x.status === 'sin_escanear');
  const sel = (k, opts, lab) => `<select data-bk="${k}" aria-label="${lab}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${BK[k] === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  const groups = shoots.map((sh) => { const g = list.filter((x) => x.shoot === sh); if (!g.length) return '';
    const unscanned = g.filter((x) => x.status === 'sin_escanear'), rest = g.filter((x) => x.status !== 'sin_escanear');
    return `<section class="bkgroup"><div class="between"><h3>${esc(sh)}</h3><span class="dim">${g.length} archivo${g.length === 1 ? '' : 's'} · ${esc(g[0].folder.split('\\').pop())} · ${esc(g[0].device)}</span></div>
      ${unscanned.length ? `<div class="bkraw"><span class="ci" style="background:var(--i3)">${ic('clock')}</span><div><b>${unscanned.length} videos todavía sin escanear</b><span class="mu">No'j Motor no pudo leerlos en la última pasada (le falta acceso a ffmpeg). En cuanto se escaneen aparecen aquí con vista previa y etiquetas.</span><span class="dim bknames">${unscanned.map((x) => esc(x.file.replace('.MP4', ''))).join(' · ')}</span></div></div>` : ''}
      ${rest.length ? `<div class="bkgrid">${rest.map(bankCard).join('')}</div>` : ''}</section>`; }).join('');
  const inner = `<div class="page">
    <div class="hello"><span class="eyebrow">Material</span><h1 class="h1">Banco de media</h1><p class="lede">Todo el material de foto y video del estudio, con vista previa, etiquetas y dónde vive cada archivo. Los nombres y las carpetas no se tocan.</p></div>
    <div class="stats bkstats card">${stat(all.length, 'Archivos indexados', 'film')}${stat(good.length, 'Buenas tomas', 'star')}${stat(tagged.length + '/' + good.length, 'Etiquetadas', 'spark')}${stat(raw.length, 'Sin escanear', 'clock')}</div>
    <div class="bkbar card">
      <label class="bksearch">${ic('search')}<input type="search" data-bk="q" value="${esc(BK.q)}" placeholder="Busca: barra, café, terraza, noche, detalle…"></label>
      <div class="row bkfil">
        ${sel('status', Object.entries(BST).map(([k, v]) => [k, v]), 'Estado')}
        ${sel('shoot', [['', 'Todos los levantamientos'], ...shoots.map((x) => [x, x])], 'Levantamiento')}
        ${sel('orient', [['', 'Vertical y horizontal'], ['vertical', 'Vertical'], ['horizontal', 'Horizontal']], 'Orientación')}
        ${sel('moment', [['', 'Cualquier hora'], ['día', 'Día'], ['tarde', 'Tarde'], ['noche', 'Noche']], 'Momento')}
        ${sel('people', [['', 'Con o sin personas'], ['0', 'Sin personas'], ['1', 'Con personas']], 'Personas')}
        <button class="btn sm ${BK.fav ? 'pri' : ''}" data-act="bk-fav-filter">${ic('star')}Favoritas</button>
        ${agentOn('etiquetas') && pend ? `<button class="btn sm agentb" data-act="bk-tag">${ic('spark')}Etiquetar con IA · ${pend} pendientes</button>` : ''}
      </div></div>
    <div class="between"><span class="lbl">${list.length} resultado${list.length === 1 ? '' : 's'}</span><span class="dim" style="font-size:12.5px">Video de Luis en la Surface · las fotos de Monse se suman en la siguiente etapa</span></div>
    ${groups || '<div class="empty">Nada con esos filtros.</div>'}</div>`;
  $('#root').innerHTML = shell(inner, '<b>Banco de media</b>');
}
function bankCard(x) {
  return `<button class="bkcard ${x.orientation === 'horizontal' ? 'h' : ''} ${x.status === 'descartada' ? 'off' : ''}" data-act="bk-open" data-id="${x.id}" aria-label="${esc(x.file)}">
    <span class="bkthumb">${x.preview ? `<img src="${esc(x.preview)}" alt="" loading="lazy">` : `<span class="noimg">${esc(x.note || 'Sin vista previa')}</span>`}
      ${x.duration ? `<span class="dur">${secs(x.duration)}</span>` : ''}${x.fav ? `<span class="fav">${ic('star')}</span>` : ''}</span>
    <span class="bkmeta"><b>${esc(x.file.replace(/\.mp4$/i, ''))}</b>${x.score ? `<span class="sc" title="Calidad de la mejor toma">${Math.round(x.score)}</span>` : ''}</span>
    <span class="bktags">${(x.tags || []).slice(0, 3).map((t) => `<i>${esc(t)}</i>`).join('') || (x.status === 'buena' ? '<i class="ph">sin etiquetar</i>' : '')}</span></button>`;
}
function openBankItem(idv) {
  const x = BK.items.find((i) => i.id === idv); if (!x) return;
  const path = x.folder + '\\' + x.file;
  const el = document.createElement('div'); el.className = 'scrim'; el.id = 'modal';
  el.innerHTML = `<div class="modal" role="dialog" aria-label="${esc(x.file)}">
    <div class="mh"><div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">${esc(x.shoot)}</span><div class="h2">${esc(x.file)}</div></div><button class="iconbtn" data-act="close-modal" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="mb">
      ${x.sheets.map((u) => `<img class="bksheet" src="${esc(u)}" alt="Hoja de contacto">`).join('') || `<div class="empty">${esc(x.note || 'Sin vista previa')}</div>`}
      ${x.description ? `<p style="font-size:15px">${esc(x.description)}</p>` : ''}
      <div class="bkpath"><code>${esc(path)}</code><button class="btn sm" data-act="bk-copy" data-v="${esc(path)}">${ic('copyi')}Copiar ruta</button></div>
      <div class="bkfacts">
        ${[['Toma buena', x.clips.map((c) => `${secs(c.start)} – ${secs(c.end)}`).join(' · ') || '—'], ['Duración', x.duration ? secs(x.duration) : '—'], ['Formato', [x.width && (x.orientation === 'vertical' ? `${x.height}×${x.width}` : `${x.width}×${x.height}`), fpsL(x.fps), x.orientation].filter(Boolean).join(' · ') || '—'],
           ['Cámara', [x.camera, x.profile && x.profile.toUpperCase()].filter(Boolean).join(' · ') || '—'], ['Grabado', x.taken_at || '—'], ['Momento', x.moment || '—'], ['Personas', x.people == null ? '—' : ['No salen', 'De fondo', 'Protagonista'][x.people] || '—'], ['Dónde vive', `${x.device} · ${member(x.owner) ? member(x.owner).name : ''}`]]
          .map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}
      </div>
      <label style="display:flex;flex-direction:column;gap:8px"><span class="lbl">Etiquetas · separadas por coma</span><textarea id="bktags" rows="2">${esc((x.tags || []).join(', '))}</textarea></label>
      <label style="display:flex;flex-direction:column;gap:8px"><span class="lbl">Descripción</span><input id="bkdesc" value="${esc(x.description)}"></label>
    </div>
    <div class="mf"><button class="btn ghost" data-act="bk-fav" data-id="${x.id}">${ic('star')}${x.fav ? 'Quitar de favoritas' : 'Marcar favorita'}</button><div class="row"><button class="btn" data-act="close-modal">Cerrar</button><button class="btn pri" data-act="bk-save" data-id="${x.id}">Guardar</button></div></div></div>`;
  document.body.appendChild(el);
}
async function bankAction(a, t) {
  if (a === 'bk-open') openBankItem(t.dataset.id);
  else if (a === 'bk-copy') { await navigator.clipboard.writeText(t.dataset.v); toast('Ruta copiada'); }
  else if (a === 'bk-fav-filter') { BK.fav = !BK.fav; renderBank(); }
  else if (a === 'bk-fav' || a === 'bk-save') {
    const x = BK.items.find((i) => i.id === t.dataset.id);
    const body = a === 'bk-fav' ? { fav: !x.fav } : { tags: $('#bktags').value.split(','), description: $('#bkdesc').value };
    const r = await api('/bank/' + x.id, { method: 'PATCH', body }); Object.assign(x, r);
    $('#modal') && $('#modal').remove(); renderBank(); toast(a === 'bk-fav' ? (r.fav ? 'Marcada como favorita' : 'Quitada de favoritas') : 'Guardado');
  } else if (a === 'bk-tag') {
    if (BK.tagging) return; BK.tagging = true; let done = 0;
    try {
      for (;;) {
        t.disabled = true; t.innerHTML = `${ic('spark')}Etiquetando… ${done} listas`;
        const r = await api('/bank/tag', { method: 'POST', body: { batch: 5 } }); done += r.done;
        if (!r.done || !r.pending) break;
        t = $('[data-act="bk-tag"]') || t;
      }
      BK.items = (await api('/bank')).items; toast(`${done} tomas etiquetadas`);
    } catch (e) { toast(e.message); BK.items = (await api('/bank')).items; }
    BK.tagging = false; renderBank();
  }
}
document.addEventListener('input', (e) => { const k = e.target.dataset && e.target.dataset.bk; if (k === 'q') { BK.q = e.target.value; clearTimeout(BK._t); BK._t = setTimeout(() => { const pos = e.target.selectionStart; renderBank(); const i = $('[data-bk="q"]'); i.focus(); i.setSelectionRange(pos, pos); }, 180); } });
document.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.bk; if (k && k !== 'q') { BK[k] = e.target.value; renderBank(); } });

// ================= KIT DE MARCA =================
const FONTS = ['Libre Baskerville', 'Didact Gothic', 'Inter', 'DM Sans', 'Montserrat', 'Jost', 'Space Grotesk', 'Archivo', 'Oswald', 'Bebas Neue', 'Libre Caslon Text', 'Fraunces', 'Playfair Display', 'DM Serif Display', 'Cormorant Garamond', 'Newsreader', 'Instrument Serif'];
const FONT_AXES = { 'Libre Baskerville': 'ital,wght@0,400;0,700;1,400', 'Libre Caslon Text': 'ital,wght@0,400;0,700;1,400', 'Didact Gothic': '', 'Bebas Neue': '', 'Instrument Serif': 'ital@0;1', 'DM Serif Display': 'ital@0;1', 'Cormorant Garamond': 'ital,wght@0,400;0,600;1,400;1,600', 'Space Grotesk': 'wght@300..700', 'Oswald': 'wght@300..700' };
const KIT0 = { bg: '#F7F3EE', ink: '#1E1B18', accent: '#B08D57', title: 'Libre Baskerville', body: 'Libre Baskerville', label: 'Didact Gothic', italic: true, upper: false, tagline: '', address: '', guide: '' };
const kitOf = (c) => ({ ...KIT0, ...(c && c.brand_kit || {}) });
const LOGOS = [['logo', 'Logo · oscuro'], ['logo_light', 'Logo · claro'], ['lockup', 'Logo completo · oscuro'], ['lockup_light', 'Logo completo · claro']];
const fontsLoaded = new Set(['Inter']);
function loadFont(f) {
  if (!f || fontsLoaded.has(f)) return; fontsLoaded.add(f);
  const ax = f in FONT_AXES ? FONT_AXES[f] : 'ital,wght@0,400..700;1,400..700';
  const l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = `https://fonts.googleapis.com/css2?family=${f.replace(/ /g, '+')}${ax ? ':' + ax : ''}&display=swap`; document.head.appendChild(l);
}
async function ensureFonts(kit) {
  [kit.title, kit.body, kit.label].forEach(loadFont);
  await Promise.all([kit.title, kit.body, kit.label].flatMap((f) => [`400 40px "${f}"`, `700 40px "${f}"`, `italic 400 40px "${f}"`].map((s) => document.fonts.load(s)))).catch(() => {});
}
function kitCard() {
  const c = app.client, k = kitOf(c);
  [k.title, k.body, k.label].forEach(loadFont);
  const fsel = (n) => `<select data-kit="${n}">${FONTS.map((f) => `<option ${f === k[n] ? 'selected' : ''}>${f}</option>`).join('')}</select>`;
  const col = (n, l) => `<label class="kcol"><input type="color" data-kit="${n}" value="${esc(k[n])}"><span>${l}<small>${esc(k[n])}</small></span></label>`;
  const it = k.italic ? 'font-style:italic;' : '', up = k.upper ? 'text-transform:uppercase;' : '';
  const lg = (key, dark) => k[key] ? `<img src="/media/${esc(k[key])}" alt="" style="max-width:70%;max-height:30px">` : `<span style="font-family:'${esc(k.label)}';letter-spacing:.3em;font-size:11px">${esc(c.name.split(' ')[0].toUpperCase())}</span>`;
  return `<section class="card kit" id="kit"><div class="card-h"><span class="t"><span class="hbox">${ic('type')}</span>Kit de marca · lo usa el diseñador de slides</span><button class="btn sm pri" data-act="kit-save">Guardar kit</button></div>
    <div class="kitbody">
      <div class="kitf">
        <span class="lbl">Colores</span><div class="row" style="gap:14px">${col('bg', 'Fondo')}${col('ink', 'Principal')}${col('accent', 'Acento')}</div>
        <span class="lbl">Tipografías</span><div class="form" style="padding:0;grid-template-columns:1fr 1fr 1fr"><label>Títulos${fsel('title')}</label><label>Textos${fsel('body')}</label><label>Etiquetas${fsel('label')}</label></div>
        <div class="row" style="gap:18px"><label class="row mu" style="gap:8px;font-size:13px;cursor:pointer"><input type="checkbox" data-kit="italic" ${k.italic ? 'checked' : ''} style="width:auto"> Títulos en itálica</label><label class="row mu" style="gap:8px;font-size:13px;cursor:pointer"><input type="checkbox" data-kit="upper" ${k.upper ? 'checked' : ''} style="width:auto"> Títulos en mayúsculas</label></div>
        <div class="form" style="padding:0"><label>Texto del encabezado<input data-kit="tagline" value="${esc(k.tagline)}" placeholder="GASTROBAR · ROMA NORTE"></label><label>Dirección o pie<input data-kit="address" value="${esc(k.address)}" placeholder="MEDELLÍN 176 · ROMA NORTE"></label></div>
        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:600;color:var(--mu)">Reglas de diseño y copy para la IA<textarea data-kit="guide" rows="4" placeholder="Ej. títulos muy cortos que terminan en punto, minimalista, poco texto…">${esc(k.guide)}</textarea></label>
        <span class="lbl">Logos</span><div class="row" style="gap:10px">${LOGOS.map(([key, l]) => `<label class="klogo ${key.endsWith('light') ? 'dark' : ''}">${k[key] ? `<img src="/media/${esc(k[key])}" alt="">` : '<span>Subir</span>'}<small>${l}</small><input type="file" accept="image/png,image/svg+xml,image/webp" class="sr" data-logo="${key}"></label>`).join('')}</div>
        <span class="dim" style="font-size:12px">PNG con fondo transparente. El claro va sobre fotos y fondos oscuros.</span>
      </div>
      <div class="kitprev" style="--kb:${esc(k.bg)};--ki:${esc(k.ink)};--ka:${esc(k.accent)}">
        <div class="ks">${lg('logo')}<i class="kr"></i><b style="font-family:'${esc(k.title)}';${it}${up}">La carta.</b><p style="font-family:'${esc(k.body)}'">Mañana, tarde y noche.</p><small style="font-family:'${esc(k.label)}'">${esc(k.address || 'DIRECCIÓN')}</small></div>
        <div class="ks acc">${lg('logo_light')}<i class="kr"></i><b style="font-family:'${esc(k.title)}';${it}${up}">Dolce far niente.</b><small style="font-family:'${esc(k.label)}'">${esc(k.tagline || 'ENCABEZADO')}</small></div>
      </div></div></section>`;
}
function kitFromForm() {
  const k = kitOf(app.client);
  document.querySelectorAll('[data-kit]').forEach((i) => { k[i.dataset.kit] = i.type === 'checkbox' ? i.checked : i.value; });
  return k;
}
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.kit && t.tagName !== 'TEXTAREA' && t.type !== 'text') { app.client.brand_kit = kitFromForm(); const y = scrollY; renderClient(); scrollTo(0, y); }
  if (t.dataset && t.dataset.logo && t.files[0]) {
    const fd = new FormData(); fd.append('file', t.files[0]); fd.append('slot', t.dataset.logo);
    try { const kit = kitFromForm(); const r = await api('/clients/' + app.client.id + '/logo', { method: 'POST', body: fd }); app.client.brand_kit = { ...kit, [t.dataset.logo]: r.brand_kit[t.dataset.logo] }; const y = scrollY; renderClient(); scrollTo(0, y); toast('Logo subido · recuerda guardar el kit'); } catch (err) { toast(err.message); }
  }
});

// ================= DISEÑADOR DE SLIDES =================
// Plantillas basadas en las piezas que ya hace el estudio: frase sobre crema o color, foto con título, momento (hora + frase), foto con texto y cierre.
const TPL = { portada: 'Foto · título abajo', foto_arriba: 'Foto · título arriba', frase: 'Frase · claro', frase_color: 'Frase · color', centrado: 'Centrado', foto_texto: 'Foto + texto', momento: 'Momento', cierre: 'Cierre', lista: 'Lista · menú', libre: 'Libre' };
const TPL_OLD = { texto: 'frase', foto: 'foto_texto' };
const BGDEF = { portada: { color: 'ink', dim: 0.55, grad: 'bottom' }, foto_arriba: { color: 'ink', dim: 0.5, grad: 'top' }, frase: { color: 'bg' }, frase_color: { color: 'ink' }, centrado: { color: 'bg' }, foto_texto: { color: 'bg', box: [0.5, 1] }, momento: { color: 'ink', dim: 0.45 }, cierre: { color: 'ink' }, lista: { color: 'bg' }, libre: { color: 'ink', dim: 0.25, grad: 'bottom' } };
const PHOTO_TPL = ['portada', 'foto_arriba', 'foto_texto', 'momento', 'libre'];
const LOGO_DEF = { portada: false, foto_arriba: false, frase: true, frase_color: true, centrado: true, foto_texto: true, momento: false, cierre: true, lista: true, libre: false };
const COLOR = (k, v) => ({ bg: k.bg, ink: k.ink, accent: k.accent, white: '#FFFFFF', black: '#111111' }[v] || v || k.ink);
const showLogo = (sl) => (sl.logo == null ? LOGO_DEF[sl.tpl] : sl.logo);
// Medidas tomadas de las piezas de Garda (1080 × 1350): margen 108, logo de 300 px, rayita de 108 × 4 a 74 px del título,
// títulos en itálica de 138 px centrados en la pieza y pie en mayúsculas de 40 px con 12 px de espaciado.
function tplLayers(sl, H, c, kit) {
  const k = sl.content || {}, L = [], M = 108, W = 1080 - M * 2, lg = showLogo(sl), sy = (v) => Math.round(v * H / 1350);
  const T = (o) => L.push({ t: 'text', x: M, w: W, align: 'left', ...o });
  const title = (o) => T({ key: 'title', text: k.title, font: 'title', italic: true, lh: 1.13, ...o });
  if (sl.tpl === 'frase' || sl.tpl === 'frase_color') {
    const fg = sl.tpl === 'frase' ? 'ink' : 'bg';
    if (lg) L.push({ t: 'logo', which: sl.tpl === 'frase' ? 'dark' : 'light', x: M, y: sy(130), w: 300 });
    const one = !String(k.title || '').includes('\n') && String(k.title || '').length <= 13;
    title({ x: M - 4, w: 880, size: (one ? 160 : 140) * (H < 1200 ? 0.88 : 1), color: fg, vcenter: Math.round(H * 0.502) });
    L.push({ t: 'rule', x: M, w: 108, h: 4, color: 'accent', above: 'title', gap: 60 });
    T({ key: 'body', text: k.body, font: 'body', size: 36, color: fg, below: 'title', gap: 34, lh: 1.5, op: 0.85, w: 760 });
    T({ key: 'kicker', text: k.kicker || kit.address, font: 'label', size: 40, color: fg, upper: true, ls: 12.5, y: H - sy(114), anchor: 'bottom', lh: 1.55, w: 640 });
  } else if (sl.tpl === 'centrado') {
    if (lg) L.push({ t: 'logo', which: 'dark', x: 540 - 110, y: sy(120), w: 220 });
    title({ x: 90, w: 900, size: 104, color: 'ink', align: 'center', vcenter: Math.round(H * 0.47) });
    L.push({ t: 'rule', x: 540 - 40, w: 80, h: 3, color: 'accent', above: 'title', gap: 60 });
    T({ key: 'body', text: k.body, font: 'body', size: 34, color: 'ink', below: 'title', gap: 40, lh: 1.55, op: 0.85, align: 'center', x: 190, w: 700 });
    T({ key: 'kicker', text: k.kicker || kit.address, font: 'label', size: 26, color: 'accent', upper: true, ls: 8, y: H - sy(120), anchor: 'bottom', align: 'center', x: 90, w: 900 });
  } else if (sl.tpl === 'portada' || sl.tpl === 'libre') {
    if (lg) L.push({ t: 'logo', which: 'light', x: 82, y: sy(110), w: 240 });
    T({ key: 'kicker', text: k.kicker, font: 'label', size: 27, color: 'bg', upper: true, ls: 1, x: 82, y: H - sy(145), anchor: 'bottom', op: 0.82 });
    title({ x: 80, w: 900, size: 64, color: 'bg', above: 'kicker', gap: 20, lh: 1.15 });
    if (k.body) T({ key: 'body', text: k.body, font: 'body', size: 32, color: 'bg', above: 'title', gap: 26, lh: 1.5, op: 0.9, x: 82, w: 820 });
  } else if (sl.tpl === 'foto_arriba') {
    title({ x: 80, w: 900, size: 64, color: 'bg', y: sy(100), lh: 1.15 });
    T({ key: 'kicker', text: k.kicker, font: 'label', size: 27, color: 'bg', upper: true, ls: 1, x: 82, below: 'title', gap: 12, op: 0.82 });
    T({ key: 'body', text: k.body, font: 'body', size: 32, color: 'bg', below: 'kicker', gap: 26, lh: 1.5, op: 0.9, x: 82, w: 760 });
    if (lg) L.push({ t: 'logo', which: 'light', x: 82, y: H - sy(150), w: 220 });
  } else if (sl.tpl === 'foto_texto') {
    if (lg) L.push({ t: 'logo', which: 'dark', x: M, y: sy(96), w: 230 });
    if (kit.tagline) T({ key: 'tag', text: kit.tagline, font: 'label', size: 21, color: 'accent', upper: true, ls: 6, x: 540, w: 1080 - M - 540, y: sy(110), align: 'right' });
    L.push({ t: 'rule', x: M, y: sy(170), w: W, h: 2, color: 'ink', op: 0.55 });
    title({ x: M - 4, size: 104, color: 'ink', y: sy(212), lh: 1.08 });
    T({ key: 'body', text: k.body, font: 'body', size: 31, color: 'ink', below: 'title', gap: 28, lh: 1.55, op: 0.85, w: 820 });
    if (k.kicker) T({ key: 'kicker', text: k.kicker, font: 'label', size: 24, color: 'bg', upper: true, ls: 6, y: H - sy(64), anchor: 'bottom', op: 0.9 });
  } else if (sl.tpl === 'momento') {
    T({ key: 'title', text: k.title, font: 'label', size: 132, color: 'bg', y: Math.round(H * 0.6), anchor: 'bottom', lh: 1, x: 82 });
    T({ key: 'kicker', text: k.kicker, font: 'label', size: 24, color: 'bg', upper: true, ls: 8, below: 'title', gap: 22, op: 0.8, x: 86 });
    T({ key: 'body', text: k.body, font: 'title', italic: true, size: 60, color: 'bg', below: 'kicker', gap: 26, lh: 1.2, x: 82, w: 880 });
    if (lg) L.push({ t: 'logo', which: 'light', x: 82, y: H - sy(160), w: 220 });
  } else if (sl.tpl === 'cierre') {
    title({ x: 90, w: 900, size: 112, color: 'bg', align: 'center', vcenter: Math.round(H * 0.36) });
    L.push({ t: 'rule', x: 540 - 54, w: 108, h: 4, color: 'accent', above: 'title', gap: 66 });
    T({ key: 'body', text: k.body, font: 'body', size: 36, color: 'bg', below: 'title', gap: 38, align: 'center', lh: 1.5, op: 0.88, x: 150, w: 780 });
    T({ key: 'kicker', text: k.kicker, font: 'label', size: 27, color: 'accent', upper: true, ls: 9, below: 'body', gap: 44, align: 'center', x: 90, w: 900 });
    if (lg) L.push({ t: 'logo', which: 'light', lock: true, x: 540 - 190, y: H - sy(330), w: 380 });
  } else if (sl.tpl === 'lista') {
    // Menús, cartas y precios: logo, título, rayita y renglones «nombre | descripción | precio».
    if (lg) L.push({ t: 'logo', key: 'logo', which: 'dark', x: 540 - 120, y: sy(96), w: 240 });
    T({ key: 'kicker', text: k.kicker, font: 'label', size: 26, color: 'accent', upper: true, ls: 8, align: 'center', x: 90, w: 900, ...(lg ? { below: 'logo', gap: 44 } : { y: sy(120) }) });
    title({ x: 90, w: 900, size: 92, color: 'ink', align: 'center', below: 'kicker', gap: 22, lh: 1.1 });
    L.push({ t: 'rule', key: 'rule', x: 540 - 40, w: 80, h: 3, color: 'accent', below: 'title', gap: 40 });
    L.push({ t: 'list', key: 'body', text: k.body, size: 36, color: 'ink', below: 'rule', gap: 56, x: M, w: W, align: 'left' });
    T({ key: 'foot', text: kit.address, font: 'label', size: 22, color: 'ink', upper: true, ls: 6, op: 0.7, y: H - sy(80), anchor: 'bottom', align: 'center', x: 90, w: 900 });
  }
  return L;
}
function newSlide(tpl, content = {}, photo = null) { tpl = TPL_OLD[tpl] || tpl; if (!TPL[tpl]) tpl = 'frase'; return { tpl, content: { kicker: '', title: '', body: '', ...content }, bg: { ...BGDEF[tpl], photo: PHOTO_TPL.includes(tpl) ? photo : null, zoom: 1, fx: 0.5, fy: 0.5 }, layers: null }; }
const tw = (ctx, s, ls) => ctx.measureText(s).width + (ls ? ls * Math.max(0, [...s].length - 1) : 0);
function wrapLines(ctx, text, w, ls) {
  const out = [];
  String(text || '').split('\n').forEach((para) => { let line = ''; para.split(/\s+/).filter(Boolean).forEach((word) => { const t = line ? line + ' ' + word : word; if (tw(ctx, t, ls) > w && line) { out.push(line); line = word; } else line = t; }); out.push(line); });
  return out;
}
function fillSpaced(ctx, s, x, y, ls, align) {
  if (!ls) { ctx.textAlign = align; ctx.fillText(s, x, y); ctx.textAlign = 'left'; return; }
  const w = tw(ctx, s, ls); let cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  ctx.textAlign = 'left'; for (const ch of s) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + ls; }
}
const imgCache = new Map();
const getImg = (url) => { if (!url) return null; if (imgCache.has(url)) return imgCache.get(url); const im = new Image(); im.crossOrigin = 'anonymous'; const p = new Promise((r) => { im.onload = () => r(im); im.onerror = () => r(null); }); im.src = url; imgCache.set(url, p); return p; };
// Renglones de una lista: «nombre | descripción | precio». «# Sección» abre un apartado y un renglón vacío deja aire.
function listOps(ctx, L, kit) {
  const z = L.size || 36, col = L.color || 'ink', ctr = L.align === 'center', list = [], rules = [];
  const fN = `${kit.italic ? 'italic ' : ''}400 ${z}px "${kit.title}"`, fD = `400 ${Math.round(z * 0.6)}px "${kit.body}"`, fP = `400 ${Math.round(z * 0.78)}px "${kit.label}"`, fS = `400 ${Math.round(z * 0.62)}px "${kit.label}"`;
  const ax = ctr ? L.x + L.w / 2 : L.x, rx = L.x + L.w;
  let y = 0, first = true;
  for (const raw of String(L.text || '').split('\n')) {
    const line = raw.trim();
    if (!line) { y += z * 0.6; continue; }
    if (line.startsWith('#')) {
      if (!first) y += z * 0.7;
      const t = line.replace(/^#+\s*/, '').toUpperCase(); ctx.font = fS;
      list.push({ s: t, x: ax, y, font: fS, color: 'accent', ls: z * 0.18, al: ctr ? 'center' : 'left' });
      y += z * 0.62 * 1.3;
      if (!ctr) rules.push({ x: L.x, y: y + z * 0.12, w: L.w });
      y += z * 0.55; first = false; continue;
    }
    const [name = '', desc = '', price = ''] = line.split('|').map((x) => x.trim());
    ctx.font = fP; const pw = price ? ctx.measureText(price).width : 0;
    ctx.font = fN; const nl = wrapLines(ctx, name, ctr ? L.w : L.w - (price ? pw + 36 : 0), 0);
    nl.forEach((ln, j) => list.push({ s: ln, x: ax, y: y + j * z * 1.18, font: fN, color: col, al: ctr ? 'center' : 'left' }));
    if (price && !ctr) list.push({ s: price, x: rx, y: y + z * 0.12, font: fP, color: col, al: 'right' });
    y += nl.length * z * 1.18;
    if (desc) { ctx.font = fD; const dl = wrapLines(ctx, desc, ctr ? L.w * 0.86 : L.w * 0.82, 0); dl.forEach((ln, j) => list.push({ s: ln, x: ax, y: y + 4 + j * z * 0.6 * 1.4, font: fD, color: col, op: 0.72, al: ctr ? 'center' : 'left' })); y += 4 + dl.length * z * 0.6 * 1.4; }
    if (price && ctr) { list.push({ s: price, x: ax, y: y + 6, font: fP, color: 'accent', al: 'center' }); y += 6 + z * 0.78 * 1.2; }
    y += z * 0.62; first = false;
  }
  return { list, rules, h: Math.max(0, y - z * 0.62) };
}
async function drawSlide(ctx, sl, kit, H, c) {
  const bg = sl.bg || {};
  ctx.save(); ctx.clearRect(0, 0, 1080, H);
  ctx.fillStyle = COLOR(kit, bg.color || 'bg'); ctx.fillRect(0, 0, 1080, H);
  const im = await getImg(bg.photo);
  if (im) {
    const box = bg.box || (bg.boxH ? [0, bg.boxH] : [0, 1]);
    const bx = 0, by = Math.round(H * box[0]), bw = 1080, bh = Math.round(H * box[1]) - by;
    const sc = Math.max(bw / im.width, bh / im.height) * (bg.zoom || 1), iw = im.width * sc, ih = im.height * sc;
    const ox = bx + (bw - iw) * (bg.fx ?? 0.5), oy = by + (bh - ih) * (bg.fy ?? 0.5);
    ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); ctx.drawImage(im, ox, oy, iw, ih);
    if (bg.dim) {
      if (bg.grad) { const top = bg.grad === 'top', g = ctx.createLinearGradient(0, top ? by + bh * 0.55 : by + bh * 0.4, 0, top ? by : by + bh); g.addColorStop(0, 'rgba(18,8,9,0)'); g.addColorStop(1, `rgba(18,8,9,${Math.min(0.85, bg.dim)})`); ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = `rgba(18,8,9,${bg.dim * 0.22})`; ctx.fillRect(bx, by, bw, bh); }
      else { ctx.fillStyle = `rgba(18,8,9,${bg.dim})`; ctx.fillRect(bx, by, bw, bh); } }
    ctx.restore();
  }
  const layers = sl.layers || tplLayers(sl, H, c, kit), boxes = [], byKey = {};
  const ref = (r) => (typeof r === 'string' ? byKey[r] : boxes[r]);
  for (let i = 0; i < layers.length; i++) {
    const L = layers[i];
    if (L.t === 'rule') {
      const rh = L.h || 2, ra = L.above != null && ref(L.above), rb = L.below != null && ref(L.below);
      const ry = ra ? ra.ink - (L.gap || 0) - rh : rb ? rb.y + rb.h + (L.gap || 0) : L.y;
      ctx.globalAlpha = L.op ?? 1; ctx.fillStyle = COLOR(kit, L.color || 'accent'); ctx.fillRect(L.x, ry, L.w, rh); ctx.globalAlpha = 1;
      boxes.push({ x: L.x, y: ry, w: L.w, h: rh, ink: ry }); if (L.key) byKey[L.key] = boxes[i]; continue; }
    if (L.t === 'logo') {
      const light = L.which === 'light';
      const key = L.lock ? (light ? kit.lockup_light || kit.logo_light : kit.lockup || kit.logo) : (light ? kit.logo_light || kit.lockup_light : kit.logo || kit.lockup);
      const lim = key && await getImg('/media/' + key);
      if (lim) { const h = L.w * lim.height / lim.width; ctx.drawImage(lim, L.x, L.y, L.w, h); boxes.push({ x: L.x, y: L.y, w: L.w, h }); }
      else { const fs = Math.round(L.w / 7); ctx.font = `400 ${fs}px "${kit.label}"`; ctx.fillStyle = light ? '#fff' : COLOR(kit, 'ink'); ctx.textBaseline = 'top'; const nm = c.name.split(' ')[0].toUpperCase(); fillSpaced(ctx, nm, L.lock ? L.x + L.w / 2 : L.x, L.y, fs * 0.45, L.lock ? 'center' : 'left'); boxes.push({ x: L.x, y: L.y, w: L.w, h: fs }); }
      if (L.key) byKey[L.key] = boxes[i];
      continue;
    }
    if (L.t === 'list') {
      const ops = listOps(ctx, L, kit), h = ops.h;
      let y = L.y ?? 0;
      const rb = L.below != null && ref(L.below), ra = L.above != null && ref(L.above);
      if (rb) y = rb.h ? rb.y + rb.h + (L.gap || 0) : rb.y;
      if (ra) y = ra.y - (L.gap || 0) - h; else if (L.vcenter != null) y = L.vcenter - h / 2; else if (L.anchor === 'bottom') y -= h;
      ctx.textBaseline = 'top';
      for (const o of ops.list) { ctx.font = o.font; ctx.fillStyle = COLOR(kit, o.color); ctx.globalAlpha = o.op ?? 1; fillSpaced(ctx, o.s, o.x, y + o.y, o.ls || 0, o.al); }
      for (const r of ops.rules) { ctx.globalAlpha = 0.25; ctx.fillStyle = COLOR(kit, L.color); ctx.fillRect(r.x, y + r.y, r.w, 1.5); }
      ctx.globalAlpha = 1;
      boxes.push({ x: L.x, y, w: L.w, h, ink: y }); if (L.key) byKey[L.key] = boxes[i];
      continue;
    }
    const raw = (L.upper || (L.font === 'title' && kit.upper)) ? String(L.text || '').toUpperCase() : String(L.text || '');
    const fam = L.font === 'title' ? kit.title : L.font === 'label' ? kit.label : kit.body;
    const ital = L.italic && (L.font !== 'title' || kit.italic) ? 'italic ' : '';
    const wt = L.weight || 400;
    ctx.font = `${ital}${wt} ${L.size}px "${fam}"`;
    const ls = L.ls || 0, lines = raw.trim() ? wrapLines(ctx, raw, L.w, ls) : [], lh = L.size * (L.lh || 1.15), h = lines.length * lh;
    let y = L.y ?? 0;
    const rb = L.below != null && ref(L.below), ra = L.above != null && ref(L.above);
    if (rb) y = rb.h ? rb.y + rb.h + (L.gap || 0) : rb.y;
    if (ra) y = ra.y - (ra.h ? L.gap || 0 : 0) - h;
    else if (L.vcenter != null) y = L.vcenter - h / 2;
    else if (L.anchor === 'bottom') y -= h;
    ctx.fillStyle = COLOR(kit, L.color); ctx.globalAlpha = L.op ?? 1; ctx.textBaseline = 'top';
    const al = L.align || 'left', ax = al === 'center' ? L.x + L.w / 2 : al === 'right' ? L.x + L.w : L.x;
    lines.forEach((ln, j) => fillSpaced(ctx, ln, ax, y + j * lh + (lh - L.size) * 0.5, ls, al));
    ctx.globalAlpha = 1;
    // ink: donde empieza la letra (sin el interlineado), para colocar la rayita a la distancia exacta.
    boxes.push({ x: L.x, y, w: L.w, h, ink: y + (lh - L.size) * 0.5 + L.size * (L.font === 'label' ? 0.2 : -0.045) }); if (L.key) byKey[L.key] = boxes[i];
  }
  ctx.restore();
  return { layers, boxes };
}
// Se abre de dos formas: sin argumento, para los slides de la publicación abierta; con una pieza de la pestaña Diseño.
function openSlides(piece) {
  const P = piece && piece.id ? piece : null;
  const d = P ? { id: P.id, title: P.title, media: [], kind: 'foto' } : app.detail, c = app.client; if (!d) return;
  const kit = kitOf(c);
  const S = P ? (P.design && P.design.slides && P.design.slides.length ? JSON.parse(JSON.stringify(P.design)) : { slides: [] })
    : d.design && d.design.slides && d.design.slides.length ? JSON.parse(JSON.stringify(d.design)) : { ratio: isH(d) ? '9:16' : '4:5', slides: [] };
  if (P) { S.ratio = FMT[P.format] ? P.format : 'carta'; S.assets = S.assets || []; }
  const meta = P ? { title: P.title, status: P.status } : null;
  // Fotos a la mano: en una pieza, las suyas y las de la parrilla del cliente; en una publicación, su material.
  const photos = P ? [...S.assets.map((a, i) => ({ id: 'own' + i, url: a.url, own: true })),
    ...(app.posts || []).flatMap((x) => x.media.filter((m) => !m.video).map((m) => ({ id: m.id, url: m.url }))).slice(0, 30)]
    : d.media.filter((m) => !m.video);
  S.slides.forEach((sl) => { if (TPL_OLD[sl.tpl]) { const n = newSlide(sl.tpl, sl.content, sl.bg && sl.bg.photo); Object.assign(sl, n); } });
  let cur = 0, selL = -1, last = null, dirty = false, mode = S.slides.length ? 'simple' : 'ask';
  const aiOn = agentOn('slides');
  const H = () => (FMT[S.ratio] || FMT['4:5']).h;
  const el = document.createElement('div'); el.className = 'slides-ed';
  const EXP = P ? `${ic('up')}Descargar` : `${ic('up')}Exportar a la publicación`;
  el.innerHTML = (P ? `<div class="sd-bar"><div><span class="eyebrow">${esc(c.name)} · Diseño · ${esc(D_KIND[P.kind] || P.kind)}</span><input class="sd-title" id="sd-title" value="${esc(meta.title)}" aria-label="Nombre de la pieza" autocomplete="off"></div>
      <div class="row"><select id="sd-fmt" class="sd-sel" aria-label="Formato">${Object.entries(FMT).map(([k, v]) => `<option value="${k}" ${k === S.ratio ? 'selected' : ''}>${v.l}</option>`).join('')}</select>
      <select id="sd-st" class="sd-sel" aria-label="Estatus">${Object.entries(D_ST).map(([k, v]) => `<option value="${k}" ${k === meta.status ? 'selected' : ''}>${v}</option>`).join('')}</select>`
    : `<div class="sd-bar"><div><span class="eyebrow">${esc(c.name)} · ${code(d)} · ${esc(d.title)}</span><b>Slides de diseño</b></div>
      <div class="row"><div class="seg" id="sd-ratio"><button data-r="4:5">4:5</button><button data-r="1:1">1:1</button><button data-r="9:16">9:16</button></div>`) + `
      <button class="btn sm" data-s="mode" id="sd-mode"></button>
      <button class="btn sm" data-s="save">Guardar</button><button class="btn sm pri" data-s="export">${EXP}</button><button class="iconbtn" data-s="close" aria-label="Cerrar">${ic('x')}</button></div></div>
    <div class="sd-ask" id="sd-ask"></div>
    <div class="sd-simple" id="sd-simple"><div class="sd-row" id="sd-row"></div>
      <form class="sd-prompt" id="sd-chat"><span class="ci" style="background:var(--tint);color:var(--accent)">${ic('spark')}</span><input name="q" autocomplete="off" placeholder="${aiOn ? 'Pide un cambio: «el 2 en vino», «título más corto», «agrega uno con el horario»…' : 'Prende el agente «Diseñador de carruseles» para pedir cambios'}" ${aiOn ? '' : 'disabled'}><button class="btn sm pri" ${aiOn ? '' : 'disabled'}>Aplicar</button></form>
      <div class="sd-msg" id="sd-msg"></div></div>
    <div class="sd-body"><aside class="sd-list" id="sd-list"></aside><div class="sd-stage" id="sd-stage"><canvas id="sd-cv"></canvas></div><aside class="sd-panel" id="sd-panel"></aside></div>`;
  document.body.appendChild(el);
  const cv = el.querySelector('#sd-cv'), ctx = cv.getContext('2d'), stage = el.querySelector('#sd-stage');
  const setMode = (m) => { mode = m; el.dataset.mode = m; const b = el.querySelector('#sd-mode'); b.style.display = m === 'ask' ? 'none' : ''; b.innerHTML = m === 'detail' ? `${ic('grid')}Ver todos` : `${ic('pen')}Editar a detalle`; el.querySelector('.sd-bar [data-s="export"]').disabled = !S.slides.length; if (m === 'ask') ask(); if (m === 'simple') row(); if (m === 'detail') { panel(); render(); thumbs(); } };
  const ask = () => {
    const ex = P ? ['Carta navideña: cena de Nochebuena en tres tiempos con precio por persona', 'Flyer de la posada: fecha, horario, dirección y una foto del lugar', 'Tarjeta de felicitación de fin de año para clientes, frente y vuelta']
      : [`Carrusel de 4 para el café para llevar: portada con foto, una frase en ${'vino'}, el horario y cierre`, 'Tres slides de la terraza, muy minimalistas, con frase en italiano', 'Momentos del día: mañana, tarde y noche con la hora grande'];
    el.querySelector('#sd-ask').innerHTML = `<form class="sd-askc" id="sd-askf"><span class="eyebrow">Con el diseño de ${esc(c.name)}${P ? ' · ' + esc(FMT[S.ratio].l) : ''}</span><h2>${P ? '¿Cómo va la pieza?' : '¿Qué carrusel necesitas?'}</h2>
      <textarea name="q" rows="3" placeholder="Descríbelo como se lo dirías al equipo…" ${aiOn ? '' : 'disabled'}>${esc(S.lastAsk || (P ? P.brief : '') || '')}</textarea>
      <div class="sd-ex">${ex.map((x) => `<button type="button" data-s="ex">${esc(x)}</button>`).join('')}</div>
      <div class="between"><label class="row mu" style="gap:8px;font-size:13px">${P ? 'Páginas' : 'Slides'} <select name="n" style="width:auto"><option value="">Que lo decida la IA</option>${(P ? [1, 2, 3, 4] : [2, 3, 4, 5, 6, 8]).map((n) => `<option>${n}</option>`).join('')}</select></label>
      <div class="row"><button type="button" class="btn ghost" data-s="blank">Empezar en blanco</button><button class="btn pri" ${aiOn ? '' : 'disabled'}>${ic('spark')}Generar</button></div></div>
      ${aiOn ? `<span class="dim" style="font-size:12px">${P ? 'Usa el kit de marca, el brief y las fotos de la pieza.' : `Usa el kit de marca, el copy y las fotos de ${code(d)}.`} Luego lo ajustas pidiéndolo o a detalle.</span>` : '<span class="dim" style="font-size:12px">Para generarlo con IA prende el agente «Diseñador de carruseles» en Agentes.</span>'}</form>`;
  };
  const row = async () => {
    const r = el.querySelector('#sd-row');
    r.innerHTML = S.slides.map((_, i) => `<button class="sd-card" data-s="open" data-i="${i}" aria-label="Editar slide ${i + 1}"><canvas width="540" height="${H() / 2}"></canvas><span>${i + 1} · ${esc(TPL[S.slides[i].tpl] || '')}</span></button>`).join('') + `<button class="sd-card add" data-s="addsimple">${ic('plus')}<span>${P ? 'Agregar página' : 'Agregar slide'}</span></button>`;
    const cvs = r.querySelectorAll('canvas');
    for (let i = 0; i < S.slides.length; i++) { const x = cvs[i].getContext('2d'); x.setTransform(0.5, 0, 0, 0.5, 0, 0); await drawSlide(x, S.slides[i], kit, H(), c); }
  };
  const fit = () => { if (mode !== 'detail') return; const hh = H(), sw = stage.clientWidth - 32, sh = stage.clientHeight - 32, k = Math.min(sw / 1080, sh / hh); cv.style.width = Math.floor(1080 * k) + 'px'; cv.style.height = Math.floor(hh * k) + 'px'; };
  const render = async () => { if (!S.slides[cur]) return; cv.width = 1080; cv.height = H(); fit(); last = await drawSlide(ctx, S.slides[cur], kit, H(), c);
    if (selL >= 0 && last.boxes[selL]) { const b = last.boxes[selL]; ctx.save(); ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.strokeRect(b.x - 12, b.y - 12, b.w + 24, Math.max(b.h, 20) + 24); ctx.restore(); } };
  const thumbs = async () => {
    const list = el.querySelector('#sd-list');
    list.innerHTML = S.slides.map((_, i) => `<div class="sd-th ${i === cur ? 'on' : ''}"><button data-s="go" data-i="${i}" aria-label="Slide ${i + 1}"><canvas width="216" height="${H() / 5}"></canvas></button><span>${i + 1}</span><span class="sd-thx">${i ? `<button data-s="up" data-i="${i}" aria-label="Subir">${ic('left')}</button>` : ''}<button data-s="dup" data-i="${i}" aria-label="Duplicar">${ic('copyi')}</button>${S.slides.length > 1 ? `<button data-s="del" data-i="${i}" aria-label="Borrar">${ic('trash')}</button>` : ''}</span></div>`).join('')
      + `<div class="sd-add"><span class="lbl">Agregar</span>${Object.entries(TPL).map(([k, v]) => `<button class="btn sm" data-s="add" data-t="${k}">${ic('plus')}${v}</button>`).join('')}</div>`;
    const cvs = list.querySelectorAll('canvas');
    for (let i = 0; i < S.slides.length; i++) { const x = cvs[i].getContext('2d'); x.setTransform(0.2, 0, 0, 0.2, 0, 0); await drawSlide(x, S.slides[i], kit, H(), c); }
  };
  const panel = () => {
    const sl = S.slides[cur]; if (!sl) return; const bg = sl.bg, L = sl.layers && selL >= 0 ? sl.layers[selL] : null;
    const LBL = { kicker: sl.tpl === 'momento' ? 'Etiqueta (ej. MAÑANA)' : 'Etiqueta', title: sl.tpl === 'momento' ? 'Hora o dato grande' : 'Título', body: sl.tpl === 'momento' ? 'Frase' : sl.tpl === 'lista' ? 'Renglones' : 'Texto' };
    const field = (k, rows) => `<label>${LBL[k]}<textarea data-c="${k}" rows="${rows}">${esc(sl.content[k] || '')}</textarea></label>`;
    const LHINT = '<span class="dim" style="font-size:12px">Un renglón por línea: nombre | descripción | precio. Empieza con # para un título de sección; deja una línea vacía para separar.</span>';
    const colorBtns = (cur0, attr) => `<div class="sd-colors">${['bg', 'ink', 'accent', 'white', 'black'].map((v) => `<button data-${attr}="${v}" class="${cur0 === v ? 'on' : ''}" style="background:${COLOR(kit, v)}" aria-label="${v}"></button>`).join('')}</div>`;
    el.querySelector('#sd-panel').innerHTML = `
      <div class="sd-sec"><span class="lbl">Plantilla</span><div class="sd-tpls">${Object.entries(TPL).map(([k, v]) => `<button data-s="tpl" data-t="${k}" class="${sl.tpl === k ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      ${sl.layers ? `<div class="sd-sec"><div class="between"><span class="lbl">Textos y capas</span><button class="btn sm ghost" data-s="reset">Volver a la plantilla</button></div>
        <div class="sd-layers">${sl.layers.map((x, i) => x.t === 'rule' ? '' : `<button data-s="sel" data-i="${i}" class="${i === selL ? 'on' : ''}">${x.t === 'logo' ? 'Logo' : esc((x.text || 'Texto vacío').slice(0, 34))}</button>`).join('')}</div>
        <button class="btn sm" data-s="addtext">${ic('plus')}Agregar texto</button></div>
        ${L ? `<div class="sd-sec">${L.t === 'list' ? `<label>Renglones<textarea data-l="text" rows="10">${esc(L.text || '')}</textarea></label>${LHINT}
          <label>Alineación<select data-l="align">${['left', 'center'].map((v, j) => `<option value="${v}" ${(L.align || 'left') === v ? 'selected' : ''}>${['Precios a la derecha', 'Centrado'][j]}</option>`).join('')}</select></label>
          <label>Tamaño <input type="range" data-l="size" min="18" max="80" value="${L.size}"></label>
          <label>Ancho <input type="range" data-l="w" min="300" max="1080" value="${L.w}"></label>
          <span class="lbl">Color</span>${colorBtns(L.color, 'lc')}`
          : L.t === 'text' ? `<label>Texto<textarea data-l="text" rows="3">${esc(L.text || '')}</textarea></label>
          <div class="sd-two"><label>Tipografía<select data-l="font"><option value="title" ${L.font === 'title' ? 'selected' : ''}>Títulos · ${esc(kit.title)}</option><option value="body" ${L.font === 'body' ? 'selected' : ''}>Textos · ${esc(kit.body)}</option><option value="label" ${L.font === 'label' ? 'selected' : ''}>Etiquetas · ${esc(kit.label)}</option></select></label>
          <label>Alineación<select data-l="align">${['left', 'center', 'right'].map((v, j) => `<option value="${v}" ${(L.align || 'left') === v ? 'selected' : ''}>${['Izquierda', 'Centro', 'Derecha'][j]}</option>`).join('')}</select></label></div>
          <label>Tamaño <input type="range" data-l="size" min="16" max="220" value="${L.size}"></label>
          <label>Ancho <input type="range" data-l="w" min="160" max="1080" value="${L.w}"></label>
          <label>Espaciado de letras <input type="range" data-l="ls" min="0" max="24" value="${L.ls || 0}"></label>
          <span class="lbl">Color</span>${colorBtns(L.color, 'lc')}
          <div class="row" style="gap:14px"><label class="row mu" style="gap:8px;font-size:13px;flex-direction:row"><input type="checkbox" data-l="upper" ${L.upper ? 'checked' : ''} style="width:auto"> Mayúsculas</label><label class="row mu" style="gap:8px;font-size:13px;flex-direction:row"><input type="checkbox" data-l="italic" ${L.italic ? 'checked' : ''} style="width:auto"> Itálica</label></div>`
          : `<label>Tamaño del logo <input type="range" data-l="w" min="60" max="700" value="${L.w}"></label><label>Versión<select data-l="which"><option value="light" ${L.which === 'light' ? 'selected' : ''}>Claro</option><option value="dark" ${L.which !== 'light' ? 'selected' : ''}>Oscuro</option></select></label>`}
          <button class="btn sm ghost danger" data-s="dell">${ic('trash')}Quitar</button></div>` : ''}`
      : `<div class="sd-sec">${sl.tpl === 'momento' ? field('title', 1) + field('kicker', 1) + field('body', 2) : sl.tpl === 'lista' ? field('kicker', 1) + field('title', 2) + field('body', 12) + LHINT : field('kicker', 1) + field('title', 2) + field('body', 3)}
        <span class="dim" style="font-size:12px">Toca un texto en el slide para moverlo libremente.</span></div>`}
      <div class="sd-sec"><span class="lbl">Fondo</span>${colorBtns(bg.color, 'bc')}
        <div class="sd-photos"><button data-s="nophoto" class="${bg.photo ? '' : 'on'}">Sin foto</button>${photos.map((m) => `<button data-s="photo" data-id="${m.id}" class="${bg.src === m.id || bg.photo === m.url ? 'on' : ''}"><img src="${esc(m.url)}" alt=""></button>`).join('')}<label class="sd-upl">${ic('up')}<input type="file" accept="image/*" class="sr" id="sd-file"></label></div>
        ${bg.photo ? `<label>Zoom <input type="range" data-b="zoom" min="1" max="3" step="0.01" value="${bg.zoom || 1}"></label><label>Oscurecer <input type="range" data-b="dim" min="0" max="0.8" step="0.02" value="${bg.dim || 0}"></label><span class="dim" style="font-size:12px">Arrastra la foto en el slide para acomodarla.</span>` : ''}</div>
      <label class="row mu sd-sec" style="gap:8px;font-size:13px;flex-direction:row"><input type="checkbox" data-s="logo" ${showLogo(sl) ? 'checked' : ''} style="width:auto"> Mostrar logo</label>`;
  };
  const refresh = async () => { dirty = true; if (mode === 'detail') { panel(); await render(); thumbs(); } else if (mode === 'simple') row(); };
  const materialize = () => { const sl = S.slides[cur]; if (sl.layers) return; sl.layers = last.layers.map((L, i) => { const b = last.boxes[i] || {}; const o = { ...L }; delete o.below; delete o.above; delete o.gap; if (o.t === 'text' || o.t === 'list') { o.y = b.y; o.anchor = null; o.vcenter = null; } if (o.t === 'rule') o.y = b.y; return o; }); };
  let drag = null;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * 1080 / r.width, y: (e.clientY - r.top) * H() / r.height }; };
  cv.onpointerdown = (e) => { if (!last) return; const p = pt(e); cv.setPointerCapture(e.pointerId);
    const hit = last.boxes.map((b, i) => [b, i]).reverse().find(([b, i]) => last.layers[i].t !== 'rule' && b.h > 0 && p.x >= b.x - 16 && p.x <= b.x + b.w + 16 && p.y >= b.y - 16 && p.y <= b.y + Math.max(b.h, 24) + 16);
    const sl = S.slides[cur];
    if (hit) { materialize(); selL = hit[1]; const L = sl.layers[selL]; drag = { k: 'l', p, x: L.x, y: L.y }; panel(); render(); }
    else if (sl.bg.photo) { selL = -1; drag = { k: 'b', p, fx: sl.bg.fx ?? 0.5, fy: sl.bg.fy ?? 0.5 }; }
    else { selL = -1; panel(); render(); } };
  cv.onpointermove = (e) => { if (!drag) return; const p = pt(e), sl = S.slides[cur];
    if (drag.k === 'l') { const L = sl.layers[selL]; L.x = Math.round(drag.x + p.x - drag.p.x); L.y = Math.round(drag.y + p.y - drag.p.y); }
    else { sl.bg.fx = Math.min(1, Math.max(0, drag.fx - (p.x - drag.p.x) / 900)); sl.bg.fy = Math.min(1, Math.max(0, drag.fy - (p.y - drag.p.y) / 900)); }
    dirty = true; render(); };
  cv.onpointerup = () => { if (drag) { drag = null; thumbs(); } };
  const useMedia = async (m) => { const r = await api((P ? '/designs/' : '/posts/') + d.id + '/asset', { method: 'POST', body: { media_id: m.id } }); if (P) S.assets.push({ url: r.url }); return r.url; };
  const done = async () => { el.remove(); window.removeEventListener('resize', fit); document.removeEventListener('keydown', key, true);
    if (P && app.view === 'cliente' && app.ctab === 'diseno') { app.designs = await api('/clients/' + c.id + '/designs'); renderClient(); } };
  const close = async () => { if (dirty && !(await askConfirm({ title: '¿Salir sin guardar?', text: 'Hay cambios en los slides que no se han guardado.', ok: 'Salir sin guardar' }))) return; done(); };
  const key = (e) => { if (e.key === 'Escape' && !document.querySelector('.cscrim')) { e.stopPropagation(); close(); } };
  document.addEventListener('keydown', key, true);
  window.addEventListener('resize', fit);
  const save = async () => {
    for (const sl of S.slides) { const m = sl.bg.photo && photos.find((x) => x.url === sl.bg.photo); if (m && !m.own) { sl.bg.photo = await useMedia(m); sl.bg.src = m.id; } }
    if (P) {
      const keep = { ...S }; delete keep._t;
      Object.assign(P, await api('/designs/' + P.id, { method: 'PATCH', body: { design: keep, title: meta.title, status: meta.status, format: S.ratio } }));
      // Miniatura de la primera página para la galería.
      if (S.slides.length) { const k = 0.4, off = document.createElement('canvas'); off.width = Math.round(1080 * k); off.height = Math.round(H() * k); const ox = off.getContext('2d'); ox.setTransform(k, 0, 0, k, 0, 0); await drawSlide(ox, S.slides[0], kit, H(), c);
        const blob = await new Promise((r) => off.toBlob(r, 'image/jpeg', 0.85)); const fd = new FormData(); fd.append('file', new File([blob], 'portada.jpg', { type: 'image/jpeg' })); await api('/designs/' + P.id + '/cover', { method: 'POST', body: fd }); }
      dirty = false; return;
    }
    app.detail = await api('/posts/' + d.id, { method: 'PATCH', body: { design: S } }); dirty = false;
  };
  // Páginas en alta: las impresas salen a la escala de su formato (≈300 dpi).
  const renderPages = async (type) => {
    const sc = (FMT[S.ratio] || {}).sc || 1, off = document.createElement('canvas'); off.width = Math.round(1080 * sc); off.height = Math.round(H() * sc); const ox = off.getContext('2d');
    const base = slugName(meta ? meta.title : d.title), out = [];
    for (let j = 0; j < S.slides.length; j++) { ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, off.width, off.height); ox.setTransform(sc, 0, 0, sc, 0, 0); await drawSlide(ox, S.slides[j], kit, H(), c);
      const blob = await new Promise((r) => off.toBlob(r, type, 0.93)); out.push({ blob, name: `${base}${S.slides.length > 1 ? '_' + (j + 1) : ''}.${type === 'image/png' ? 'png' : 'jpg'}` }); }
    return { out, w: off.width, h: off.height };
  };
  // Pedirle a la IA: crear desde una descripción o ajustar lo que ya hay.
  const runAI = async (q, n, revise) => {
    const body = P ? { design_id: d.id, instruction: q, photos: photos.length } : { post_id: d.id, instruction: q, photos: photos.length };
    if (n) body.n = +n;
    if (revise) body.current = S.slides.map((x) => ({ tpl: x.tpl, kicker: x.content.kicker, title: x.content.title, body: x.content.body, photo: !!x.bg.photo, color: x.bg.color }));
    const r = await api('/agents/slides/run', { method: 'POST', body });
    if (!r.slides || !r.slides.length) throw new Error('El agente no regresó slides. Intenta de nuevo.');
    let k = 0; const pick = () => (photos.length ? photos[k++ % photos.length].url : null);
    S.slides = r.slides.map((x, i) => {
      const old = revise && S.slides[i];
      const ns = newSlide(x.tpl, { kicker: x.kicker || '', title: x.title || '', body: x.body || '' }, null);
      if (PHOTO_TPL.includes(ns.tpl)) { const pi = Number(x.photo); ns.bg.photo = pi >= 1 && photos[pi - 1] ? photos[pi - 1].url : (old && old.bg.photo) || pick(); }
      if (old && old.tpl === ns.tpl) { ns.bg = { ...old.bg, photo: ns.bg.photo }; if (old.logo != null) ns.logo = old.logo; }
      if (x.bg && ['bg', 'ink', 'accent', 'white', 'black'].includes(x.bg)) ns.bg.color = x.bg;
      return ns;
    });
    dirty = true; cur = 0; selL = -1;
    el.querySelector('#sd-msg').textContent = r.message || '';
  };
  el.addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target, q = f.q.value.trim(), b = f.querySelector('.btn.pri');
    if (!q) { f.q.focus(); return; }
    b.disabled = true; const old = b.innerHTML; b.innerHTML = 'Diseñando…'; el.classList.add('busy');
    try { if (f.id === 'sd-askf') { S.lastAsk = q; await runAI(q, f.n.value, false); setMode('simple'); } else { await runAI(q, null, true); f.q.value = ''; row(); } }
    catch (err) { toast(err.message); }
    el.classList.remove('busy'); b.disabled = false; b.innerHTML = old;
  });
  el.addEventListener('input', (e) => { const t = e.target, sl = S.slides[cur]; if (mode !== 'detail') return;
    if (t.dataset.c) { sl.content[t.dataset.c] = t.value; dirty = true; render(); clearTimeout(S._t); S._t = setTimeout(thumbs, 400); }
    else if (t.dataset.l && t.type !== 'checkbox' && t.tagName !== 'SELECT') { const L = sl.layers[selL]; L[t.dataset.l] = t.type === 'range' ? +t.value : t.value; if (t.dataset.l === 'text') { const lb = el.querySelector(`.sd-layers [data-i="${selL}"]`); if (lb) lb.textContent = t.value.slice(0, 34) || 'Texto vacío'; } dirty = true; render(); clearTimeout(S._t); S._t = setTimeout(thumbs, 400); }
    else if (t.dataset.b) { sl.bg[t.dataset.b] = +t.value; dirty = true; render(); clearTimeout(S._t); S._t = setTimeout(thumbs, 400); } });
  el.addEventListener('change', async (e) => { const t = e.target, sl = S.slides[cur]; if (mode !== 'detail') return;
    if (t.dataset.l && (t.tagName === 'SELECT' || t.type === 'checkbox')) { sl.layers[selL][t.dataset.l] = t.type === 'checkbox' ? t.checked : t.value; refresh(); }
    else if (t.dataset.s === 'logo') { sl.logo = t.checked; if (sl.layers && !t.checked) sl.layers = sl.layers.filter((x) => x.t !== 'logo'); else if (sl.layers) sl.layers = null; selL = -1; refresh(); }
    else if (t.id === 'sd-file' && t.files[0]) { const fd = new FormData(); fd.append('file', t.files[0]); toast('Subiendo foto…'); try { const r = await api((P ? '/designs/' : '/posts/') + d.id + '/asset', { method: 'POST', body: fd }); if (P) { S.assets.push({ url: r.url }); photos.unshift({ id: 'own' + Date.now(), url: r.url, own: true }); } sl.bg.photo = r.url; sl.bg.src = null; if (!PHOTO_TPL.includes(sl.tpl)) { sl.bg.dim = 0.45; } refresh(); } catch (err) { toast(err.message); } } });
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-s],[data-r],[data-lc],[data-bc]'); if (!b || b.closest('form') && b.tagName === 'BUTTON' && !b.dataset.s) return;
    const sl = S.slides[cur], s = b.dataset.s, i = +b.dataset.i;
    try {
      if (b.dataset.r) { S.ratio = b.dataset.r; el.querySelectorAll('#sd-ratio button').forEach((x) => x.classList.toggle('on', x === b)); return refresh(); }
      if (b.dataset.lc) { sl.layers[selL].color = b.dataset.lc; return refresh(); }
      if (b.dataset.bc) { sl.bg.color = b.dataset.bc; return refresh(); }
      if (s === 'close') close();
      else if (s === 'mode') setMode(mode === 'detail' ? 'simple' : 'detail');
      else if (s === 'ex') { const ta = el.querySelector('#sd-askf textarea'); ta.value = b.textContent; ta.focus(); }
      else if (s === 'blank') { S.slides = P ? blankPiece(P.kind, d.title, kit, photos[0] && photos[0].url) : [newSlide('portada', { title: d.title }, photos[0] && photos[0].url), newSlide('frase', { title: 'Título.' }), newSlide('cierre', { title: 'Te esperamos.', kicker: kit.address })]; cur = 0; dirty = true; setMode('detail'); }
      else if (s === 'open') { cur = i; selL = -1; setMode('detail'); }
      else if (s === 'addsimple') { S.slides.push(newSlide('frase', { title: 'Título.' })); cur = S.slides.length - 1; dirty = true; setMode('detail'); }
      else if (s === 'go') { cur = i; selL = -1; panel(); render(); thumbs(); }
      else if (s === 'add') { const ph = photos[S.slides.length % Math.max(1, photos.length)]; S.slides.splice(cur + 1, 0, newSlide(b.dataset.t, { title: 'Título.' }, ph && ph.url)); cur++; selL = -1; refresh(); }
      else if (s === 'dup') { S.slides.splice(i + 1, 0, JSON.parse(JSON.stringify(S.slides[i]))); cur = i + 1; refresh(); }
      else if (s === 'up' && i > 0) { [S.slides[i - 1], S.slides[i]] = [S.slides[i], S.slides[i - 1]]; cur = i - 1; refresh(); }
      else if (s === 'del') { if (await askConfirm({ title: `¿Borrar el slide ${i + 1}?`, text: 'Se quita del diseño.', ok: 'Sí, borrar' })) { S.slides.splice(i, 1); cur = Math.min(cur, S.slides.length - 1); selL = -1; if (!S.slides.length) setMode('ask'); else refresh(); } }
      else if (s === 'tpl') { const ns = newSlide(b.dataset.t, sl.content, sl.bg.photo || (photos[0] && photos[0].url)); S.slides[cur] = ns; selL = -1; refresh(); }
      else if (s === 'reset') { sl.layers = null; selL = -1; refresh(); }
      else if (s === 'sel') { selL = i; panel(); render(); }
      else if (s === 'dell') { sl.layers.splice(selL, 1); selL = -1; refresh(); }
      else if (s === 'addtext') { sl.layers.push({ t: 'text', text: 'Texto nuevo', font: 'body', size: 48, color: sl.bg.photo ? 'white' : 'ink', x: 100, y: Math.round(H() / 2), w: 880, align: 'left' }); selL = sl.layers.length - 1; refresh(); }
      else if (s === 'nophoto') { sl.bg.photo = null; sl.bg.src = null; refresh(); }
      else if (s === 'photo') { const m = photos.find((x) => x.id === b.dataset.id); sl.bg.photo = m.url; sl.bg.src = m.id; if (!sl.bg.dim && !PHOTO_TPL.includes(sl.tpl)) sl.bg.dim = 0.45; refresh(); }
      else if (s === 'save') { b.disabled = true; await save(); b.disabled = false; toast('Slides guardados'); }
      else if (s === 'export' && P) {
        const how = await askDownload(!!FMT[S.ratio].paper);
        if (!how) return;
        b.disabled = true; b.textContent = 'Preparando…';
        await save();
        const { out, w, h } = await renderPages(how === 'png' ? 'image/png' : 'image/jpeg');
        const fd = new FormData(); out.forEach((x) => fd.append('file', new File([x.blob], x.name, { type: x.blob.type })));
        Object.assign(P, await api('/designs/' + P.id + '/files', { method: 'POST', body: fd }));
        if (how === 'pdf') await printPages(out.map((x) => x.blob), FMT[S.ratio].paper || `${w}px ${h}px`, meta.title);
        else await downloadFiles(out, meta.title);
        b.disabled = false; b.innerHTML = EXP; toast(how === 'pdf' ? 'Elige «Guardar como PDF» en la ventana de impresión' : `${out.length} archivo${out.length === 1 ? '' : 's'} descargado${out.length === 1 ? '' : 's'} y guardado${out.length === 1 ? '' : 's'} en la pieza`);
      }
      else if (s === 'export') {
        const ok = await askChoice(d.media.length);
        if (!ok) return;
        b.disabled = true; b.textContent = 'Exportando…';
        await save();
        const files = [], off = document.createElement('canvas'); off.width = 1080; off.height = H(); const ox = off.getContext('2d');
        for (let j = 0; j < S.slides.length; j++) { await drawSlide(ox, S.slides[j], kit, H(), c); const blob = await new Promise((r) => off.toBlob(r, 'image/jpeg', 0.92)); files.push(new File([blob], `${code(d)}_slide_${j + 1}.jpg`, { type: 'image/jpeg' })); }
        if (ok === 'replace') for (const m of app.detail.media) await api('/media/' + m.id, { method: 'DELETE' });
        const fd = new FormData(); files.forEach((x) => fd.append('file', x));
        app.detail = await api('/posts/' + d.id + '/media', { method: 'POST', body: fd });
        if (S.slides.length > 1 && app.detail.kind === 'foto') app.detail = await api('/posts/' + d.id, { method: 'PATCH', body: { kind: 'carr' } });
        app.posts = await api('/clients/' + c.id + '/posts'); dirty = false; done(); renderClient(); toast(`${files.length} slides agregados a ${code(d)}`);
      }
    } catch (err) { toast(err.message); if (s === 'export') { b.disabled = false; b.innerHTML = EXP; } }
  });
  const askChoice = (n) => new Promise((res) => {
    if (!n) return res('add');
    const m = document.createElement('div'); m.className = 'cscrim';
    m.innerHTML = `<div class="confirm" role="alertdialog" aria-modal="true"><span class="ci" style="background:var(--tint);color:var(--accent)">${ic('layers')}</span><h3>¿Cómo los agregamos?</h3><p>La publicación ya tiene ${n} archivo${n === 1 ? '' : 's'}. Las fotos que usan los slides quedan guardadas aparte.</p><div class="row" style="flex-wrap:wrap"><button class="btn" data-c="">Cancelar</button><button class="btn" data-c="add">Agregar al final</button><button class="btn pri" data-c="replace">Reemplazar material</button></div></div>`;
    m.addEventListener('click', (e) => { const x = e.target.closest('[data-c]'); if (x || e.target === m) { m.remove(); res(x ? x.dataset.c : ''); } });
    document.body.appendChild(m);
  });
  const askDownload = (print) => new Promise((res) => {
    const m = document.createElement('div'); m.className = 'cscrim';
    m.innerHTML = `<div class="confirm" role="alertdialog" aria-modal="true"><span class="ci" style="background:var(--tint);color:var(--accent)">${ic('up')}</span><h3>¿En qué formato?</h3><p>${print ? 'Para imprimir conviene el PDF: sale a la medida del papel y en alta.' : 'PNG para redes o pantallas; JPG si necesitas que pese menos.'} Las imágenes quedan guardadas en la pieza para descargarlas después.</p><div class="row" style="flex-wrap:wrap"><button class="btn" data-c="">Cancelar</button><button class="btn" data-c="jpg">JPG</button><button class="btn ${print ? '' : 'pri'}" data-c="png">PNG</button><button class="btn ${print ? 'pri' : ''}" data-c="pdf">PDF</button></div></div>`;
    m.addEventListener('click', (e) => { const x = e.target.closest('[data-c]'); if (x || e.target === m) { m.remove(); res(x ? x.dataset.c : ''); } });
    document.body.appendChild(m);
  });
  if (P) {
    el.querySelector('#sd-title').addEventListener('input', (e) => { meta.title = e.target.value; dirty = true; });
    el.querySelector('#sd-st').addEventListener('change', (e) => { meta.status = e.target.value; dirty = true; });
    el.querySelector('#sd-fmt').addEventListener('change', (e) => { S.ratio = e.target.value; if (mode === 'ask') { dirty = true; ask(); } else refresh(); });
  }
  el.querySelectorAll('#sd-ratio button').forEach((x) => x.classList.toggle('on', x.dataset.r === S.ratio));
  ensureFonts(kit).then(() => setMode(mode));
}
const slugName = (t) => String(t || 'pieza').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pieza';
// Punto de partida según el tipo de pieza.
function blankPiece(kind, title, kit, photo) {
  if (kind === 'carta') return [newSlide('lista', { kicker: 'Menú', title, body: '# Entrada\nPlatillo | Descripción breve | $000\n\n# Plato fuerte\nPlatillo | Descripción breve | $000\nPlatillo | Descripción breve | $000\n\n# Postre\nPlatillo | Descripción breve | $000' })];
  if (kind === 'tarjeta') return [newSlide('frase_color', { title, kicker: kit.address }), newSlide('centrado', { title: 'Gracias por\neste año.', body: 'Un mensaje breve para tus clientes.' })];
  if (kind === 'invitacion') return [newSlide(photo ? 'portada' : 'frase', { title, kicker: 'Fecha · hora', body: '' }, photo), newSlide('centrado', { title: 'Te esperamos.', body: 'Detalles del evento.', kicker: kit.address })];
  return [newSlide(photo ? 'portada' : 'frase', { title, kicker: kit.address }, photo)];
}
// PDF sin librerías: las páginas van a un iframe con @page a la medida y se abre la ventana de imprimir.
async function printPages(blobs, paper, title) {
  const urls = blobs.map((b) => URL.createObjectURL(b));
  const fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(fr);
  const doc = fr.contentDocument;
  doc.open(); doc.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>@page{size:${paper};margin:0}html,body{margin:0;padding:0}img{display:block;width:100vw;height:100vh;object-fit:contain;break-after:page}img:last-child{break-after:auto}</style></head><body>${urls.map((u) => `<img src="${u}" alt="">`).join('')}</body></html>`); doc.close();
  await Promise.all([...doc.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))));
  fr.contentWindow.focus(); fr.contentWindow.print();
  setTimeout(() => { fr.remove(); urls.forEach((u) => URL.revokeObjectURL(u)); }, 60000);
}

window.__nojDesign = { drawSlide, newSlide, kitOf, ensureFonts };
boot();

document.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.tf; if (k && k !== 'q') { TF[k] = e.target.value; saveTF(); rerenderTasks(); } });
document.addEventListener('input', (e) => { const k = e.target.dataset && e.target.dataset.tf; if (k === 'q') { TF.q = e.target.value; clearTimeout(TF._t); TF._t = setTimeout(() => { const pos = e.target.selectionStart; rerenderTasks(); const i = $('[data-tf="q"]'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } }, 200); } });
