import { api, DEMO, makeImageVariants } from './api.js?v=3';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const when = (ms) => (ms ? new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(ms) : '—');

let toastT;
function toast(msg, err = false) {
  const el = $('#toast'); el.textContent = msg; el.classList.toggle('err', err); el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 3000);
}
const fail = (e) => { console.error(e); toast(e?.code === 'permission-denied' ? 'مفيش صلاحية — اتأكد إن حسابك متضاف في admins' : 'حصل خطأ: ' + (e?.message || e), true); };

let S = {}, rsvps = [], messages = [], photos = [], unsubs = [];

// ============================================================
//  الدخول
// ============================================================
if (DEMO) { $('#loginSub').textContent = 'وضع تجريبي — اكتب أي إيميل وأي باسورد'; $('#demoNote').hidden = false; }

$('#loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, btn = f.querySelector('button'); btn.disabled = true; $('#loginErr').hidden = true;
  try { await api.login(f.email.value.trim(), f.password.value); }
  catch (err) {
    const map = { 'auth/invalid-credential': 'الإيميل أو الباسورد غلط', 'auth/too-many-requests': 'محاولات كتير، استنى شوية', 'auth/network-request-failed': 'مفيش إنترنت' };
    $('#loginErr').textContent = map[err.code] || err.message; $('#loginErr').hidden = false;
  }
  btn.disabled = false;
});
$('#logoutBtn').addEventListener('click', () => api.logout());

api.onAuth((state) => {
  unsubs.forEach((u) => u()); unsubs = [];
  if (!state) { $('#loginView').hidden = false; $('#appView').hidden = true; return; }
  if (!state.admin) {
    $('#loginView').hidden = false; $('#appView').hidden = true;
    $('#loginErr').innerHTML = `الحساب ده مش أدمن.<br>أضف Document في Firestore بالمسار:<br><code>admins/${esc(state.user.uid)}</code>`;
    $('#loginErr').hidden = false;
    return;
  }
  $('#loginView').hidden = true; $('#appView').hidden = false;
  $('#whoAmI').textContent = state.user.email || '';
  start();
});

function start() {
  unsubs.push(
    api.watchSettings((s) => { S = s; renderSettings(); renderShare(); renderOverview(); $('#brandMono').textContent = `${(S.groomEn || ' ')[0]}&${(S.brideEn || ' ')[0]}`; }),
    api.watchMedia((m) => { media = m; renderHeroPreview(); }),
    api.watchRsvps((l) => { rsvps = l; renderRsvps(); renderOverview(); }),
    api.watchMessages(true, (l) => { messages = l; renderMessages(); renderOverview(); }),
    api.watchPhotos(true, (l) => { photos = l; renderPhotos(); renderOverview(); })
  );
}

// ============================================================
//  التنقل
// ============================================================
$('#tabbar').innerHTML = $('#sideNav').innerHTML;
function go(view) {
  $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.view === view));
  $$('#sideNav button, #tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  history.replaceState(null, '', '#' + view);
  scrollTo(0, 0);
}
$$('#sideNav button, #tabbar button').forEach((b) => b.addEventListener('click', () => go(b.dataset.view)));
if (location.hash.slice(1)) go(location.hash.slice(1));
const setBadge = (id, n) => $$(`#${id}, #tabbar #${id}`).forEach((b) => { b.textContent = n || ''; });

