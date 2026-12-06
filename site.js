import { api, DEMO, OFFLINE, normName as nn } from './api.js?v=10';

// ============================================================
//  الترجمة (عربي / إنجليزي)
// ============================================================
const T = {
  ar: {
    demo: 'وضع تجريبي — البيانات محفوظة على جهازك فقط لحين ربط Firebase',
    nav_home: 'الرئيسية', nav_event: 'الحفل', nav_rsvp: 'تأكيد الحضور', nav_messages: 'التهاني', nav_photos: 'الصور',
    days: 'يوم', hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية',
    cta_rsvp: 'أكّد حضورك', cta_details: 'تفاصيل الحفل',
    event_kicker: 'انضموا إلينا', event_title: 'تفاصيل الحفل', date: 'التاريخ', time: 'الوقت', venue: 'المكان', dress: 'الدريس كود',
    directions: 'الاتجاهات', gcal: 'Google Calendar', ics: 'أضف للتقويم',
    rsvp_kicker: 'هل ستشرّفنا؟', rsvp_title: 'تأكيد الحضور', yes_attend: 'سأحضر بكل سرور', no_attend: 'أعتذر، لن أتمكن',
    name: 'الاسم', phone: 'رقم الموبايل (اختياري)', guests: 'عدد الأفراد (شاملًا أنت)', note: 'رسالة قصيرة (اختياري)',
    send_rsvp: 'إرسال التأكيد', rsvp_again: 'إرسال تأكيد آخر', rsvp_closed: 'تم إغلاق تأكيد الحضور. شكرًا لكم 🤍',
    rsvp_yes_done: 'شكرًا {name}! في انتظارك 🤍', rsvp_no_done: 'شكرًا {name}، هتوحشنا 🤍',
    msg_kicker: 'اترك أثرًا', msg_title: 'دفتر التهاني', msg_lead: 'اكتب تهنئتك، أو ارسمها بخط إيدك',
    write: 'كتابة', draw: 'بخط اليد', msg_ph: 'اكتب تهنئتك هنا…', pad_hint: 'ارسم أو اكتب هنا بإصبعك أو بالماوس',
    relation: 'صلة القرابة (اختياري)', send_msg: 'إرسال التهنئة', msg_closed: 'تم إغلاق استقبال التهاني.',
    wall: 'التهاني', all: 'الكل', texts: 'مكتوبة', drawings: 'بخط اليد', no_msgs: 'لا توجد تهاني بعد — كن أول من يكتب!', more: 'عرض المزيد',
    ph_kicker: 'من عدستكم', ph_title: 'شاركونا لحظاتكم', ph_lead: 'ارفع الصور اللي صورتها في الحفل علشان نحتفظ بالذكرى سوا',
    qr_hint: 'امسح الكود بكاميرا موبايلك', drop_title: 'اضغط لاختيار الصور', drop_sub: 'أو اسحبها وأفلتها هنا — حتى 20 صورة مرة واحدة',
    your_name_opt: 'اسمك (اختياري)', upload_closed: 'تم إغلاق رفع الصور.', gallery: 'معرض الذكريات', no_photos: 'لا توجد صور بعد — كن أول من يشارك!',
    err_name: 'من فضلك اكتب اسمك', err_msg: 'اكتب تهنئتك الأول', err_draw: 'ارسم تهنئتك الأول', err_generic: 'حصل خطأ، حاول تاني',
    err_closed: 'الاستقبال مقفول حاليًا', err_quota: 'المساحة التجريبية امتلأت',
    msg_sent: 'وصلت تهنئتك 🤍 شكرًا لمشاركتنا فرحتنا', msg_pending: 'وصلت تهنئتك 🤍 هتظهر بعد مراجعتها',
    up_done: 'تم رفع {n} صورة 🤍', up_pending: 'تم رفع {n} صورة — هتظهر بعد المراجعة', up_too_many: 'الحد الأقصى 20 صورة في المرة',
    not_image: 'ملف مش صورة', copied: 'تم نسخ الرابط', started: 'بدأ الحفل 🎉 نورتونا', ended: 'شكرًا لمشاركتنا أجمل ليلة 🤍',
    share_text: 'دعوة خطوبة {g} و {b} 🤍', photo_by: 'صورة من {name}',
    intro_sub: 'يتشرفان بدعوتكم لحفل خطوبتهما', intro_hint: 'اضغط على الختم لفتح الدعوة', dear: 'إلى {name} العزيز', dear_hero: 'أهلًا {name} 🤍',
    prog_kicker: 'ليلتنا', prog_title: 'برنامج الحفل',
    couple_kicker: 'لحظاتنا', couple_title: 'حكايتنا بالصور', faq_kicker: 'قبل ما تسأل', faq_title: 'أسئلة شائعة',
    err_phone: 'من فضلك اكتب رقم الموبايل', deadline: 'آخر موعد لتأكيد الحضور: {d}',
    ls_kicker: 'من أول لحظة', ls_title: 'حكاية حبنا', live_kicker: 'مباشر', live_title: 'تابعونا مباشرة', live_lead: 'لو مش قادر تحضر، احضر معانا من أي مكان', live_open: 'افتح البث',
    fr_kicker: 'صورة للذكرى', fr_title: 'صورتك بإطار الحفل', fr_lead: 'صوّر سيلفي أو اختار صورة، وهنحطلك عليها إطار الحفل تشاركه ستوري', fr_pick: 'اختار صورة أو صوّر', fr_share: 'مشاركة / تحميل', fr_upload: 'ضيفها للمعرض', fr_again: 'صورة تانية', fr_added: 'اتضافت للمعرض 🤍',
    qz_kicker: 'اختبر نفسك', qz_title: 'قد إيه تعرف العروسين؟', qz_leader: 'لوحة الأوائل', qz_start: 'ابدأ', qz_name: 'اسمك', qz_res: 'نتيجتك', qz_again: 'العب تاني', qz_msg_hi: 'انت من المقرّبين أوي 😍', qz_msg_mid: 'مش بطّال خالص 👏', qz_msg_lo: 'محتاج تقرّب منهم أكتر 😄',
    voice: 'صوتية', voices: 'صوتية', rec_hint: 'اضغط وسجّل تهنئتك بصوتك (لحد 30 ثانية)', rec_on: 'بيسجّل… اضغط تاني للإيقاف', rec_done: 'اسمع تسجيلك وابعته', err_voice: 'سجّل تهنئتك الأول', err_mic: 'مش قادرين نوصل للمايك — اسمح بالإذن', voice_msg: 'تهنئة صوتية',
    until_engagement: 'باقي على الخطوبة', until_wedding: 'باقي على الفرح 💍', since_engagement: 'مرّ على خطوبتنا', since_wedding: 'مرّ على جوازنا 🤍',
    nav_seating: 'ترابيزتك', seat_kicker: 'مكانك محجوز', seat_title: 'ابحث عن ترابيزتك', seat_ph: 'اكتب اسمك…', seat_none: 'مش لاقيين الاسم ده — اسأل فريق الاستقبال 🤍', seat_table: 'ترابيزة'
  },
  en: {
    demo: 'Demo mode — data is saved on this device until Firebase is connected',
    nav_home: 'Home', nav_event: 'Event', nav_rsvp: 'RSVP', nav_messages: 'Wishes', nav_photos: 'Photos',
    days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
    cta_rsvp: 'RSVP', cta_details: 'Event details',
    event_kicker: 'Join us', event_title: 'The Celebration', date: 'Date', time: 'Time', venue: 'Venue', dress: 'Dress code',
    directions: 'Directions', gcal: 'Google Calendar', ics: 'Add to calendar',
    rsvp_kicker: 'Will you join us?', rsvp_title: 'RSVP', yes_attend: 'Joyfully accept', no_attend: 'Regretfully decline',
    name: 'Name', phone: 'Phone (optional)', guests: 'Number of guests (including you)', note: 'A short note (optional)',
    send_rsvp: 'Send RSVP', rsvp_again: 'Send another RSVP', rsvp_closed: 'RSVP is now closed. Thank you 🤍',
    rsvp_yes_done: 'Thank you {name}! See you there 🤍', rsvp_no_done: 'Thank you {name}, you will be missed 🤍',
    msg_kicker: 'Leave a note', msg_title: 'Guest Book', msg_lead: 'Write your wishes, or draw them by hand',
    write: 'Type', draw: 'Handwrite', msg_ph: 'Write your wishes…', pad_hint: 'Draw or write here with your finger or mouse',
    relation: 'Relation (optional)', send_msg: 'Send wishes', msg_closed: 'The guest book is closed.',
    wall: 'Wishes', all: 'All', texts: 'Typed', drawings: 'Handwritten', no_msgs: 'No wishes yet — be the first!', more: 'Show more',
    ph_kicker: 'Through your lens', ph_title: 'Share Your Moments', ph_lead: 'Upload the photos you took so we can treasure them together',
    qr_hint: 'Scan with your phone camera', drop_title: 'Tap to choose photos', drop_sub: 'or drag & drop — up to 20 at once',
    your_name_opt: 'Your name (optional)', upload_closed: 'Uploads are closed.', gallery: 'Memories', no_photos: 'No photos yet — be the first!',
    err_name: 'Please enter your name', err_msg: 'Please write a message', err_draw: 'Please draw something first', err_generic: 'Something went wrong, try again',
    err_closed: 'This is closed right now', err_quota: 'Demo storage is full',
    msg_sent: 'Your wishes were sent 🤍 Thank you!', msg_pending: 'Sent 🤍 It will appear after review',
    up_done: '{n} photo(s) uploaded 🤍', up_pending: '{n} photo(s) uploaded — visible after review', up_too_many: 'Max 20 photos at once',
    not_image: 'Not an image', copied: 'Link copied', started: 'The celebration has begun 🎉', ended: 'Thank you for celebrating with us 🤍',
    share_text: "{g} & {b}'s engagement 🤍", photo_by: 'Photo by {name}',
    intro_sub: 'request the pleasure of your company', intro_hint: 'Tap the seal to open your invitation', dear: 'Dear {name}', dear_hero: 'Welcome, {name} 🤍',
    prog_kicker: 'Our night', prog_title: 'The Programme',
    couple_kicker: 'Our moments', couple_title: 'Our Story in Photos', faq_kicker: 'Good to know', faq_title: 'FAQ',
    err_phone: 'Please enter your phone number', deadline: 'Kindly reply by {d}',
    ls_kicker: 'From the very first moment', ls_title: 'Our Love Story', live_kicker: 'Live', live_title: 'Watch Us Live', live_lead: "Can't make it? Join us from anywhere", live_open: 'Open the stream',
    fr_kicker: 'A keepsake', fr_title: 'Your Photo, Our Frame', fr_lead: 'Take a selfie or pick a photo and get it framed for your story', fr_pick: 'Choose or take a photo', fr_share: 'Share / Download', fr_upload: 'Add to gallery', fr_again: 'Another photo', fr_added: 'Added to the gallery 🤍',
    qz_kicker: 'Test yourself', qz_title: 'How Well Do You Know Us?', qz_leader: 'Leaderboard', qz_start: 'Start', qz_name: 'Your name', qz_res: 'Your score', qz_again: 'Play again', qz_msg_hi: "You're family 😍", qz_msg_mid: 'Not bad at all 👏', qz_msg_lo: 'Time to get closer 😄',
    voice: 'Voice', voices: 'Voice', rec_hint: 'Tap and record your wishes (up to 30s)', rec_on: 'Recording… tap again to stop', rec_done: 'Listen and send', err_voice: 'Record your wishes first', err_mic: "Couldn't access the microphone", voice_msg: 'Voice wishes',
    until_engagement: 'Counting down to our engagement', until_wedding: 'Counting down to our wedding 💍', since_engagement: 'Engaged for', since_wedding: 'Married for 🤍',
    nav_seating: 'Your table', seat_kicker: 'A seat saved for you', seat_title: 'Find Your Table', seat_ph: 'Type your name…', seat_none: "We couldn't find that name — please ask our hosts 🤍", seat_table: 'Table'
  }
};