// ============================================================
//  نظرة عامة
// ============================================================
const TZ = 'Africa/Cairo';
function eventMs() {
  const m = (S.eventDate || '').match(/(\d+)-(\d+)-(\d+)T(\d+):(\d+)/); if (!m) return null;
  const off = (ms) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(ms).map((x) => [x.type, x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - ms;
  };
  const g = Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5]);
  return g - off(g - off(g));
}
function renderOverview() {
  const yes = rsvps.filter((r) => r.attending), no = rsvps.filter((r) => !r.attending);
  const guests = yes.reduce((s, r) => s + (r.guests || 1), 0);
  const pendM = messages.filter((m) => !m.approved).length, pendP = photos.filter((p) => !p.approved).length;
  const likes = messages.reduce((s, m) => s + (m.likes || 0), 0);
  const stat = (icon, n, label, sub = '') => `<div class="stat"><i class="${icon}"></i><b>${n}</b><small>${label}${sub ? ' · ' + sub : ''}</small></div>`;
  $('#stats').innerHTML = [
    stat('fa-solid fa-people-group', guests, 'إجمالي الحضور المتوقع'),
    stat('fa-solid fa-user-check', yes.length, 'تأكيد حضور'),
    stat('fa-regular fa-face-frown', no.length, 'اعتذار'),
    stat('fa-regular fa-envelope', messages.length, 'تهنئة', pendM ? `${pendM} في الانتظار` : ''),
    stat('fa-regular fa-images', photos.length, 'صورة', pendP ? `${pendP} في الانتظار` : ''),
    stat('fa-regular fa-heart', likes, 'إعجاب')
  ].join('');
  const total = Math.max(1, rsvps.length);
  $('#rsvpChart').innerHTML = [['حاضر', yes.length, 'var(--ok)'], ['معتذر', no.length, 'var(--bad)']]
    .map(([l, n, c]) => `<div class="bar-row"><span>${l}</span><div class="bar"><i style="width:${(n / total) * 100}%;background:${c}"></i></div><b>${n}</b></div>`).join('')
    + `<p class="muted" style="font-size:.85rem">إجمالي الأفراد الحاضرين: <b>${guests}</b></p>`;
  const act = [
    ...rsvps.map((r) => ({ t: r.createdAt, i: r.attending ? 'fa-solid fa-user-check' : 'fa-solid fa-user-xmark', h: `<b>${esc(r.name)}</b> ${r.attending ? `أكّد الحضور (${r.guests || 1})` : 'اعتذر'}` })),
    ...messages.map((m) => ({ t: m.createdAt, i: 'fa-regular fa-envelope', h: `<b>${esc(m.name)}</b> كتب تهنئة${m.approved ? '' : ' <span class="pill wait">انتظار</span>'}` })),
    ...photos.map((p) => ({ t: p.createdAt, i: 'fa-regular fa-image', h: `${p.name ? `<b>${esc(p.name)}</b>` : 'ضيف'} رفع صورة${p.approved ? '' : ' <span class="pill wait">انتظار</span>'}` }))
  ].sort((a, b) => b.t - a.t).slice(0, 15);
  $('#activity').innerHTML = act.length ? act.map((a) => `<li><i class="${a.i}"></i><div>${a.h}<small>${when(a.t)}</small></div></li>`).join('') : '<li class="muted">لسه مفيش نشاط</li>';
  setBadge('bRsvp', rsvps.length); setBadge('bMsg', pendM); setBadge('bPh', pendP);
  ovTick();
}
function ovTick() {
  const ev = eventMs(); if (!ev) return;
  const d = ev - Date.now();
  $('#ovCountdown').textContent = d > 0 ? `باقي ${Math.floor(d / 864e5)} يوم و ${Math.floor((d % 864e5) / 36e5)} ساعة على الحفل` : 'الحفل بدأ / انتهى — حدّث التاريخ من الإعدادات لو محتاج';
}
setInterval(ovTick, 60000);

// ============================================================
//  الحضور
// ============================================================
function rsvpRows() {
  const q = $('#rsvpSearch').value.trim().toLowerCase(), f = $('#rsvpFilter').value;
  return rsvps.filter((r) => (f === 'all' || (f === 'yes') === !!r.attending) && (!q || (r.name + ' ' + r.phone).toLowerCase().includes(q)));
}
function renderRsvps() {
  const rows = rsvpRows();
  $('#rsvpEmpty').hidden = rows.length > 0;
  $('#rsvpTable tbody').innerHTML = rows.map((r) => {
    const ph = (r.phone || '').replace(/[^\d+]/g, '');
    const wa = ph ? `https://wa.me/${ph.replace(/^0/, '20').replace('+', '')}` : '';
    return `<tr><td><b>${esc(r.name)}</b></td>
      <td><span class="pill ${r.attending ? 'yes' : 'no'}">${r.attending ? 'حاضر' : 'معتذر'}</span></td>
      <td>${r.attending ? r.guests || 1 : '—'}</td>
      <td dir="ltr">${ph ? `<a href="tel:${esc(ph)}">${esc(r.phone)}</a> <a class="icon" href="${wa}" target="_blank" title="واتساب"><i class="fa-brands fa-whatsapp"></i></a>` : '—'}</td>
      <td style="max-width:260px">${esc(r.note) || '—'}</td><td style="white-space:nowrap">${when(r.createdAt)}</td>
      <td><button class="icon del" data-del="${r.id}" title="حذف"><i class="fa-regular fa-trash-can"></i></button></td></tr>`;
  }).join('');
}
$('#rsvpSearch').addEventListener('input', renderRsvps);
$('#rsvpFilter').addEventListener('change', renderRsvps);
$('#rsvpTable').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-del]'); if (!b || !confirm('حذف الرد ده؟')) return;
  try { await api.deleteRsvp(b.dataset.del); toast('اتحذف'); } catch (err) { fail(err); }
});
$('#rsvpCsv').addEventListener('click', () => {
  const head = ['الاسم', 'الحالة', 'العدد', 'الموبايل', 'ملاحظة', 'الوقت'];
  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [head, ...rsvpRows().map((r) => [r.name, r.attending ? 'حاضر' : 'معتذر', r.attending ? r.guests || 1 : 0, r.phone, r.note, r.createdAt ? new Date(r.createdAt).toLocaleString('ar-EG') : ''])]
    .map((l) => l.map(cell).join(','));
  download(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), 'rsvps.csv');
});
function download(blob, name) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// ============================================================
//  التهاني
// ============================================================
let msgF = 'all';
$('#msgSeg').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  msgF = b.dataset.f; $$('#msgSeg button').forEach((x) => x.classList.toggle('on', x === b)); renderMessages();
});
function renderMessages() {
  const list = messages.filter((m) => msgF === 'all' || (msgF === 'pending' ? !m.approved : m.approved));
  $('#msgEmpty').hidden = list.length > 0;
  $('#msgGrid').innerHTML = list.map((m) => `
    <article class="msg ${m.approved ? '' : 'pending'}">
      <div class="msg-head"><div><b>${esc(m.name)}</b> ${m.relation ? `<small>· ${esc(m.relation)}</small>` : ''}</div>
        <span class="pill ${m.approved ? 'yes' : 'wait'}">${m.approved ? 'ظاهرة' : 'انتظار'}</span></div>
      ${m.type === 'drawing' ? `<img src="${esc(m.drawing)}" alt="">` : `<p>${esc(m.text)}</p>`}
      <div class="msg-actions"><span class="likes"><i class="fa-regular fa-heart"></i> ${m.likes || 0} · ${when(m.createdAt)}</span>
        <button class="icon" data-act="toggle" data-id="${m.id}" title="${m.approved ? 'إخفاء' : 'إظهار'}"><i class="fa-solid fa-eye${m.approved ? '-slash' : ''}"></i></button>
        <button class="icon del" data-act="del" data-id="${m.id}" title="حذف"><i class="fa-regular fa-trash-can"></i></button></div>
    </article>`).join('');
}
$('#msgGrid').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const m = messages.find((x) => x.id === b.dataset.id); if (!m) return;
  try {
    if (b.dataset.act === 'toggle') { await api.updateMessage(m.id, { approved: !m.approved }); toast(m.approved ? 'اتخفت' : 'ظهرت على الموقع'); }
    else if (confirm('حذف التهنئة نهائيًا؟')) { await api.deleteMessage(m.id); toast('اتحذفت'); }
  } catch (err) { fail(err); }
});