let lang = localStorage.getItem('zr_lang') || 'ar';
let S = {};               // الإعدادات الحالية
const GUEST = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 40);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = (k, vars = {}) => (S[lang === 'ar' ? 'labelsAr' : 'labelsEn']?.[k] || T[lang][k] || T.ar[k] || k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');
const L = (key) => S[key + (lang === 'ar' ? 'Ar' : 'En')] || S[key + 'Ar'] || S[key + 'En'] || '';

// ---------------- Toast ----------------
let toastTimer;
function toast(msg, err = false) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.toggle('err', err);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}
const errMsg = (e) => (e?.message === 'closed' || e?.code === 'permission-denied' ? t('err_closed') : e?.message === 'quota' ? t('err_quota') : t('err_generic'));

// ============================================================
//  التاريخ والمنطقة الزمنية (الحفل بتوقيت القاهرة لأي ضيف في أي دولة)
// ============================================================
const TZ = 'Africa/Cairo';
function tzOffset(ms) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    .formatToParts(ms).map((x) => [x.type, x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - ms;
}
function eventTime(str) {
  const m = (typeof str === 'string' ? str : S.eventDate || '').match(/(\d+)-(\d+)-(\d+)T(\d+):(\d+)/);
  if (!m) return null;
  const guess = Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5]);
  let ms = guess - tzOffset(guess);
  ms = guess - tzOffset(ms);
  return ms;
}
const fmt = (ms, opts) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { timeZone: TZ, ...opts }).format(ms);