// ============================================================
//  الصور
// ============================================================
let phF = 'all';
const sel = new Set();
$('#phSeg').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  phF = b.dataset.f; $$('#phSeg button').forEach((x) => x.classList.toggle('on', x === b)); renderPhotos();
});
const phList = () => photos.filter((p) => phF === 'all' || (phF === 'pending' ? !p.approved : p.approved));
function renderPhotos() {
  const list = phList();
  [...sel].forEach((id) => { if (!photos.some((p) => p.id === id)) sel.delete(id); });
  $('#phEmpty').hidden = list.length > 0;
  $('#phGrid').innerHTML = list.map((p) => `
    <div class="ph ${sel.has(p.id) ? 'sel' : ''}" data-id="${p.id}">
      <img src="${esc(p.thumb)}" loading="lazy" alt="">
      <span class="chk" data-chk><i class="fa-solid fa-check"></i></span>
      ${p.name ? `<span class="who">${esc(p.name)}</span>` : ''}
      <span class="state pill ${p.approved ? 'yes' : 'wait'}">${p.approved ? 'ظاهرة' : 'انتظار'}</span>
    </div>`).join('');
  $('#phBulk').hidden = sel.size === 0;
  $('#phSelCount').textContent = `${sel.size} محددة`;
}
$('#phGrid').addEventListener('click', (e) => {
  const tile = e.target.closest('.ph'); if (!tile) return;
  const id = tile.dataset.id;
  if (e.target.closest('[data-chk]') || sel.size) { sel.has(id) ? sel.delete(id) : sel.add(id); renderPhotos(); return; }
  openPhoto(photos.find((p) => p.id === id));
});
$('#phSelectAll').addEventListener('click', () => {
  const list = phList();
  if (list.every((p) => sel.has(p.id))) sel.clear(); else list.forEach((p) => sel.add(p.id));
  renderPhotos();
});
async function openPhoto(p) {
  $('#modalImg').src = p.thumb; $('#modal').hidden = false;
  $('#modalActions').innerHTML = `
    <button class="btn" data-m="toggle"><i class="fa-solid fa-eye${p.approved ? '-slash' : ''}"></i> ${p.approved ? 'إخفاء' : 'إظهار'}</button>
    <a class="btn" data-m="dl" download="photo-${p.id}.jpg"><i class="fa-solid fa-download"></i> تحميل</a>
    <button class="btn danger" data-m="del"><i class="fa-regular fa-trash-can"></i> حذف</button>
    <button class="btn" data-m="close">إغلاق</button>`;
  const full = await api.getPhotoFull(p);
  $('#modalImg').src = full; $('[data-m="dl"]').href = full;
  $('#modalActions').onclick = async (e) => {
    const a = e.target.closest('[data-m]')?.dataset.m; if (!a || a === 'dl') return;
    if (a === 'close') return ($('#modal').hidden = true);
    try {
      if (a === 'toggle') await api.updatePhoto(p.id, { approved: !p.approved });
      if (a === 'del') { if (!confirm('حذف الصورة نهائيًا؟')) return; await api.deletePhoto(p); }
      $('#modal').hidden = true; toast('تم');
    } catch (err) { fail(err); }
  };
}
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').hidden = true; });
$('#phBulk').addEventListener('click', async (e) => {
  const a = e.target.closest('[data-bulk]')?.dataset.bulk; if (!a) return;
  const items = photos.filter((p) => sel.has(p.id));
  if (a === 'clear') { sel.clear(); return renderPhotos(); }
  if (a === 'delete' && !confirm(`حذف ${items.length} صورة نهائيًا؟`)) return;
  const btn = e.target.closest('button'); btn.disabled = true;
  try {
    if (a === 'zip') await zipPhotos(items, btn);
    else {
      for (const p of items) {
        if (a === 'delete') await api.deletePhoto(p);
        else await api.updatePhoto(p.id, { approved: a === 'approve' });
      }
      sel.clear(); toast('تم');
    }
  } catch (err) { fail(err); }
  btn.disabled = false; renderPhotos();
});
async function zipPhotos(items, btn) {
  if (!window.JSZip) return toast('مكتبة الضغط لسه بتحمّل، جرّب تاني', true);
  const zip = new JSZip(); let i = 0;
  for (const p of items) {
    btn.lastChild.textContent = ` ${++i}/${items.length}`;
    const full = await api.getPhotoFull(p);
    const name = `${String(i).padStart(3, '0')}${p.name ? '-' + p.name.replace(/[^\p{L}\p{N} _-]/gu, '') : ''}.jpg`;
    if (full.startsWith('data:')) zip.file(name, full.split(',')[1], { base64: true });
    else { try { zip.file(name, await (await fetch(full)).blob()); } catch { console.warn('skip', p.id); } }
  }
  btn.lastChild.textContent = ' تحميل ZIP';
  download(await zip.generateAsync({ type: 'blob' }), `photos-${new Date().toISOString().slice(0, 10)}.zip`);
}

// ============================================================
//  الإعدادات
// ============================================================
const SCHEMA = [
  ['الأسماء', [['groomAr', 'اسم العريس (عربي)'], ['brideAr', 'اسم العروسة (عربي)'], ['groomEn', 'اسم العريس (English)', 'ltr'], ['brideEn', 'اسم العروسة (English)', 'ltr']]],
  ['النصوص', [['taglineAr', 'الجملة تحت الأسماء (عربي)'], ['taglineEn', 'Tagline (English)', 'ltr'],
    ['povAr', 'جملة الـ POV (عربي)', '', 'area'], ['povEn', 'POV (English)', 'ltr', 'area']]],
  ['الموعد والمكان', [['eventDate', 'تاريخ ووقت الحفل (بتوقيت القاهرة)', '', 'datetime-local'], ['mapQuery', 'البحث في الخريطة', '', '', 'اكتب اسم القاعة زي ما بيظهر في Google Maps'],
    ['venueAr', 'اسم المكان (عربي)'], ['venueEn', 'Venue (English)', 'ltr'], ['addressAr', 'العنوان (عربي)'], ['addressEn', 'Address (English)', 'ltr'],
    ['dressCodeAr', 'الدريس كود (عربي) — اختياري'], ['dressCodeEn', 'Dress code (English) — optional', 'ltr']]],
  ['برنامج الحفل', [['programAr', 'البرنامج (عربي) — كل سطر: الوقت | الفقرة', '', 'area', 'مثال: 20:00 | دخول العروسين — سيبه فاضي لو مش عاوز القسم يظهر'],
    ['programEn', 'Programme (English) — time | item', 'ltr', 'area']]],
  ['الروابط', [['instagram', 'حساب إنستجرام (من غير @)', 'ltr'], ['hashtag', 'الهاشتاج', 'ltr'], ['siteUrl', 'رابط الموقع (للـ QR)', 'ltr', 'url']]]
];
const SWITCHES = [
  ['rsvpOpen', 'استقبال تأكيدات الحضور', 'اقفلها بعد آخر موعد للرد'],
  ['messagesOpen', 'استقبال التهاني', ''],
  ['uploadsOpen', 'استقبال رفع الصور', ''],
  ['moderation', 'مراجعة قبل النشر', 'أي تهنئة أو صورة جديدة متظهرش غير لما توافق عليها']
];
let media = {}, dirty = false;
function renderSettings() {
  if (dirty) return; // متكتبش فوق تعديلات لسه متحفظتش
  $('#settingsForm').innerHTML = SCHEMA.map(([title, fields]) => `<fieldset><legend>${title}</legend><div class="fgrid">${fields.map(([k, label, dir, type, hint]) => `
      <label class="f ${type === 'area' ? 'wide' : ''}"><span>${label}</span>
 ${type === 'area' ? `<textarea name="${k}" rows="${k.startsWith('program') ? 6 : 2}" ${dir ? `dir="${dir}"` : ''}>${esc(S[k])}</textarea>`
        : `<input name="${k}" type="${type || 'text'}" value="${esc(S[k])}" ${dir ? `dir="${dir}"` : ''}>`}
      ${hint ? `<small>${hint}</small>` : ''}</label>`).join('')}</div></fieldset>`).join('')
    + `<fieldset><legend>التحكم</legend>${SWITCHES.map(([k, l, h]) => `<label class="switch"><div>${l}${h ? `<small>${h}</small>` : ''}</div><input type="checkbox" name="${k}" ${S[k] ? 'checked' : ''}></label>`).join('')}</fieldset>`
    + `<fieldset><legend>صورة الغلاف (اختياري)</legend><div class="hero-prev"><img id="heroPrev" alt="">
        <div class="row" style="justify-content:flex-start;margin:0"><label class="btn"><i class="fa-solid fa-upload"></i> رفع صورة<input type="file" id="heroFile" accept="image/*" hidden></label>
        <button type="button" class="btn danger" id="heroRemove">إزالة</button></div></div>
        <p class="muted" style="font-size:.82rem;margin-top:8px">لو مفيش صورة، الغلاف بيبقى خلفية داكنة أنيقة.</p></fieldset>`;
  renderHeroPreview();
  $('#heroFile').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { toast('جاري الرفع…'); const v = await makeImageVariants(f, 1800); await api.saveMedia({ hero: v.full }); toast('اتحفظت صورة الغلاف'); }
    catch (err) { fail(err); }
  });
  $('#heroRemove').addEventListener('click', async () => { try { await api.saveMedia({ hero: '' }); toast('اتشالت'); } catch (err) { fail(err); } });
}
function renderHeroPreview() {
  const img = $('#heroPrev'); if (!img) return;
  img.src = media.hero || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E';
  img.style.background = media.hero ? '' : 'radial-gradient(#3a2f25,#1c1814)';
}
$('#settingsForm').addEventListener('input', (e) => { if (e.target.type !== 'file') dirty = true; });
$('#settingsForm').addEventListener('submit', (e) => { e.preventDefault(); save(); });
$('#saveSettings').addEventListener('click', save);
async function save() {
  const f = $('#settingsForm'), out = {};
  SCHEMA.flatMap((g) => g[1]).forEach(([k]) => { out[k] = f.elements[k].value.trim(); });
  SWITCHES.forEach(([k]) => { out[k] = f.elements[k].checked; });
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(out.eventDate)) return toast('اكتب تاريخ ووقت الحفل', true);
  out.instagram = out.instagram.replace(/^@/, '');
  const btn = $('#saveSettings'); btn.disabled = true;
  try { await api.saveSettings(out); dirty = false; toast('اتحفظت الإعدادات ✓ والموقع اتحدّث'); } catch (err) { fail(err); }
  btn.disabled = false;
}
window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