// ============================================================
//  تطبيق الإعدادات على الصفحة
// ============================================================
// ---------------- الثيم ----------------
const THEMES = {
  champagne: ['#c9a86a', '#1c1814', '#f8f3eb'],
  rose: ['#d4a5a0', '#2a1c1f', '#fbf3f1'],
  emerald: ['#b9a26a', '#0f2a24', '#f3f1ea'],
  navy: ['#c8b07a', '#121a2c', '#f4f2ee'],
  noir: ['#d9d9d9', '#0e0e0e', '#f5f5f3']
};
const hexRgb = (h) => { const n = parseInt((h || '#000').replace('#', '').padEnd(6, '0'), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const shade = (h, f) => '#' + hexRgb(h).map((c) => Math.round(Math.max(0, Math.min(255, c * f))).toString(16).padStart(2, '0')).join('');
const loadedFonts = new Set(['Aref Ruqaa', 'Amiri']);
function applyTheme() {
  const [g, ink, ivory] = S.theme === 'custom' ? [S.colorGold, S.colorInk, S.colorIvory] : (THEMES[S.theme] || THEMES.champagne);
  const r = document.documentElement.style;
  r.setProperty('--gold', g); r.setProperty('--gold-deep', shade(g, .82)); r.setProperty('--gold-rgb', hexRgb(g).join(','));
  r.setProperty('--ink', ink); r.setProperty('--ink-2', shade(ink, 1.3)); r.setProperty('--ivory', ivory);
  r.setProperty('--paper', shade(ivory, 1.02)); r.setProperty('--blush', shade(ivory, .93));
  document.querySelector('meta[name=theme-color]').content = ink;
  const f = S.fontAr || 'Amiri';
  if (!loadedFonts.has(f)) {
    loadedFonts.add(f);
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}:wght@400;700&display=swap` }));
  }
  r.setProperty('--f-ar', `'${f}', 'IBM Plex Sans Arabic', serif`);
  document.body.classList.toggle('no-sparkles', S.sparklesOn === false);
  document.body.classList.toggle('no-floral', S.floralOn === false);
  document.body.classList.toggle('no-shimmer', S.shimmerOn === false);
}

// ---------------- ترتيب وإظهار الأقسام ----------------
const NAV_FOR = { event: 'event', rsvp: 'rsvp', messages: 'messages', photos: 'photos' };
function applySections() {
  const footer = $('.footer');
  let order = [...(S.sectionOrder || []), 'story', 'lovestory', 'couple', 'event', 'program', 'rsvp', 'seating', 'live', 'messages', 'photos', 'frame', 'quiz', 'faq']
    .filter((v, i, a) => a.indexOf(v) === i);
  const hidden = new Set(S.sectionHidden || []);
  // وضع يوم الحفل: الصور والتهاني والترابيزة فوق، والحضور بيختفي
  if (isEventDay()) {
    order = ['live', 'photos', 'frame', 'seating', 'messages', ...order.filter((x) => !['live', 'photos', 'frame', 'seating', 'messages'].includes(x))];
    hidden.add('rsvp');
  }
  if (isAfterEvent()) hidden.add('rsvp');
  document.body.classList.toggle('event-day', isEventDay());
  order.forEach((id) => { const el = document.getElementById(id); if (el) footer.before(el); });
  order.forEach((id) => {
    const el = document.getElementById(id); if (!el) return;
    el.classList.toggle('admin-off', hidden.has(id));
  });
  $$('#navLinks a').forEach((a) => { const id = a.getAttribute('href').slice(1); a.hidden = hidden.has(id); });
  $$('section[id]').forEach((sec) => { sec.style.display = sec.classList.contains('admin-off') ? 'none' : ''; });
}

// يوم الحفل = من قبله بساعتين لحد 18 ساعة بعده (للخطوبة أو للفرح)
function isEventDay() {
  if (S.eventDayMode === false) return false;
  const now = Date.now();
  return [eventTime(), S.weddingDate ? eventTime(S.weddingDate) : null].some((t) => t && now > t - 2 * 3600e3 && now < t + 18 * 3600e3);
}
// بعد الحفل ومفيش فرح جاي: تأكيد الحضور بيختفي
function isAfterEvent() {
  const now = Date.now(), ev = eventTime(), wd = S.weddingDate ? eventTime(S.weddingDate) : null;
  return !!ev && now > ev + 18 * 3600e3 && !(wd && wd > now);
}

// ---------------- الترابيزات ----------------
const normName = (x) => String(x || '').trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ًٌٍَُِّْـ]/g, '').replace(/\s+/g, ' ');
let seats = [];
function renderSeating() {
  seats = (S.seatingList || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((l) => l[0] && l[1]);
  $('#seating').hidden = !seats.length;
  searchSeat();
}
function searchSeat() {
  const q = normName($('#seatInput').value);
  const box = $('#seatResults');
  if (q.length < 2) { box.replaceChildren(); return; }
  const hits = seats.filter(([n]) => normName(n).includes(q)).slice(0, 6);
  if (!hits.length) { box.innerHTML = `<p class="seat-none"></p>`; box.firstChild.textContent = t('seat_none'); return; }
  box.replaceChildren(...hits.map(([n, tb]) => {
    const card = document.createElement('div'); card.className = 'seat-card';
    const nm = document.createElement('span'); nm.textContent = n;
    const num = document.createElement('div'); num.className = 'seat-num';
    const small = document.createElement('small'); small.textContent = t('seat_table');
    const b = document.createElement('b'); b.textContent = tb.replace(/^(ترابيزة|طاولة|table)\s*/i, '');
    num.append(small, b); card.append(nm, num); return card;
  }));
}
$('#seatInput').addEventListener('input', searchSeat);

function render() {
  applyTheme();
  applySections();
  renderExtras();
  renderSeating();
  renderLoveStory();
  renderLive();
  renderQuiz();
  drawFrame();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });

  const ev = eventTime();
  const g = S.groomEn || '', b = S.brideEn || '';
  const values = {
    groomEn: g, brideEn: b, groomAr: S.groomAr, brideAr: S.brideAr,
    monogram: `${g[0] || ''}&${b[0] || ''}`,
    tagline: L('tagline'), pov: L('pov'), brideName: lang === 'ar' ? S.brideAr : S.brideEn,
    venue: L('venue'), address: L('address'), dressCode: L('dressCode'), hashtag: S.hashtag || '',
    dateLong: ev ? '\u200f' + fmt(ev, { hour: 'numeric', minute: '2-digit' }) + '\u200f  ·  ' + L('venue') : '',
    dateOnly: ev ? fmt(ev, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '',
    timeOnly: ev ? fmt(ev, { hour: 'numeric', minute: '2-digit' }) : '',
    dateShort: ev ? fmt(ev, { day: 'numeric', month: 'long' }) : ''
  };
  $$('[data-bind]').forEach((el) => { el.textContent = values[el.dataset.bind] ?? ''; });
  // حروف الأسماء بتظهر واحد ورا التاني
  let d = 0;
  $$('.names-en [data-bind]').forEach((el) => {
    el.replaceChildren(...[...el.textContent].map((c) => { const sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = c; sp.style.setProperty('--d', d++); return sp; }));
    d += 3;
  });
  if (ev) {
    const en = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, ...o }).format(ev);
    $('#drWeek').textContent = en({ weekday: 'long' });
    $('#drDay').textContent = en({ day: '2-digit' });
    $('#drMonth').textContent = en({ month: 'short' });
    $('#drYear').textContent = en({ year: 'numeric' });
  }
  $('#dressCard').hidden = !values.dressCode;
  renderProgram();
  if (GUEST) {
    const it = $('#introTo'); if (it) { it.textContent = t('dear', { name: GUEST }); it.hidden = false; }
    $('#heroTo').textContent = t('dear_hero', { name: GUEST }); $('#heroTo').hidden = false;
  }
  document.title = `${g} & ${b} · Engagement`;

  // الخريطة والروابط
  const q = encodeURIComponent(S.mapQuery || values.venue);
  const frame = $('#mapFrame');
  const src = `https://maps.google.com/maps?q=${q}&z=15&output=embed&hl=${lang}`;
  if (frame.src !== src) frame.src = src;
  $('#directionsBtn').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  if (ev) {
    const z = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    $('#gcalBtn').href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${g} & ${b} — Engagement`)}&dates=${z(ev)}/${z(ev + 4 * 3600e3)}&location=${encodeURIComponent(values.venue + ', ' + values.address)}&details=${encodeURIComponent(siteUrl())}`;
  }
  $('#igLink').href = `https://instagram.com/${(S.instagram || '').replace('@', '')}`;
  $('#igLink').hidden = !S.instagram;
  $('#qrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=0&color=1c1814&data=${encodeURIComponent(siteUrl() + '#photos')}`;

  // فتح/قفل الأقسام
  $('#rsvpForm').hidden = !rsvpOpenNow() || !$('#rsvpDone').hidden;
  $('#rsvpClosed').hidden = rsvpOpenNow();
  $('#composer').classList.toggle('closed', !S.messagesOpen);
  $$('#composer > :not(#msgClosed)').forEach((el) => { el.style.display = S.messagesOpen ? '' : 'none'; });
  $('#msgClosed').hidden = !!S.messagesOpen;
  $('#uploadGrid').hidden = !S.uploadsOpen;
  $('#uploadClosed').hidden = !!S.uploadsOpen;

  renderWall();
  renderGallery();
  tick();
}
const siteUrl = () => (location.protocol.startsWith('http') && !/localhost|127\.0\.0\.1/.test(location.host)
  ? location.origin + location.pathname.replace(/index\.html$/, '')
  : S.siteUrl || location.href.split('#')[0]);

// ---------------- إضافات: إعلان، موسيقى، واتساب، أسئلة، حضور ----------------
function rsvpOpenNow() {
  if (!S.rsvpOpen) return false;
  if (S.rsvpDeadline) { const ev = eventTime(S.rsvpDeadline); if (ev && Date.now() > ev) return false; }
  return true;
}
function renderExtras() {
  const ann = L('announcement');
  const closed = sessionStorage.getItem('zr_ann_x') === ann;
  $('#announce').hidden = !ann || closed;
  $('#announceText').textContent = ann;
  document.body.classList.toggle('has-announce', !!ann && !closed);

  const audio = $('#music');
  $('#musicBtn').hidden = !S.musicUrl;
  if (S.musicUrl && audio.getAttribute('src') !== S.musicUrl) audio.src = S.musicUrl;

  const wa = (S.contactWhatsapp || '').replace(/[^\d]/g, '').replace(/^0/, '20');
  $('#waContact').hidden = !wa;
  if (wa) $('#waContact').href = `https://wa.me/${wa}`;

  const faqs = (L('faq') || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((l) => l[0] && l[1]);
  $('#faq').hidden = !faqs.length;
  $('#faqList').replaceChildren(...faqs.map(([q, a]) => {
    const d = document.createElement('details'); const sm = document.createElement('summary'); const p = document.createElement('p');
    sm.textContent = q; p.textContent = a; d.append(sm, p); return d;
  }));

  const max = Math.max(1, Math.min(20, +S.maxGuests || 10));
  rsvpForm.guests.max = max;
  if (+rsvpForm.guests.value > max) rsvpForm.guests.value = max;
  rsvpForm.phone.required = !!S.phoneRequired;
  const dl = $('#rsvpDeadline') || Object.assign(document.createElement('p'), { id: 'rsvpDeadline', className: 'rsvp-deadline' });
  if (!dl.isConnected) $('#rsvp .section-head').after(dl);
  const dlMs = S.rsvpDeadline ? eventTime(S.rsvpDeadline) : null;
  dl.hidden = !dlMs || !rsvpOpenNow();
  if (dlMs) dl.textContent = t('deadline', { d: fmt(dlMs, { day: 'numeric', month: 'long' }) });
}
$('#announceX').addEventListener('click', () => { sessionStorage.setItem('zr_ann_x', L('announcement')); renderExtras(); });
$('#musicBtn').addEventListener('click', () => toggleMusic());
function toggleMusic(force) {
  const a = $('#music'); if (!S.musicUrl) return;
  const play = force ?? a.paused;
  if (play) a.play().then(() => $('#musicBtn').classList.add('playing')).catch(() => {});
  else { a.pause(); $('#musicBtn').classList.remove('playing'); }
}

// ---------------- صور العروسين ----------------
let couple = [];
function renderCouple() {
  $('#couple').hidden = !couple.length;
  const strip = $('#coupleStrip');
  strip.classList.toggle('center', couple.length <= 3);
  strip.replaceChildren(...couple.map((c, i) => {
    const f = document.createElement('figure'); const img = new Image(); img.src = c.img; img.alt = ''; img.loading = 'lazy';
    f.append(img); f.addEventListener('click', () => openLb(i, couple.map((x) => ({ id: x.id, thumb: x.img, url: x.img }))));
    return f;
  }));
}

// ---------------- برنامج الحفل ----------------
function renderProgram() {
  const lines = (L('program') || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((l) => l[0]);
  $('#program').hidden = !lines.length;
  $('#timeline').replaceChildren(...lines.map(([time, text], i) => {
    const li = document.createElement('li'); li.className = 'reveal in'; li.style.setProperty('--i', i);
    const tm = document.createElement('time'); tm.textContent = text ? time : '';
    const sp = document.createElement('span'); sp.textContent = text || time;
    li.append(tm, sp); return li;
  }));
}

// ---------------- العداد ----------------
function tick() {
  const ev = eventTime();
  if (!ev) return;
  const now = Date.now();
  const wd = S.weddingDate ? eventTime(S.weddingDate) : null;
  // الحفل شغال دلوقتي (أول 12 ساعة): رسالة بدل العدّاد
  const live = (now >= ev && now - ev < 12 * 3600e3) || (wd && now >= wd && now - wd < 12 * 3600e3);
  $('#countdown').hidden = !!live;
  $('#cdLabel').hidden = !!live;
  $('#countdownDone').hidden = !live;
  if (live) { $('#countdownDone').textContent = t('started'); return; }
  // الهدف: الخطوبة لو لسه، وبعدها الفرح لو متحدد، وبعد كده عدّاد تصاعدي
  let target, key, up = false;
  if (ev > now) { target = ev; key = 'until_engagement'; }
  else if (wd && wd > now) { target = wd; key = 'until_wedding'; }
  else { target = wd && wd < now ? wd : ev; key = wd && wd < now ? 'since_wedding' : 'since_engagement'; up = true; }
  $('#cdLabel').textContent = t(key);
  const d = Math.abs(target - now);
  const pad = (n) => String(n).padStart(2, '0');
  const set = (id, v) => { const el = $(id); if (el.textContent !== v) { el.textContent = v; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); } };
  set('#cdD', pad(Math.floor(d / 864e5)));
  set('#cdH', pad(Math.floor((d % 864e5) / 36e5)));
  set('#cdM', pad(Math.floor((d % 36e5) / 6e4)));
  set('#cdS', pad(Math.floor((d % 6e4) / 1e3)));
  const ring = (id, frac) => { $(id).style.strokeDashoffset = 289 * (1 - Math.max(0, Math.min(1, frac))); };
  ring('#rgD', up ? (Math.floor(d / 864e5) % 365) / 365 : Math.min(d / 864e5, 100) / 100);
  ring('#rgH', ((d % 864e5) / 36e5) / 24);
  ring('#rgM', ((d % 36e5) / 6e4) / 60);
  ring('#rgS', ((d % 6e4) / 1e3) / 60);
  document.body.classList.toggle('counting-up', up);
}
setInterval(tick, 1000);
let lastDay = null;
setInterval(() => { if (S.eventDate && isEventDay() !== lastDay) { lastDay = isEventDay(); render(); } }, 60000);

// ---------------- ملف التقويم .ics ----------------
$('#icsBtn').addEventListener('click', () => {
  const ev = eventTime(); if (!ev) return;
  const z = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ZR//Engagement//EN', 'BEGIN:VEVENT',
    `UID:${ev}@zr`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(ev)}`, `DTEND:${z(ev + 4 * 3600e3)}`,
    `SUMMARY:${S.groomEn} & ${S.brideEn} — Engagement`, `LOCATION:${L('venue')}, ${L('address')}`, `URL:${siteUrl()}`,
    'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: 'engagement.ics' });
  a.click();
});

// ============================================================
//  تأكيد الحضور
// ============================================================
const rsvpForm = $('#rsvpForm');
rsvpForm.addEventListener('change', () => { $('#guestsField').hidden = rsvpForm.attending.value !== 'yes'; });
$$('.stepper button').forEach((b) => b.addEventListener('click', () => {
  const i = rsvpForm.guests; i.value = Math.min(+i.max || 20, Math.max(1, (+i.value || 1) + +b.dataset.step));
}));
rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = rsvpForm.name.value.trim();
  rsvpForm.name.closest('.field').classList.toggle('invalid', !name);
  if (!name) return toast(t('err_name'), true);
  if (S.phoneRequired && rsvpForm.attending.value === 'yes' && !rsvpForm.phone.value.trim()) { rsvpForm.phone.focus(); return toast(t('err_phone'), true); }
  const attending = rsvpForm.attending.value === 'yes';
  const btn = rsvpForm.querySelector('[type=submit]'); btn.disabled = true;
  try {
    await api.addRsvp({ name, phone: rsvpForm.phone.value.trim(), attending,
      guests: attending ? Math.min(+S.maxGuests || 20, 20, Math.max(1, +rsvpForm.guests.value || 1)) : 0, note: rsvpForm.note.value.trim() });
    $('#rsvpDoneTitle').textContent = t(attending ? 'rsvp_yes_done' : 'rsvp_no_done', { name: name.split(' ')[0] });
    rsvpForm.hidden = true; $('#rsvpDone').hidden = false;
    rsvpForm.reset(); $('#guestsField').hidden = false;
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});
$('#rsvpAgain').addEventListener('click', () => { $('#rsvpDone').hidden = true; rsvpForm.hidden = !rsvpOpenNow(); });

// ============================================================
//  لوحة الكتابة بخط اليد
// ============================================================
const pad = $('#pad');
const pctx = pad.getContext('2d');
const COLORS = ['#1c1814', '#a5834a', '#b0473b', '#2f5d8a', '#3f7a52', '#c0628f'];
let penColor = COLORS[0];
let strokes = [];
let current = null;

$('#swatches').innerHTML = COLORS.map((c, i) => `<button type="button" style="background:${c}" data-c="${c}" class="${i ? '' : 'active'}" aria-label="${c}"></button>`).join('');
$('#swatches').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  penColor = b.dataset.c;
  $$('#swatches button').forEach((x) => x.classList.toggle('active', x === b));
});
function redraw() {
  pctx.clearRect(0, 0, pad.width, pad.height);
  for (const s of strokes) {
    pctx.strokeStyle = s.c; pctx.lineWidth = s.w; pctx.lineCap = 'round'; pctx.lineJoin = 'round';
    pctx.beginPath();
    s.p.forEach(([x, y], i) => {
      if (i === 0) { pctx.moveTo(x, y); pctx.lineTo(x + 0.01, y); }
      else { const [px, py] = s.p[i - 1]; pctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); }
    });
    pctx.stroke();
  }
  $('#padHint').style.opacity = strokes.length ? 0 : 1;
}
const padPoint = (e) => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * pad.width / r.width, (e.clientY - r.top) * pad.height / r.height]; };
pad.addEventListener('pointerdown', (e) => {
  pad.setPointerCapture(e.pointerId);
  const scale = pad.width / pad.getBoundingClientRect().width;
  current = { c: penColor, w: +$('#penSize').value * scale * (e.pressure && e.pointerType === 'pen' ? 0.5 + e.pressure : 1), p: [padPoint(e)] };
  strokes.push(current); redraw();
});
pad.addEventListener('pointermove', (e) => { if (!current) return; current.p.push(padPoint(e)); redraw(); });
['pointerup', 'pointercancel'].forEach((ev) => pad.addEventListener(ev, () => { current = null; }));
$('#padUndo').addEventListener('click', () => { strokes.pop(); redraw(); });
$('#padClear').addEventListener('click', () => { strokes = []; redraw(); });

function padImage() {
  // نقص الحواف الفاضية علشان الصورة تبقى خفيفة ومركّزة
  const xs = strokes.flatMap((s) => s.p.map((p) => p[0])), ys = strokes.flatMap((s) => s.p.map((p) => p[1]));
  const m = 30;
  const x0 = Math.max(0, Math.min(...xs) - m), y0 = Math.max(0, Math.min(...ys) - m);
  const x1 = Math.min(pad.width, Math.max(...xs) + m), y1 = Math.min(pad.height, Math.max(...ys) + m);
  const w = Math.max(200, x1 - x0), h = Math.max(100, y1 - y0);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = '#fffdf8'; x.fillRect(0, 0, w, h);
  x.drawImage(pad, x0, y0, w, h, 0, 0, w, h);
  return c.toDataURL('image/jpeg', 0.85);
}

// ============================================================
//  إرسال التهنئة
// ============================================================
let mode = 'text';
$$('.tab').forEach((b) => b.addEventListener('click', () => {
  mode = b.dataset.mode;
  $$('.tab').forEach((x) => x.classList.toggle('active', x === b));
  $$('.mode').forEach((m) => m.classList.toggle('active', m.classList.contains('mode-' + mode)));
}));
const EMOJI = ['🤍', '💍', '🥂', '🎉', '✨', '🌸', '😍', '🥹', '💐', '🕊️'];
$('#emojiRow').innerHTML = EMOJI.map((e) => `<button type="button">${e}</button>`).join('');
$('#emojiRow').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const ta = $('#msgText'); const s = ta.selectionStart ?? ta.value.length;
  ta.setRangeText(b.textContent, s, ta.selectionEnd ?? s, 'end'); ta.focus(); ta.dispatchEvent(new Event('input'));
});
$('#msgText').addEventListener('input', (e) => { $('#msgCount').textContent = e.target.value.length; });
$('#msgName').value = localStorage.getItem('zr_name') || GUEST;
$('#uploaderName').value = localStorage.getItem('zr_name') || GUEST;
if (GUEST) { rsvpForm.name.value = GUEST; $('#seatInput').value = GUEST; }

$('#msgSend').addEventListener('click', async () => {
  const name = $('#msgName').value.trim();
  if (!name) { $('#msgName').focus(); return toast(t('err_name'), true); }
  const text = $('#msgText').value.trim();
  if (mode === 'text' && !text) return toast(t('err_msg'), true);
  if (mode === 'drawing' && !strokes.length) return toast(t('err_draw'), true);
  if (mode === 'voice' && !recData) return toast(t('err_voice'), true);
  const btn = $('#msgSend'); btn.disabled = true;
  try {
    await api.addMessage({ name, relation: $('#msgRelation').value.trim(), type: mode, text: mode === 'text' ? text : '', drawing: mode === 'drawing' ? padImage() : '', audio: mode === 'voice' ? recData : '' });
    localStorage.setItem('zr_name', name);
    $('#msgText').value = ''; $('#msgCount').textContent = '0'; strokes = []; redraw(); resetRec();
    toast(S.moderation ? t('msg_pending') : t('msg_sent'));
    if (!S.moderation) $('#wall').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  حائط التهاني (لحظي)
// ============================================================
let messages = [];
let wallFilter = 'all';
let wallLimit = 12;
const liked = new Set(JSON.parse(localStorage.getItem('zr_liked') || '[]'));
const relTime = (ms) => {
  if (!ms) return '';
  const rtf = new Intl.RelativeTimeFormat(lang === 'ar' ? 'ar-EG' : 'en', { numeric: 'auto' });
  const s = (ms - Date.now()) / 1000;
  for (const [u, n] of [['day', 86400], ['hour', 3600], ['minute', 60]]) if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
  return rtf.format(0, 'minute');
};
function renderWall() {
  const list = messages.filter((m) => wallFilter === 'all' || m.type === wallFilter);
  $('#msgTotal').textContent = messages.length;
  $('#wallEmpty').hidden = list.length > 0;
  $('#messages .wall-head').hidden = messages.length === 0;
  $('#wallMore').hidden = list.length <= wallLimit;
  const wall = $('#wall');
  wall.replaceChildren(...list.slice(0, wallLimit).map((m) => {
    const el = document.createElement('article');
    el.className = 'note';
    if (m.type === 'drawing') {
      const img = new Image(); img.loading = 'lazy'; img.alt = m.name; img.src = m.drawing; el.append(img);
    } else if (m.type === 'voice') {
      const b = document.createElement('div'); b.className = 'voice-badge'; b.innerHTML = '<i class="fa-solid fa-microphone-lines"></i> <span></span>';
      b.querySelector('span').textContent = t('voice_msg');
      const au = document.createElement('audio'); au.controls = true; au.preload = 'none'; au.src = m.audio;
      el.append(b, au);
    } else {
      const p = document.createElement('p'); p.className = 'note-text'; p.textContent = m.text; el.append(p);
    }
    const foot = document.createElement('div'); foot.className = 'note-foot';
    const who = document.createElement('div'); who.className = 'note-who';
    const b = document.createElement('b'); b.textContent = m.name;
    const sm = document.createElement('small'); sm.textContent = [m.relation, relTime(m.createdAt)].filter(Boolean).join(' · ');
    who.append(b, sm);
    const like = document.createElement('button');
    like.className = 'like' + (liked.has(m.id) ? ' on' : '');
    like.innerHTML = `<i class="fa-${liked.has(m.id) ? 'solid' : 'regular'} fa-heart"></i> <span></span>`;
    like.querySelector('span').textContent = m.likes || 0;
    like.addEventListener('click', () => toggleLike(m, like));
    foot.append(who, like); el.append(foot);
    return el;
  }));
}
async function toggleLike(m, btn) {
  const on = !liked.has(m.id);
  on ? liked.add(m.id) : liked.delete(m.id);
  localStorage.setItem('zr_liked', JSON.stringify([...liked]));
  btn.classList.toggle('on', on);
  btn.querySelector('i').className = `fa-${on ? 'solid' : 'regular'} fa-heart`;
  btn.querySelector('span').textContent = Math.max(0, (m.likes || 0) + (on ? 1 : -1));
  try { await api.likeMessage(m.id, on ? 1 : -1); } catch (e) { console.warn(e); }
}
$('#msgFilters').addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  wallFilter = b.dataset.f; wallLimit = 12;
  $$('#msgFilters .chip').forEach((x) => x.classList.toggle('active', x === b));
  renderWall();
});
$('#wallMore').addEventListener('click', () => { wallLimit += 12; renderWall(); });

// ============================================================
//  رفع الصور
// ============================================================
const drop = $('#drop');
drop.addEventListener('click', (e) => { if (e.target.id !== 'uploaderName') $('#fileInput').click(); });
drop.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === drop) $('#fileInput').click(); });
['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', (e) => upload([...e.dataTransfer.files]));
$('#fileInput').addEventListener('change', (e) => { upload([...e.target.files]); e.target.value = ''; });

async function upload(files) {
  if (!files.length) return;
  if (files.length > 20) return toast(t('up_too_many'), true);
  const name = $('#uploaderName').value.trim();
  if (name) localStorage.setItem('zr_name', name);
  const queue = $('#queue');
  let ok = 0;
  for (const f of files) {
    const row = document.createElement('div'); row.className = 'q-item';
    const thumb = new Image(); thumb.src = URL.createObjectURL(f);
    const label = document.createElement('span'); label.textContent = f.name.slice(0, 24);
    const bar = document.createElement('div'); bar.className = 'q-bar'; bar.innerHTML = '<i></i>';
    row.append(thumb, label, bar); queue.prepend(row);
    if (!f.type.startsWith('image/') && !/\.(heic|heif)$/i.test(f.name)) { row.classList.add('err'); label.textContent = t('not_image'); continue; }
    try {
      await api.addPhoto(f, { name }, (p) => { bar.firstChild.style.width = Math.round(p * 100) + '%'; });
      row.classList.add('done'); ok++;
      setTimeout(() => row.remove(), 2500);
    } catch (err) { console.error(err); row.classList.add('err'); label.textContent = errMsg(err); }
  }
  if (ok) toast(t(S.moderation ? 'up_pending' : 'up_done', { n: ok }));
}

// ============================================================
//  المعرض + عارض الصور
// ============================================================
let photos = [];
let galleryLimit = 24;
let lbIndex = 0;
let lbItems = [];
function renderGallery() {
  $('#phTotal').textContent = photos.length;
  $('#galleryEmpty').hidden = photos.length > 0;
  $('#photos .wall-head').hidden = photos.length === 0;
  $('#galleryMore').hidden = photos.length <= galleryLimit;
  $('#gallery').replaceChildren(...photos.slice(0, galleryLimit).map((p, i) => {
    const fig = document.createElement('figure'); fig.className = 'tile';
    const img = new Image(); img.loading = 'lazy'; img.alt = ''; img.src = p.thumb;
    fig.append(img);
    if (p.name) { const c = document.createElement('figcaption'); c.textContent = p.name; fig.append(c); }
    fig.addEventListener('click', () => openLb(i, photos));
    return fig;
  }));
}
$('#galleryMore').addEventListener('click', () => { galleryLimit += 24; renderGallery(); });

async function openLb(i, list) {
  if (list) lbItems = list;
  lbIndex = (i + lbItems.length) % lbItems.length;
  const p = lbItems[lbIndex];
  const img = $('#lbImg');
  $('#lightbox').hidden = false; document.body.style.overflow = 'hidden';
  img.src = p.thumb;
  $('#lbCap').textContent = p.name ? t('photo_by', { name: p.name }) : '';
  const full = await api.getPhotoFull(p);
  if (lbItems[lbIndex] === p) { img.src = full; $('#lbDl').href = full; $('#lbDl').download = `photo-${p.id}.jpg`; }
}
const closeLb = () => { $('#lightbox').hidden = true; document.body.style.overflow = ''; };
$('#lbClose').addEventListener('click', closeLb);
$('#lbPrev').addEventListener('click', () => openLb(lbIndex - 1));
$('#lbNext').addEventListener('click', () => openLb(lbIndex + 1));
$('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLb(); });
document.addEventListener('keydown', (e) => {
  if ($('#lightbox').hidden) return;
  if (e.key === 'Escape') closeLb();
  const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
  if (e.key === back) openLb(lbIndex - 1);
  if (e.key === (back === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight')) openLb(lbIndex + 1);
});
let touchX = null;
$('#lightbox').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('#lightbox').addEventListener('touchend', (e) => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 50) openLb(lbIndex + ((dx > 0) === (lang === 'ar') ? 1 : -1));
});

// ============================================================
//  المشاركة + القائمة + الحركة
// ============================================================
const shareText = () => t('share_text', { g: lang === 'ar' ? S.groomAr : S.groomEn, b: lang === 'ar' ? S.brideAr : S.brideEn });
$('#waShare').addEventListener('click', () => window.open(`https://wa.me/?text=${encodeURIComponent(shareText() + '\n' + siteUrl())}`, '_blank'));
$('#nativeShare').addEventListener('click', async () => {
  if (navigator.share) { try { await navigator.share({ title: document.title, text: shareText(), url: siteUrl() }); } catch {} }
  else { navigator.clipboard?.writeText(siteUrl()); toast(t('copied')); }
});
$('#copyLink').addEventListener('click', () => { navigator.clipboard?.writeText(siteUrl()); toast(t('copied')); });
$('#langBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('zr_lang', lang); render(); });
$('#menuBtn').addEventListener('click', (e) => { e.stopPropagation(); $('#navLinks').classList.toggle('open'); });
document.addEventListener('click', (e) => { if (!e.target.closest('#navLinks')) $('#navLinks').classList.remove('open'); });
$$('#navLinks a').forEach((a) => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
window.addEventListener('scroll', () => $('#nav').classList.toggle('scrolled', scrollY > 40), { passive: true });

const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
$$('.reveal').forEach((el) => io.observe(el));
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) $$('#navLinks a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach((s) => spy.observe(s));
$('#year').textContent = new Date().getFullYear();

// ============================================================
//  دعوة باسم الضيف (?to=الاسم) + ظرف الافتتاح
// ============================================================
function reveal() {
  document.body.classList.remove('locked'); document.body.classList.add('ready');
  startSparkles();
}
const intro = $('#intro');
let introDecided = false;
function decideIntro() {
  if (introDecided) return; introDecided = true;
  if (S.introOn === false || sessionStorage.getItem('zr_opened') || location.hash.length > 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    intro.remove(); reveal();
  } else intro.classList.remove('wait');
}
{
  const open = () => {
    if (intro.classList.contains('open')) return;
    toggleMusic(true);
    intro.classList.add('open'); sessionStorage.setItem('zr_opened', '1');
    setTimeout(() => { intro.classList.add('gone'); reveal(); }, 1700);
    setTimeout(() => intro.remove(), 2800);
  };
  $('#openInvite').addEventListener('click', open);
  $('#envelope').addEventListener('click', open);
}

// جزيئات ذهبية خفيفة في الغلاف
function startSparkles() {
  const c = $('#sparkles'); if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = c.getContext('2d'); let w, h, dpr = Math.min(2, devicePixelRatio || 1);
  const size = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const N = Math.round(Math.min(70, w / 18));
  const ps = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .3, v: Math.random() * .25 + .05, p: Math.random() * 6.28 }));
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
  (function loop(tm) {
    requestAnimationFrame(loop); if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y -= p.v; p.x += Math.sin(tm / 2000 + p.p) * .15;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      const a = .35 + .35 * Math.sin(tm / 700 + p.p);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fillStyle = `rgba(222,190,128,${a})`; ctx.shadowColor = 'rgba(222,190,128,.8)'; ctx.shadowBlur = 6; ctx.fill();
    }
  })(0);
}

// شريط "أكّد حضورك" على الموبايل: يظهر بعد الغلاف ويختفي عند قسم الحضور
const heroEl = $('#home'), rsvpEl = $('#rsvp');
let pastHero = false, atRsvp = false;
const updSticky = () => $('#stickyCta').classList.toggle('show', pastHero && !atRsvp && rsvpOpenNow() && !(S.sectionHidden || []).includes('rsvp'));
new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; updSticky(); }, { threshold: .1 }).observe(heroEl);
new IntersectionObserver(([e]) => { atRsvp = e.isIntersecting; updSticky(); }, { threshold: .05 }).observe(rsvpEl);

// ============================================================
//  التهنئة الصوتية (لحد 30 ثانية)
// ============================================================
let recorder = null, recData = '', recTimer = null, recStart = 0;
if (!window.MediaRecorder || !navigator.mediaDevices?.getUserMedia) $('#voiceTab').hidden = true;
function resetRec() {
  recData = ''; $('#recPreview').hidden = true; $('#recPreview').removeAttribute('src'); $('#recReset').hidden = true;
  $('#recTime').textContent = '0:00'; $('#recHint').textContent = t('rec_hint');
}
$('#recReset').addEventListener('click', resetRec);
$('#recBtn').addEventListener('click', async () => {
  if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find((m) => MediaRecorder.isTypeSupported?.(m)) || '';
    recorder = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: 32000 });
    const chunks = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop()); clearInterval(recTimer); $('#recBtn').classList.remove('on');
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      const fr = new FileReader();
      fr.onload = () => { recData = fr.result; $('#recPreview').src = recData; $('#recPreview').hidden = false; $('#recReset').hidden = false; $('#recHint').textContent = t('rec_done'); };
      fr.readAsDataURL(blob);
    };
    recorder.start(); recStart = Date.now(); $('#recBtn').classList.add('on'); $('#recHint').textContent = t('rec_on');
    recTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - recStart) / 1000);
      $('#recTime').textContent = `0:${String(sec).padStart(2, '0')}`;
      if (sec >= 30) recorder.stop();
    }, 250);
  } catch (e) { console.warn(e); toast(t('err_mic'), true); }
});

// ============================================================
//  قصة الحب
// ============================================================
function renderLoveStory() {
  const items = (L('loveStory') || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((l) => l[0] && l[1]);
  $('#lovestory').hidden = !items.length;
  $('#loveLine').replaceChildren(...items.map(([date, title, text], i) => {
    const li = document.createElement('li'); li.className = 'reveal in'; li.style.transitionDelay = `${i * 120}ms`;
    const d = document.createElement('span'); d.className = 'ls-date'; d.textContent = date;
    const h = document.createElement('h3'); h.textContent = title;
    li.append(d, h);
    if (text) { const p = document.createElement('p'); p.textContent = text; li.append(p); }
    return li;
  }));
}

// ============================================================
//  البث المباشر
// ============================================================
function renderLive() {
  const url = (S.liveUrl || '').trim();
  $('#live').hidden = !url;
  if (!url) return;
  const box = $('#liveFrame');
  if (box.dataset.url === url) return;
  box.dataset.url = url;
  const yt = url.match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/)([\w-]{11})/);
  if (yt) {
    box.innerHTML = `<iframe src="https://www.youtube.com/embed/${yt[1]}?rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Live"></iframe>`;
  } else {
    const a = Object.assign(document.createElement('a'), { className: 'btn btn-gold', href: url, target: '_blank', rel: 'noopener' });
    a.innerHTML = '<i class="fa-solid fa-circle-play"></i> <span></span>'; a.querySelector('span').textContent = t('live_open');
    box.replaceChildren(a);
  }
}