// ============================================================
//  المشاركة
// ============================================================
const siteURL = () => (S.siteUrl || location.origin + location.pathname.replace(/admin\.html$/, '')).replace(/\/?$/, '/');
const qr = (data, size = 500) => `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=10&color=1c1814&data=${encodeURIComponent(data)}`;
function renderShare() {
  const site = siteURL(), ph = site + '#photos';
  $('#qrSite').src = qr(site); $('#urlSite').textContent = site; $('#dlQrSite').href = qr(site, 1000);
  $('#qrPhotos').src = qr(ph); $('#urlPhotos').textContent = ph; $('#dlQrPhotos').href = qr(ph, 1000);
  if (!$('#waText').dataset.edited) {
    const ev = eventMs();
    const d = ev ? new Intl.DateTimeFormat('ar-EG', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(ev) : '';
    $('#waText').value = `بكل الحب ندعوكم لحضور خطوبة ${S.groomAr} و ${S.brideAr} 🤍\n📅 ${d}\n📍 ${S.venueAr} — ${S.addressAr}\n\nأكّد حضورك واكتب تهنئتك من هنا:\n${site}`;
  }
}
// روابط دعوة شخصية: كل ضيف يفتح الدعوة باسمه
$('#inviteNames').addEventListener('input', renderInvites);
function renderInvites() {
  const names = $('#inviteNames').value.split('\n').map((n) => n.trim()).filter(Boolean).slice(0, 200);
  $('#inviteList').innerHTML = names.map((n) => {
    const url = siteURL() + '?to=' + encodeURIComponent(n);
    const msg = encodeURIComponent(`${n}، بكل الحب ندعوك لحضور خطوبة ${S.groomAr} و ${S.brideAr} 🤍\n${url}`);
    return `<li><b>${esc(n)}</b><span class="mono-url">${esc(url)}</span>
      <a class="icon" href="https://wa.me/?text=${msg}" target="_blank" title="واتساب"><i class="fa-brands fa-whatsapp"></i></a>
      <button class="icon" data-url="${esc(url)}" title="نسخ"><i class="fa-regular fa-copy"></i></button></li>`;
  }).join('');
}
$('#inviteList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-url]'); if (b) navigator.clipboard?.writeText(b.dataset.url).then(() => toast('اتنسخ ✓'));
});
$('#waText').addEventListener('input', (e) => { e.target.dataset.edited = '1'; });
$('#waSend').addEventListener('click', () => window.open(`https://wa.me/?text=${encodeURIComponent($('#waText').value)}`, '_blank'));
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const v = { site: siteURL(), photos: siteURL() + '#photos', wa: $('#waText').value }[b.dataset.copy];
  navigator.clipboard?.writeText(v).then(() => toast('اتنسخ ✓'));
});
// fetch QR as blob so the download attribute works cross-origin
['dlQrSite', 'dlQrPhotos'].forEach((id) => $('#' + id).addEventListener('click', async (e) => {
  e.preventDefault();
  try { download(await (await fetch(e.currentTarget.href)).blob(), e.currentTarget.download); } catch { window.open(e.currentTarget.href, '_blank'); }
}));
$('#printCard').addEventListener('click', () => {
  const w = window.open('', '_blank');
  w.document.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>QR Card</title>
    <link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa&family=Cormorant+Garamond:ital@1&family=IBM+Plex+Sans+Arabic&display=swap" rel="stylesheet">
    <style>@page{size:A6;margin:0}body{margin:0;font-family:'IBM Plex Sans Arabic';display:grid;place-items:center;min-height:100vh;background:#fff}
    .c{width:100mm;padding:10mm;text-align:center;border:1px solid #c9a86a;border-radius:6mm;outline:1px solid #c9a86a;outline-offset:-3mm}
    .n{font-family:'Cormorant Garamond';font-style:italic;font-size:30pt;color:#a5834a;line-height:1}h2{font-family:'Aref Ruqaa';font-weight:400;font-size:20pt;margin:4mm 0 2mm}
    img{width:55mm;height:55mm}p{font-size:10pt;color:#555;margin:2mm 0}</style></head><body><div class="c">
    <div class="n">${esc(S.groomEn)} &amp; ${esc(S.brideEn)}</div><h2>شاركونا صوركم 📸</h2>
    <img src="${qr(siteURL() + '#photos', 600)}" onload="setTimeout(()=>print(),400)"><p>امسح الكود بكاميرا موبايلك وارفع الصور اللي صورتها</p><p>${esc(S.hashtag || '')}</p></div></body></html>`);
  w.document.close();
});

// ============================================================
//  عرض شاشة القاعة (Slideshow)
// ============================================================
let showTimer = null, showIdx = 0;
$('#slideshowBtn').addEventListener('click', openShow);
$('#showClose').addEventListener('click', closeShow);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#show').hidden) closeShow(); });
function showItems() {
  const ph = photos.filter((p) => p.approved).map((p) => ({ k: 'p', p }));
  const ms = messages.filter((m) => m.approved).map((m) => ({ k: 'm', m }));
  const out = []; // نخلط: كل صورتين وبعدهم تهنئة
  while (ph.length || ms.length) { if (ph.length) out.push(ph.shift()); if (ph.length) out.push(ph.shift()); if (ms.length) out.push(ms.shift()); }
  return out;
}
async function nextSlide() {
  const items = showItems();
  const stage = $('#showStage');
  if (!items.length) { stage.innerHTML = '<div class="slide on"><blockquote>في انتظار صوركم وتهانيكم 🤍<cite>امسح الكود وشاركنا</cite></blockquote></div>'; return; }
  const it = items[showIdx++ % items.length];
  const el = document.createElement('div'); el.className = 'slide';
  if (it.k === 'p') {
    const src = await api.getPhotoFull(it.p);
    el.innerHTML = `<div class="blur"></div><img alt="">`;
    el.querySelector('.blur').style.backgroundImage = `url("${src}")`;
    el.querySelector('img').src = src;
  } else if (it.m.type === 'drawing') {
    el.innerHTML = `<div><img class="drawn" alt=""><cite></cite></div>`;
    el.querySelector('img').src = it.m.drawing; el.querySelector('cite').textContent = '— ' + it.m.name;
  } else {
    el.innerHTML = '<blockquote><span></span><cite></cite></blockquote>';
    el.querySelector('span').textContent = it.m.text; el.querySelector('cite').textContent = '— ' + it.m.name;
  }
  stage.append(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
  [...stage.children].slice(0, -1).forEach((old) => { old.classList.remove('on'); setTimeout(() => old.remove(), 1300); });
}
function openShow() {
  $('#show').hidden = false;
  $('#showNames').textContent = `${S.groomEn} & ${S.brideEn}`;
  $('#showTag').textContent = S.hashtag || '';
  $('#showQr').src = qr(siteURL() + '#photos', 300);
  document.documentElement.requestFullscreen?.().catch(() => {});
  showIdx = 0; nextSlide(); showTimer = setInterval(nextSlide, 7000);
}
function closeShow() {
  clearInterval(showTimer); $('#show').hidden = true; $('#showStage').innerHTML = '';
  if (document.fullscreenElement) document.exitFullscreen();
}