// ============================================================
//  إطار الصور (سيلفي بإطار الحفل)
// ============================================================
const fc = $('#frameCanvas'), fctx = fc.getContext('2d');
let frameImg = null;
async function drawFrame() {
  if (!S.groomEn) return;
  const W = fc.width, H = fc.height;
  const cs = getComputedStyle(document.documentElement);
  const gold = cs.getPropertyValue('--gold').trim() || '#c9a86a', ink = cs.getPropertyValue('--ink').trim() || '#1c1814';
  fctx.fillStyle = ink; fctx.fillRect(0, 0, W, H);
  if (frameImg) {
    const s = Math.max(W / frameImg.width, H / frameImg.height);
    const w = frameImg.width * s, h = frameImg.height * s;
    fctx.drawImage(frameImg, (W - w) / 2, (H - h) / 2, w, h);
  }
  const g = fctx.createLinearGradient(0, H * 0.55, 0, H);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,8,6,.85)');
  fctx.fillStyle = g; fctx.fillRect(0, H * 0.55, W, H * 0.45);
  fctx.strokeStyle = gold; fctx.lineWidth = 3;
  fctx.strokeRect(36, 36, W - 72, H - 72);
  fctx.lineWidth = 1.2; fctx.strokeRect(50, 50, W - 100, H - 100);
  try { await document.fonts.load('110px "Pinyon Script"'); } catch {}
  fctx.textAlign = 'center'; fctx.fillStyle = '#fff';
  fctx.font = '110px "Pinyon Script", "Cormorant Garamond", serif';
  fctx.fillText(`${S.groomEn} & ${S.brideEn}`, W / 2, H - 200);
  fctx.fillStyle = gold; fctx.font = '500 34px "Cormorant Garamond", serif';
  const ev = eventTime();
  const sub = (S.frameTextAr || '').trim() || [ev ? new Intl.DateTimeFormat('en-GB', { timeZone: TZ, day: '2-digit', month: 'long', year: 'numeric' }).format(ev).toUpperCase() : '', S.hashtag].filter(Boolean).join('  ·  ');
  fctx.fillText(sub, W / 2, H - 120);
}
drawFrame();
$('#frameFile').addEventListener('change', (e) => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image(); img.onload = async () => { frameImg = img; await drawFrame(); $('#framePick').hidden = true; $('#frameActions').hidden = false; };
  img.src = URL.createObjectURL(f); e.target.value = '';
});
$('#frameAgain').addEventListener('click', () => $('#frameFile').click());
const frameBlob = () => new Promise((r) => fc.toBlob(r, 'image/jpeg', 0.9));
$('#frameShare').addEventListener('click', async () => {
  const blob = await frameBlob();
  const file = new File([blob], `${S.groomEn}-${S.brideEn}.jpg`, { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: document.title }); return; } catch {} }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: file.name }); a.click();
});
$('#frameUpload').addEventListener('click', async (e) => {
  const btn = e.currentTarget; btn.disabled = true;
  try {
    const blob = await frameBlob();
    await api.addPhoto(new File([blob], 'frame.jpg', { type: 'image/jpeg' }), { name: localStorage.getItem('zr_name') || GUEST || '' });
    toast(S.moderation ? t('up_pending', { n: 1 }) : t('fr_added'));
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  الكويز + لوحة الأوائل
// ============================================================
let quizQs = [], qi = 0, qScore = 0, qName = '', qState = 'start', leaders = [];
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
function renderQuiz() {
  const qs = (L('quiz') || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((l) => l[0] && l[1] && l[2]);
  $('#quiz').hidden = !qs.length;
  if (qState === 'start' || JSON.stringify(qs) !== JSON.stringify(quizQs.map((q) => q.raw))) {
    if (qState !== 'play') { quizQs = qs.map((raw) => ({ raw, q: raw[0], ok: raw[1], opts: shuffle(raw.slice(1)) })); }
  }
  drawQuiz();
}
function drawQuiz() {
  const box = $('#quizBox');
  if (qState === 'start') {
    box.innerHTML = `<div class="qz-start"><p class="qz-q"></p><input id="qzName" maxlength="40"><button class="btn btn-gold" id="qzGo"></button></div>`;
    box.querySelector('.qz-q').textContent = `${quizQs.length} ${lang === 'ar' ? 'أسئلة' : 'questions'} 💍`;
    const inp = box.querySelector('#qzName'); inp.placeholder = t('qz_name'); inp.value = localStorage.getItem('zr_name') || GUEST || '';
    box.querySelector('#qzGo').textContent = t('qz_start');
    box.querySelector('#qzGo').onclick = () => {
      qName = inp.value.trim(); if (!qName) { inp.focus(); return toast(t('err_name'), true); }
      localStorage.setItem('zr_name', qName); qState = 'play'; qi = 0; qScore = 0;
      quizQs = quizQs.map((q) => ({ ...q, opts: shuffle(q.raw.slice(1)) })); drawQuiz();
    };
  } else if (qState === 'play') {
    const q = quizQs[qi];
    box.innerHTML = `<div class="qz-progress"><i style="width:${(qi / quizQs.length) * 100}%"></i></div><p class="qz-q"></p><div class="qz-opts"></div>`;
    box.querySelector('.qz-q').textContent = q.q;
    const opts = box.querySelector('.qz-opts');
    q.opts.forEach((o) => {
      const b = document.createElement('button'); b.textContent = o;
      b.onclick = () => {
        opts.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.textContent === q.ok) x.classList.add('ok'); });
        if (o === q.ok) qScore++; else b.classList.add('bad');
        setTimeout(async () => {
          qi++;
          if (qi >= quizQs.length) {
            qState = 'done'; drawQuiz();
            try { await api.addQuiz({ name: qName, score: qScore, total: quizQs.length }); } catch (e) { console.warn(e); }
          } else drawQuiz();
        }, 900);
      };
      opts.append(b);
    });
  } else {
    const r = qScore / quizQs.length;
    box.innerHTML = `<p class="muted"></p><p class="qz-score">${qScore}/${quizQs.length}</p><p class="qz-q" style="margin:10px 0 18px"></p><button class="btn btn-ghost-dark" id="qzAgain"></button>`;
    box.querySelector('.muted').textContent = t('qz_res');
    box.querySelector('.qz-q').textContent = t(r >= 0.8 ? 'qz_msg_hi' : r >= 0.5 ? 'qz_msg_mid' : 'qz_msg_lo');
    box.querySelector('#qzAgain').textContent = t('qz_again');
    box.querySelector('#qzAgain').onclick = () => { qState = 'start'; drawQuiz(); };
  }
}
function renderLeaders() {
  $('#leader').hidden = !leaders.length;
  $('#leaderList').replaceChildren(...leaders.slice(0, 10).map((l) => {
    const li = document.createElement('li'); const n = document.createElement('span'); n.textContent = l.name;
    const sc = document.createElement('b'); sc.textContent = `${l.score}/${l.total}`; li.append(n, sc); return li;
  }));
}

// ============================================================
//  سكرول ناعم + شريط التقدّم + بارالاكس
// ============================================================
let lenis = null;
function initSmooth() {
  if (lenis || !window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.documentElement.style.scrollBehavior = 'auto';
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
      const el = document.querySelector(a.getAttribute('href')); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    });
  } catch (err) { console.warn('lenis', err); lenis = null; }
}
window.addEventListener('load', initSmooth);
setTimeout(initSmooth, 1500);
const prog = $('#scrollProgress'), heroBg = $('#heroBg'), florals = $$('.floral'), heroInner = $('.hero-inner');
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  if (y < innerHeight * 1.2) {
    heroBg.style.transform = `translateY(${y * 0.35}px) scale(1.08)`;
    florals.forEach((f, i) => { f.style.translate = `0 ${y * (i ? -0.12 : 0.18)}px`; });
    heroInner.style.translate = `0 ${y * 0.18}px`;
    heroInner.style.opacity = Math.max(0, 1 - y / (innerHeight * 0.85));
  }
}
addEventListener('scroll', onScroll, { passive: true });
heroInner.addEventListener('animationend', (e) => { if (e.target === heroInner) { heroInner.style.animation = 'none'; heroInner.style.opacity = '1'; onScroll(); } });
// قفل السكرول الناعم وقت فتح الصورة
new MutationObserver(() => { if (lenis) $('#lightbox').hidden ? lenis.start() : lenis.stop(); }).observe($('#lightbox'), { attributes: true, attributeFilter: ['hidden'] });

// ============================================================
//  تشغيل
// ============================================================
if (DEMO) $('#demoBanner').hidden = false;
if (OFFLINE) { $('#demoBanner').hidden = false; $('#demoBanner').lastElementChild.textContent = lang === 'ar' ? 'تعذّر الاتصال بالسيرفر — جرّب تحدّث الصفحة' : 'Could not reach the server — try refreshing'; }
api.watchSettings((s) => { S = s; render(); decideIntro(); updSticky(); });
api.watchCouple((list) => { couple = list; renderCouple(); });
api.watchQuiz((list) => { leaders = list; renderLeaders(); });
if (GUEST && !sessionStorage.getItem('zr_tracked')) { sessionStorage.setItem('zr_tracked', '1'); api.trackOpen(GUEST).catch(() => {}); }
api.watchMedia((m) => {
  const bg = $('#heroBg');
  if (m.hero) { bg.style.backgroundImage = `url("${m.hero}")`; bg.classList.add('on'); }
  else bg.classList.remove('on');
});
api.watchMessages(false, (list) => { messages = list; renderWall(); });
api.watchPhotos(false, (list) => { photos = list; renderGallery(); });
