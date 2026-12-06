import { api, DEMO, OFFLINE, normName as nn } from './api.js?v=13';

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
    sky_kicker: 'كل أمنية فانوس', sky_title: 'سما الأمنيات', sky_lead: 'اكتب أمنيتك للعروسين وأطلقها فانوس في السما — واضغط على أي فانوس تقرا أمنيته', sky_ph: 'أمنيتك للعروسين…', sky_send: 'أطلق الفانوس', sky_sent: 'فانوسك طار في السما 🏮', sky_err: 'اكتب أمنيتك الأول',
    cap_kicker: 'رسالة للمستقبل', cap_title: 'كبسولة الزمن', cap_lead: 'اكتب رسالة متقفلة للعروسين — مش هيقروها غير يوم {d} 🤍', cap_ph: 'اكتب رسالة هيقروها العروسين بعد سنة…', cap_send: 'اقفل الكبسولة', cap_done: 'اتقفلت كبسولتك 🤍', cap_done_text: 'هتتفتح يوم {d}. شكرًا إنك جزء من حكايتهم.', cap_err: 'اكتب رسالتك الأول',
    tree_kicker: 'علّق قلبك', tree_title: 'شجرة الحب', tree_lead: 'كل ضيف بيعلّق قلب على شجرة العروسين — اختار لونك وسيب اسمك', tree_add: 'علّق قلبي', tree_count: '{n} قلب على الشجرة', tree_done: 'قلبك اتعلّق على الشجرة 💗',
    st_kicker: 'نوّر نجمتك', st_title: 'سما النجوم', st_add: 'نوّر نجمة', st_lead: '{n} نجمة منوّرة — كل نجمة بتكمّل رسمة العروسين في السما', st_lead0: 'كل ضيف بينوّر نجمة، والنجوم بترسم حروف العروسين في السما ✨', st_done: 'نجمتك نوّرت في السما ✨',
    weather: 'الطقس المتوقع', hunt_kicker: 'تحدي الليلة', hunt_title: 'تحدي الصور 📸', hunt_lead: 'خلّص المهام دي وصوّرها — كل صورة بتروح لمعرض الحفل على طول', hunt_done: '{d} من {n} مهام', hunt_all: 'خلّصت التحدي كله 🏆', pl_kicker: 'موسيقانا', pl_title: 'قايمة أغانينا',
    poll_kicker: 'تصويت لايف', poll_title: 'رأيك يهمنا 😄', votes_n: '{n} صوت', song_kicker: 'للدي جي', song_title: 'اطلب أغنيتك', song_lead: 'عاوز تسمع أغنية معيّنة في الحفل؟ اكتبها وهتوصل للدي جي', song_ph: 'اسم الأغنية والمطرب…', song_send: 'ابعت الطلب', song_sent: 'طلبك وصل للدي جي 🎶', song_err: 'اكتب اسم الأغنية',
    scratch_hint: 'اخدش هنا ✨ واكتشف الموعد', hearts_sent: 'وصّلت حبك 💗',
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
    sky_kicker: 'Every wish is a lantern', sky_title: 'Sky of Wishes', sky_lead: 'Write a wish and release it as a lantern — tap any lantern to read it', sky_ph: 'Your wish for the couple…', sky_send: 'Release lantern', sky_sent: 'Your lantern is flying 🏮', sky_err: 'Write your wish first',
    cap_kicker: 'A letter to the future', cap_title: 'Time Capsule', cap_lead: "Write a sealed note — they'll only open it on {d} 🤍", cap_ph: "Write a note they'll read in a year…", cap_send: 'Seal the capsule', cap_done: 'Your capsule is sealed 🤍', cap_done_text: "It opens on {d}. Thank you for being part of their story.", cap_err: 'Write your note first',
    tree_kicker: 'Hang your heart', tree_title: 'The Love Tree', tree_lead: 'Every guest hangs a heart on the couple\'s tree — pick a colour and leave your name', tree_add: 'Hang my heart', tree_count: '{n} hearts on the tree', tree_done: 'Your heart is on the tree 💗',
    st_kicker: 'Light your star', st_title: 'Our Constellation', st_add: 'Light a star', st_lead: '{n} stars shining — each one completes the couple\'s initials in the sky', st_lead0: 'Every guest lights a star, and together they draw the couple\'s initials ✨', st_done: 'Your star is shining ✨',
    weather: 'Forecast', hunt_kicker: "Tonight's challenge", hunt_title: 'Photo Hunt 📸', hunt_lead: 'Complete these shots — every photo goes straight to the gallery', hunt_done: '{d} of {n} done', hunt_all: 'Challenge complete 🏆', pl_kicker: 'Our music', pl_title: 'Our Playlist',
    poll_kicker: 'Live poll', poll_title: 'Cast Your Vote 😄', votes_n: '{n} votes', song_kicker: 'For the DJ', song_title: 'Request a Song', song_lead: 'Want to hear a song at the party? Send it to the DJ', song_ph: 'Song and artist…', song_send: 'Send request', song_sent: 'Sent to the DJ 🎶', song_err: 'Write the song name',
    scratch_hint: 'Scratch here ✨ to reveal the date', hearts_sent: 'Love sent 💗',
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
function applyTemplate() {
  const t = ['classic', 'ivory', 'cinematic', 'modern'].includes(S.template) ? S.template : 'classic';
  ['classic', 'ivory', 'cinematic', 'modern'].forEach((x) => document.body.classList.toggle('tpl-' + x, x === t));
  updateHeroImages();
}
let mediaHero = '';
function updateHeroImages() {
  const src = mediaHero || couple[0]?.img || '';
  const img = $('#heroArchImg');
  if (src) img.src = src; else img.removeAttribute('src');
  const bg = $('#heroBg');
  const useBg = mediaHero || (S.template === 'cinematic' && src);
  if (useBg) { bg.style.backgroundImage = `url("${useBg}")`; bg.classList.add('on'); } else { bg.style.backgroundImage = ''; bg.classList.remove('on'); }
}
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
// الأقسام الجديدة تتحط جنب الفوانيس لو الترتيب المحفوظ قديم
const withNew = (o) => { const r = [...(o || [])]; let at = r.indexOf('sky'); for (const k of ['tree', 'stars']) if (!r.includes(k)) r.splice(at < 0 ? r.length : ++at, 0, k); else at = r.indexOf(k); return r; };
function applySections() {
  const footer = $('.footer');
  let order = [...withNew(S.sectionOrder), 'story', 'lovestory', 'couple', 'event', 'program', 'rsvp', 'seating', 'live', 'sky', 'tree', 'stars', 'messages', 'photos', 'frame', 'quiz', 'hunt', 'polls', 'songs', 'playlist', 'capsule', 'faq']
    .filter((v, i, a) => a.indexOf(v) === i);
  const hidden = new Set(S.sectionHidden || []);
  // وضع يوم الحفل: الصور والتهاني والترابيزة فوق، والحضور بيختفي
  if (isEventDay()) {
    order = ['live', 'hunt', 'photos', 'frame', 'sky', 'seating', 'messages', ...order.filter((x) => !['live', 'hunt', 'photos', 'frame', 'sky', 'seating', 'messages'].includes(x))];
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
  applyTemplate();
  applySections();
  renderExtras();
  renderSeating();
  renderLoveStory();
  renderLive();
  renderQuiz();
  drawFrame();
  renderCapsuleText();
  renderPolls();
  renderHunt();
  $('#fwBtn').hidden = S.fireworksOn === false;
  renderStarsLead();
  renderPlaylist();
  loadWeather();
  $('#heartBtn').hidden = S.heartsOn === false;
  initScratch();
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
let lastLive = null;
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
  if (live && lastLive === false) { fireworks(9000); celebrate(); }
  lastLive = live;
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
    if (attending) celebrate();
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
//  احتفالية (كونفيتي) + هز الموبايل
// ============================================================
function celebrate(big = true) {
  if (S.confettiOn === false || !window.confetti) return;
  const g = getComputedStyle(document.body).getPropertyValue('--gold').trim() || '#c9a86a';
  const colors = [g, '#ffffff', '#f3c4c4', '#e8cf9e'];
  window.confetti({ particleCount: big ? 140 : 70, spread: 90, startVelocity: 42, origin: { y: 0.65 }, colors, scalar: 1.05, disableForReducedMotion: true });
  if (big) setTimeout(() => window.confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0, y: 0.75 }, colors }), 250);
  if (big) setTimeout(() => window.confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1, y: 0.75 }, colors }), 400);
}
let lastShake = 0;
window.addEventListener('devicemotion', (e) => {
  const a = e.accelerationIncludingGravity; if (!a) return;
  const m = Math.sqrt((a.x || 0) ** 2 + (a.y || 0) ** 2 + (a.z || 0) ** 2);
  if (m > 28 && Date.now() - lastShake > 3000) { lastShake = Date.now(); celebrate(); }
});

// ============================================================
//  اخدش التاريخ
// ============================================================
let scratchReady = false;
function initScratch() {
  const cv = $('#scratch');
  const done = localStorage.getItem('zr_scratched') === '1';
  if (S.scratchOn === false || done || !eventTime()) { cv.hidden = true; return; }
  if (scratchReady) return;
  scratchReady = true; cv.hidden = false;
  const draw = () => {
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = x.createLinearGradient(0, 0, r.width, r.height);
    ['#b8925a', '#f3dca6', '#c9a86a', '#f7e7bf', '#a8824a'].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c));
    x.fillStyle = g; x.fillRect(0, 0, r.width, r.height);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`; x.fillRect(Math.random() * r.width, Math.random() * r.height, 1.5, 1.5); }
    x.fillStyle = '#3b2a12'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let fs = Math.max(13, r.height * 0.2);
    do { x.font = `500 ${fs}px "IBM Plex Sans Arabic", sans-serif`; fs -= 1; } while (x.measureText(t('scratch_hint')).width > r.width * 0.88 && fs > 11);
    x.fillText(t('scratch_hint'), r.width / 2, r.height / 2);
  };
  requestAnimationFrame(draw);
  const ctx = cv.getContext('2d');
  let down = false, moves = 0;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const erase = (e) => {
    const [px, py] = pt(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(px, py, 22, 0, Math.PI * 2); ctx.fill();
    if (++moves % 12 === 0) check();
  };
  const check = () => {
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] < 40) clear++;
    if (clear / (d.length / 64) > 0.5) reveal();
  };
  const reveal = () => { cv.classList.add('gone'); localStorage.setItem('zr_scratched', '1'); celebrate(); setTimeout(() => (cv.hidden = true), 900); };
  cv.addEventListener('pointerdown', (e) => { down = true; cv.setPointerCapture(e.pointerId); erase(e); });
  cv.addEventListener('pointermove', (e) => { if (down) erase(e); });
  ['pointerup', 'pointercancel'].forEach((ev) => cv.addEventListener(ev, () => { down = false; }));
}

// ============================================================
//  قلوب لايف — بتطير على شاشات كل الضيوف
// ============================================================
let heartTotal = null, pendingHearts = 0, myHearts = 0, heartTimer = null;
function flyHearts(n, fromBtn = false) {
  const b = $('#heartBtn').getBoundingClientRect();
  for (let i = 0; i < Math.min(n, 10); i++) {
    const h = document.createElement('i');
    h.className = 'fly-heart fa-solid fa-heart';
    const x = fromBtn ? b.left + b.width / 2 : 40 + Math.random() * (innerWidth - 80);
    h.style.left = x + 'px'; h.style.top = (fromBtn ? b.top : innerHeight - 40) + 'px';
    h.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
    h.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);
    h.style.animationDelay = `${i * 90}ms`;
    h.style.color = ['#e0566a', '#f08aa0', '#d64555', getComputedStyle(document.body).getPropertyValue('--gold')][i % 4];
    document.body.append(h); setTimeout(() => h.remove(), 3200 + i * 90);
  }
}
function onHearts(count) {
  if (heartTotal !== null) {
    const others = count - heartTotal - myHearts;
    if (others > 0) flyHearts(others);
  }
  myHearts = 0; heartTotal = count;
  $('#heartCount').textContent = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en').format(count + pendingHearts);
}
$('#heartBtn').addEventListener('click', () => {
  pendingHearts++; flyHearts(1, true);
  const btn = $('#heartBtn'); btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
  $('#heartCount').textContent = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en').format((heartTotal || 0) + pendingHearts);
  clearTimeout(heartTimer);
  heartTimer = setTimeout(async () => {
    const n = Math.min(20, pendingHearts); pendingHearts -= n; myHearts += n;
    try { await api.addHearts(n); } catch (e) { console.warn(e); }
  }, 700);
});

// ============================================================
//  سما الأمنيات — فوانيس بتطير
// ============================================================
const sky = $('#skyCanvas'), sctx = sky.getContext('2d');
let lanterns = [], stars = [], skyW = 0, skyH = 0, skyVisible = false;
function sizeSky() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  skyW = sky.clientWidth; skyH = sky.clientHeight;
  sky.width = skyW * dpr; sky.height = skyH * dpr; sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.round(skyW * skyH / 4500) }, () => ({ x: Math.random() * skyW, y: Math.random() * skyH * 0.85, r: Math.random() * 1.3 + 0.2, p: Math.random() * 6.3 }));
}
const makeLantern = (m, launch = false) => ({
  m, x: launch ? skyW / 2 : 30 + Math.random() * (skyW - 60), y: launch ? skyH + 30 : skyH * (0.25 + Math.random() * 0.85),
  v: 0.18 + Math.random() * 0.3, s: 0.75 + Math.random() * 0.55, p: Math.random() * 6.3
});
function syncLanterns() {
  if (!skyW) return;
  const texts = messages.filter((m) => m.type === 'text' && m.text).slice(0, 45);
  const ids = new Set(lanterns.map((l) => l.m.id));
  const fresh = texts.filter((m) => !ids.has(m.id));
  const launch = lanterns.length > 0;
  fresh.forEach((m) => lanterns.push(makeLantern(m, launch && Date.now() - m.createdAt < 60000)));
  lanterns = lanterns.filter((l) => texts.some((m) => m.id === l.m.id) || l.demo);
  if (!texts.length && !lanterns.length) lanterns = Array.from({ length: 9 }, () => ({ ...makeLantern({ id: 'd' + Math.random(), text: '', name: '' }), demo: true }));
  if (texts.length) lanterns = lanterns.filter((l) => !l.demo);
}
function drawLantern(l, tm) {
  const x = l.x + Math.sin(tm / 1800 + l.p) * 14, y = l.y, s = l.s * 1.1;
  const flick = 0.85 + Math.sin(tm / 160 + l.p * 3) * 0.08;
  const glow = sctx.createRadialGradient(x, y, 2, x, y, 46 * s);
  glow.addColorStop(0, `rgba(255,190,100,${0.45 * flick})`); glow.addColorStop(1, 'rgba(255,150,60,0)');
  sctx.fillStyle = glow; sctx.beginPath(); sctx.arc(x, y, 46 * s, 0, 6.3); sctx.fill();
  const w = 20 * s, h = 26 * s;
  const body = sctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
  body.addColorStop(0, `rgba(255,214,140,${flick})`); body.addColorStop(1, `rgba(255,128,64,${flick})`);
  sctx.fillStyle = body; sctx.beginPath();
  sctx.moveTo(x - w * 0.42, y - h / 2); sctx.lineTo(x + w * 0.42, y - h / 2);
  sctx.quadraticCurveTo(x + w * 0.62, y, x + w * 0.38, y + h / 2); sctx.lineTo(x - w * 0.38, y + h / 2);
  sctx.quadraticCurveTo(x - w * 0.62, y, x - w * 0.42, y - h / 2); sctx.fill();
  sctx.fillStyle = 'rgba(255,245,220,.9)'; sctx.beginPath(); sctx.arc(x, y + h / 2 - 3 * s, 2.4 * s, 0, 6.3); sctx.fill();
  l.hx = x; l.hy = y; l.hr = 24 * s;
}
function skyLoop(tm) {
  requestAnimationFrame(skyLoop);
  if (!skyVisible || !skyW) return;
  sctx.clearRect(0, 0, skyW, skyH);
  for (const st of stars) { sctx.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * Math.sin(tm / 900 + st.p)})`; sctx.fillRect(st.x, st.y, st.r, st.r); }
  for (const l of lanterns) {
    l.y -= l.v; if (l.y < -50) { l.y = skyH + 40; l.x = 30 + Math.random() * (skyW - 60); }
    drawLantern(l, tm);
  }
}
new IntersectionObserver(([e]) => { skyVisible = e.isIntersecting; if (skyVisible && !skyW) { sizeSky(); syncLanterns(); } }).observe(sky);
addEventListener('resize', () => { if (skyW) sizeSky(); });
requestAnimationFrame(skyLoop);
sky.addEventListener('click', (e) => {
  const r = sky.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = lanterns.find((l) => !l.demo && Math.hypot(l.hx - x, l.hy - y) < l.hr + 10);
  if (!hit) { $('#skyCard').hidden = true; return; }
  $('#skyCardText').textContent = hit.m.text; $('#skyCardName').textContent = '— ' + hit.m.name; $('#skyCard').hidden = false;
});
$('#skyName').value = localStorage.getItem('zr_name') || GUEST || '';
$('#skySend').addEventListener('click', async () => {
  const text = $('#skyWish').value.trim(), name = $('#skyName').value.trim();
  if (!text) return toast(t('sky_err'), true);
  if (!name) { $('#skyName').focus(); return toast(t('err_name'), true); }
  const btn = $('#skySend'); btn.disabled = true;
  try {
    await api.addMessage({ name, relation: '', type: 'text', text, drawing: '', audio: '' });
    localStorage.setItem('zr_name', name); $('#skyWish').value = '';
    lanterns.push(makeLantern({ id: 'mine' + Date.now(), text, name }, true));
    toast(S.moderation ? t('msg_pending') : t('sky_sent')); celebrate(false);
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  تصويت لايف
// ============================================================
let votes = [], songs = [];
const myVotes = JSON.parse(localStorage.getItem('zr_votes') || '{}');
function renderPolls() {
  const polls = (L('polls') || '').split('\n').map((l) => l.split('|').map((x) => x.trim()).filter(Boolean)).filter((l) => l.length >= 3).slice(0, 20);
  $('#polls').hidden = !polls.length;
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en');
  $('#pollList').replaceChildren(...polls.map(([q, ...opts], pi) => {
    const box = document.createElement('div'); box.className = 'poll';
    const h = document.createElement('h3'); h.textContent = q; box.append(h);
    const pv = votes.filter((v) => v.poll === pi), total = pv.length, voted = pi in myVotes;
    opts.slice(0, 10).forEach((o, oi) => {
      const n = pv.filter((v) => v.option === oi).length, pct = total ? Math.round((n / total) * 100) : 0;
      const b = document.createElement('button'); b.className = 'poll-opt' + (myVotes[pi] === oi ? ' mine' : '');
      b.innerHTML = '<i class="bar"></i><span></span><b></b>';
      b.querySelector('span').textContent = o;
      b.querySelector('b').textContent = voted ? pct + '%' : '';
      if (voted) requestAnimationFrame(() => { b.querySelector('.bar').style.width = pct + '%'; });
      b.disabled = voted;
      b.addEventListener('click', async () => {
        myVotes[pi] = oi; localStorage.setItem('zr_votes', JSON.stringify(myVotes));
        votes = [...votes, { poll: pi, option: oi }]; renderPolls(); celebrate(false);
        try { await api.addVote({ poll: pi, option: oi }); } catch (e) { console.warn(e); }
      });
      box.append(b);
    });
    const sm = document.createElement('small'); sm.textContent = t('votes_n', { n: nf.format(total) }); box.append(sm);
    return box;
  }));
}

// ============================================================
//  أدوات رسم مشتركة
// ============================================================
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t2 = Math.imul(seed ^ (seed >>> 15), 1 | seed); t2 = (t2 + Math.imul(t2 ^ (t2 >>> 7), 61 | t2)) ^ t2; return ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296; };
function heartPath(c, x, y, s) {
  c.beginPath(); c.moveTo(x, y + s * 0.3);
  c.bezierCurveTo(x - s * 0.55, y - s * 0.15, x - s * 0.35, y - s * 0.62, x, y - s * 0.32);
  c.bezierCurveTo(x + s * 0.35, y - s * 0.62, x + s * 0.55, y - s * 0.15, x, y + s * 0.3);
  c.closePath();
}
const onScreen = (el, cb) => new IntersectionObserver(([e]) => cb(e.isIntersecting)).observe(el);

// ============================================================
//  شجرة الحب
// ============================================================
const TREE_COLORS = ['#e0566a', '#f29bb0', '#c9a86a', '#b06ab3', '#e88a4f', '#6aa5c9'];
let leaves = [], treeDirty = true, treeVis = false, treeColor = TREE_COLORS[0], treeSlots = [], treeImg = null, tW = 0, tH = 0, treeNew = new Map();
const tc = $('#treeCanvas'), tctx = tc.getContext('2d');
$('#treeColors').innerHTML = TREE_COLORS.map((c, i) => `<button type="button" style="background:${c}" data-c="${c}" class="${i ? '' : 'on'}" aria-label="${c}"></button>`).join('');
$('#treeColors').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; treeColor = b.dataset.c; $$('#treeColors button').forEach((x) => x.classList.toggle('on', x === b)); });
$('#treeName').value = localStorage.getItem('zr_name') || GUEST || '';
function buildTree() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  tW = tc.clientWidth; tH = tc.clientHeight; if (!tW) return;
  tc.width = tW * dpr; tc.height = tH * dpr; tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const off = document.createElement('canvas'); off.width = tW * dpr; off.height = tH * dpr;
  const o = off.getContext('2d'); o.setTransform(dpr, 0, 0, dpr, 0, 0);
  const R = rng(20251107); const slots = [];
  const ink = getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#2b2520';
  o.strokeStyle = ink; o.lineCap = 'round';
  const branch = (x, y, len, ang, w, d) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    o.lineWidth = w; o.globalAlpha = 0.85;
    o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo((x + x2) / 2 + (R() - 0.5) * len * 0.25, (y + y2) / 2, x2, y2); o.stroke();
    if (d <= 3) for (let k = 0; k < 4; k++) { const t2 = 0.3 + R() * 0.7; slots.push([x + (x2 - x) * t2 + (R() - 0.5) * 26, y + (y2 - y) * t2 + (R() - 0.5) * 26]); }
    if (d === 0) return;
    const n = d > 5 ? 2 : 2 + (R() > 0.6 ? 1 : 0);
    for (let i = 0; i < n; i++) branch(x2, y2, len * (0.68 + R() * 0.12), ang + (i - (n - 1) / 2) * (0.42 + R() * 0.25) + (R() - 0.5) * 0.2, Math.max(0.8, w * 0.68), d - 1);
  };
  const base = Math.min(tW, tH * 1.2);
  branch(tW / 2, tH * 0.98, base * 0.2, -Math.PI / 2, base * 0.035, 8);
  o.globalAlpha = 0.35; o.fillStyle = ink; o.beginPath(); o.ellipse(tW / 2, tH * 0.985, base * 0.18, 6, 0, 0, Math.PI * 2); o.fill();
  treeImg = off;
  const R2 = rng(7); treeSlots = slots.filter(([x, y]) => y < tH * 0.8).map((p) => [R2(), p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  treeDirty = true;
}
function renderTreeCount() { $('#treeCount').textContent = leaves.length ? t('tree_count', { n: new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en').format(leaves.length) }) : ''; }
function treeLoop(tm) {
  requestAnimationFrame(treeLoop);
  if (!treeVis || !treeImg) return;
  tctx.clearRect(0, 0, tW, tH);
  tctx.drawImage(treeImg, 0, 0, tW, tH);
  const n = leaves.length;
  if (!n) { for (let i = 0; i < 18; i++) { const [x, y] = treeSlots[i * 7 % treeSlots.length] || [0, 0]; tctx.globalAlpha = 0.25 + 0.15 * Math.sin(tm / 600 + i); heartPath(tctx, x, y, 12); tctx.strokeStyle = '#c9a86a'; tctx.lineWidth = 1.2; tctx.stroke(); } tctx.globalAlpha = 1; return; }
  leaves.forEach((l, i) => {
    const slot = treeSlots[i % treeSlots.length]; if (!slot) return;
    const ring = Math.floor(i / treeSlots.length);
    const sway = Math.sin(tm / 900 + i * 1.7) * 2;
    const born = treeNew.get(l.id); let sc = 1;
    if (born) { const k = Math.min(1, (tm - born) / 700); sc = k < 1 ? 0.2 + 1.25 * Math.sin(k * Math.PI / 2) - 0.25 * k : 1; if (k >= 1) treeNew.delete(l.id); }
    const sz = (n > 150 ? 11 : n > 60 ? 14 : 17) * sc * (1 - ring * 0.15);
    const x = slot[0] + sway + ring * 6, y = slot[1] + ring * 6;
    tctx.save(); tctx.translate(x, y); tctx.rotate(Math.sin(i) * 0.4);
    heartPath(tctx, 0, 0, sz); tctx.fillStyle = l.color || '#e0566a'; tctx.globalAlpha = 0.92; tctx.fill();
    tctx.restore(); l._x = x; l._y = y; l._r = sz;
  });
  tctx.globalAlpha = 1;
}
onScreen(tc, (v) => { treeVis = v; if (v && !tW) buildTree(); });
addEventListener('resize', () => { if (tW) buildTree(); });
requestAnimationFrame(treeLoop);
tc.addEventListener('click', (e) => {
  const r = tc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = [...leaves].reverse().find((l) => l._x != null && Math.hypot(l._x - x, l._y - y) < l._r + 6);
  const tip = $('#treeTip');
  if (!hit) { tip.hidden = true; return; }
  tip.textContent = hit.name; tip.style.left = hit._x + 'px'; tip.style.top = hit._y + 'px'; tip.hidden = false;
  clearTimeout(tip._t); tip._t = setTimeout(() => (tip.hidden = true), 2500);
});
$('#treeAdd').addEventListener('click', async () => {
  const name = $('#treeName').value.trim();
  if (!name) { $('#treeName').focus(); return toast(t('err_name'), true); }
  const btn = $('#treeAdd'); btn.disabled = true;
  try {
    const before = new Set(leaves.map((l) => l.id));
    await api.addLeaf({ name, color: treeColor });
    localStorage.setItem('zr_name', name);
    setTimeout(() => leaves.forEach((l) => { if (!before.has(l.id)) treeNew.set(l.id, performance.now()); }), 50);
    toast(t('tree_done')); celebrate(false);
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  سما النجوم — النجوم بترسم حروف العروسين
// ============================================================
let gstars = [], shapePts = [], bgStars = [], sW = 0, sH = 0, starsVis = false, starNew = new Map();
const scv = $('#starsCanvas'), sc2 = scv.getContext('2d');
function buildStars() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  sW = scv.clientWidth; sH = scv.clientHeight; if (!sW) return;
  scv.width = sW * dpr; scv.height = sH * dpr; sc2.setTransform(dpr, 0, 0, dpr, 0, 0);
  const space = $('.stars-space').getBoundingClientRect(), top = space.top - scv.getBoundingClientRect().top;
  const boxW = Math.min(sW * 0.9, 760), boxH = space.height;
  const off = document.createElement('canvas'); off.width = Math.round(boxW); off.height = Math.round(boxH);
  const o = off.getContext('2d');
  const txt = `${(S.groomEn || 'Z')[0]} ♥ ${(S.brideEn || 'R')[0]}`;
  let fs = boxH * 0.95; o.font = `700 ${fs}px Georgia, serif`;
  while (o.measureText(txt).width > boxW * 0.95 && fs > 20) { fs -= 4; o.font = `700 ${fs}px Georgia, serif`; }
  o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText(txt, boxW / 2, boxH / 2);
  const data = o.getImageData(0, 0, off.width, off.height).data;
  const step = Math.max(9, Math.round(boxW / 46)); const pts = [];
  for (let y = 0; y < off.height; y += step) for (let x = 0; x < off.width; x += step) if (data[(y * off.width + x) * 4 + 3] > 128) pts.push([x + (sW - boxW) / 2, y + top]);
  const R = rng(14); shapePts = pts.map((p) => [R(), p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const R3 = rng(99); bgStars = Array.from({ length: Math.round(sW * sH / 3500) }, () => ({ x: R3() * sW, y: R3() * sH, r: R3() * 1.1 + 0.2, p: R3() * 6.3 }));
  layoutStars();
}
function layoutStars() {
  if (!sW) return;
  const R = rng(5);
  gstars.forEach((g, i) => {
    if (i < shapePts.length) { [g.tx, g.ty] = shapePts[i]; g.onShape = true; }
    else { g.tx = R() * sW; g.ty = R() * sH * 0.9; g.onShape = false; }
    if (g.x == null) { const fresh = starNew.has(g.id); g.x = fresh ? sW / 2 : g.tx; g.y = fresh ? sH + 20 : g.ty; }
  });
}
function renderStarsLead() {
  const n = gstars.length;
  $('#starsLead').textContent = n ? t('st_lead', { n: new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en').format(n) }) : t('st_lead0');
}
function starsLoop(tm) {
  requestAnimationFrame(starsLoop);
  if (!starsVis || !sW) return;
  sc2.clearRect(0, 0, sW, sH);
  for (const b of bgStars) { sc2.globalAlpha = 0.3 + 0.3 * Math.sin(tm / 1100 + b.p); sc2.fillStyle = '#fff'; sc2.fillRect(b.x, b.y, b.r, b.r); }
  sc2.fillStyle = '#9fb4ff';
  shapePts.forEach(([x, y], i) => { if (i >= gstars.length) { sc2.globalAlpha = 0.1 + 0.05 * Math.sin(tm / 900 + i); sc2.beginPath(); sc2.arc(x, y, 1.6, 0, 6.3); sc2.fill(); } });
  const on = gstars.filter((g) => g.onShape);
  sc2.strokeStyle = 'rgba(188,208,255,.22)'; sc2.lineWidth = 0.8;
  for (let i = 0; i < on.length; i++) for (let j = i + 1; j < Math.min(on.length, i + 40); j++) {
    const a = on[i], b = on[j], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < 34) { sc2.globalAlpha = 1 - d / 34; sc2.beginPath(); sc2.moveTo(a.x, a.y); sc2.lineTo(b.x, b.y); sc2.stroke(); }
  }
  for (const g of gstars) {
    g.x += (g.tx - g.x) * 0.04; g.y += (g.ty - g.y) * 0.04;
    const tw = 0.75 + 0.25 * Math.sin(tm / 500 + g.tx);
    const gr = sc2.createRadialGradient(g.x, g.y, 0, g.x, g.y, 10);
    gr.addColorStop(0, `rgba(255,255,255,${tw})`); gr.addColorStop(0.3, `rgba(190,210,255,${0.5 * tw})`); gr.addColorStop(1, 'rgba(160,190,255,0)');
    sc2.globalAlpha = 1; sc2.fillStyle = gr; sc2.beginPath(); sc2.arc(g.x, g.y, 10, 0, 6.3); sc2.fill();
  }
  sc2.globalAlpha = 1;
}
onScreen(scv, (v) => { starsVis = v; if (v && !sW) buildStars(); });
addEventListener('resize', () => { if (sW) { gstars.forEach((g) => { g.x = null; }); buildStars(); } });
requestAnimationFrame(starsLoop);
$('#stars').addEventListener('click', (e) => {
  if (e.target.closest('.stars-form')) return;
  const r = scv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = gstars.find((g) => Math.hypot(g.x - x, g.y - y) < 12);
  const tip = $('#starTip');
  if (!hit) { tip.hidden = true; return; }
  const cr = $('#stars .container').getBoundingClientRect();
  tip.textContent = '✨ ' + hit.name; tip.style.left = (e.clientX - cr.left) + 'px'; tip.style.top = (e.clientY - cr.top) + 'px'; tip.hidden = false;
  clearTimeout(tip._t); tip._t = setTimeout(() => (tip.hidden = true), 2500);
});
$('#starName').value = localStorage.getItem('zr_name') || GUEST || '';
$('#starAdd').addEventListener('click', async () => {
  const name = $('#starName').value.trim();
  if (!name) { $('#starName').focus(); return toast(t('err_name'), true); }
  const btn = $('#starAdd'); btn.disabled = true;
  try {
    const before = new Set(gstars.map((g) => g.id));
    await api.addStar({ name });
    localStorage.setItem('zr_name', name);
    setTimeout(() => gstars.forEach((g) => { if (!before.has(g.id)) { g.x = sW / 2; g.y = sH + 20; } }), 30);
    toast(t('st_done'));
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  ألعاب نارية
// ============================================================
const fwc = $('#fireworks'), fx = fwc.getContext('2d');
let fwParts = [], fwRockets = [], fwUntil = 0, fwRunning = false;
function fireworks(ms = 6000) {
  if (S.fireworksOn === false || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  fwUntil = performance.now() + ms; fwc.hidden = false;
  const dpr = Math.min(2, devicePixelRatio || 1); fwc.width = innerWidth * dpr; fwc.height = innerHeight * dpr; fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!fwRunning) { fwRunning = true; requestAnimationFrame(fwLoop); }
}
const FW_COLORS = ['#ffd27a', '#ff6b8b', '#9fd3ff', '#c9a86a', '#ffffff', '#b98cff'];
function fwLoop(tm) {
  const W = innerWidth, H = innerHeight;
  if (tm < fwUntil && Math.random() < 0.06) fwRockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vy: -(8 + Math.random() * 4), ty: H * (0.15 + Math.random() * 0.3), c: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)] });
  fx.globalCompositeOperation = 'destination-out'; fx.fillStyle = 'rgba(0,0,0,.22)'; fx.fillRect(0, 0, W, H);
  fx.globalCompositeOperation = 'lighter';
  fwRockets = fwRockets.filter((r) => {
    r.y += r.vy; r.vy *= 0.985; fx.fillStyle = r.c; fx.fillRect(r.x, r.y, 2, 6);
    if (r.y <= r.ty || r.vy > -1.5) {
      const n = 70 + Math.floor(Math.random() * 40);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, sp = 1.5 + Math.random() * 3.5; fwParts.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: r.c }); }
      return false;
    }
    return true;
  });
  fwParts = fwParts.filter((p) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.life -= 0.012;
    fx.globalAlpha = Math.max(0, p.life); fx.fillStyle = p.c; fx.beginPath(); fx.arc(p.x, p.y, 1.8, 0, 6.3); fx.fill();
    return p.life > 0;
  });
  fx.globalAlpha = 1;
  if (tm < fwUntil || fwParts.length || fwRockets.length) requestAnimationFrame(fwLoop);
  else { fwRunning = false; fx.clearRect(0, 0, W, H); fwc.hidden = true; }
}
$('#fwBtn').addEventListener('click', () => fireworks(5000));

// ============================================================
//  طقس يوم الحفل (Open-Meteo — مجاني ومن غير مفتاح)
// ============================================================
let wxKey = '';
const WX = [[0, '☀️', 'صحو', 'Clear'], [2, '🌤️', 'غائم جزئيًا', 'Partly cloudy'], [3, '☁️', 'غائم', 'Cloudy'], [48, '🌫️', 'شبورة', 'Fog'], [57, '🌦️', 'رذاذ', 'Drizzle'], [67, '🌧️', 'مطر', 'Rain'], [77, '❄️', 'تلج', 'Snow'], [82, '🌧️', 'زخات مطر', 'Showers'], [99, '⛈️', 'عاصفة رعدية', 'Thunderstorm']];
async function loadWeather() {
  const card = $('#weatherCard'), ev = eventTime();
  const days = ev ? (ev - Date.now()) / 864e5 : -1;
  if (S.weatherOn === false || days < -0.5 || days > 15) { card.hidden = true; return; }
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(ev);
  const key = `${date}|${S.weatherLat}|${S.weatherLon}|${lang}`;
  if (key === wxKey) return; wxKey = key;
  try {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${+S.weatherLat || 31.05}&longitude=${+S.weatherLon || 31.38}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Africa%2FCairo&start_date=${date}&end_date=${date}`;
    const d = (await (await fetch(u)).json()).daily;
    const code = d.weather_code[0], w = WX.find((x) => code <= x[0]) || WX[WX.length - 1];
    const tmax = Math.round(d.temperature_2m_max[0]), tmin = Math.round(d.temperature_2m_min[0]), rain = d.precipitation_probability_max[0];
    $('#weatherText').innerHTML = `<span class="wx">${w[1]}</span><b>${tmax}°</b><span></span>`;
    $('#weatherText span:last-child').textContent = `${lang === 'ar' ? w[2] : w[3]} · ${tmin}°–${tmax}°${rain != null ? ` · ☔ ${rain}%` : ''}`;
    card.hidden = false;
  } catch (e) { console.warn('weather', e); card.hidden = true; }
}

// ============================================================
//  تحدي الصور
// ============================================================
const huntDone = JSON.parse(localStorage.getItem('zr_hunt') || '{}');
let huntItem = null;
function renderHunt() {
  const items = (L('hunt') || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 24);
  $('#hunt').hidden = !items.length || S.uploadsOpen === false;
  const done = items.filter((x) => huntDone[x]).length;
  $('#huntBar').style.width = items.length ? (done / items.length) * 100 + '%' : '0';
  $('#huntCount').textContent = done === items.length && done ? t('hunt_all') : t('hunt_done', { d: done, n: items.length });
  $('#huntList').replaceChildren(...items.map((it, i) => {
    const li = document.createElement('li'); li.className = huntDone[it] ? 'done' : '';
    li.innerHTML = `<span class="n">${huntDone[it] ? '✓' : i + 1}</span><span></span><button aria-label="Upload"><i class="fa-solid fa-camera"></i></button>`;
    li.children[1].textContent = it;
    li.querySelector('button').addEventListener('click', () => { huntItem = it; $('#huntFile').click(); });
    return li;
  }));
}
$('#huntFile').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !huntItem) return;
  const name = (localStorage.getItem('zr_name') || GUEST || '').slice(0, 20);
  try {
    toast('⏳');
    await api.addPhoto(f, { name: `${name ? name + ' · ' : ''}🎯 ${huntItem}`.slice(0, 40) });
    huntDone[huntItem] = 1; localStorage.setItem('zr_hunt', JSON.stringify(huntDone));
    renderHunt();
    const items = (L('hunt') || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const all = items.every((x) => huntDone[x]);
    celebrate(all); toast(all ? t('hunt_all') : (S.moderation ? t('up_pending', { n: 1 }) : t('up_done', { n: 1 })));
  } catch (err) { console.error(err); toast(errMsg(err), true); }
});

// ============================================================
//  قايمة أغانينا
// ============================================================
function renderPlaylist() {
  const url = (S.playlistUrl || '').trim(), box = $('#playlistFrame');
  $('#playlist').hidden = !url;
  if (!url || box.dataset.url === url) return;
  box.dataset.url = url;
  const sp = url.match(/open\.spotify\.com\/(playlist|album|track)\/([\w]+)/);
  const yt = url.match(/[?&]list=([\w-]+)/);
  const src = sp ? `https://open.spotify.com/embed/${sp[1]}/${sp[2]}?theme=0` : yt ? `https://www.youtube.com/embed/videoseries?list=${yt[1]}` : '';
  box.innerHTML = src ? `<iframe src="${src}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Playlist"></iframe>` : '';
  if (!src) $('#playlist').hidden = true;
}

// ============================================================
//  طلبات الأغاني
// ============================================================
function renderSongs() {
  $('#songList').replaceChildren(...songs.slice(0, 30).map((sg) => {
    const li = document.createElement('li'); li.innerHTML = '<i class="fa-solid fa-compact-disc"></i><span></span><small></small>';
    li.querySelector('span').textContent = sg.song; li.querySelector('small').textContent = sg.name; return li;
  }));
}
$('#songBy').value = localStorage.getItem('zr_name') || GUEST || '';
$('#songSend').addEventListener('click', async () => {
  const song = $('#songName').value.trim(), name = $('#songBy').value.trim();
  if (song.length < 2) return toast(t('song_err'), true);
  if (!name) { $('#songBy').focus(); return toast(t('err_name'), true); }
  const btn = $('#songSend'); btn.disabled = true;
  try { await api.addSong({ name, song }); $('#songName').value = ''; localStorage.setItem('zr_name', name); toast(t('song_sent')); }
  catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

// ============================================================
//  كبسولة الزمن
// ============================================================
function capsuleOpenMs() {
  if (S.capsuleDate) return eventTime(S.capsuleDate);
  const ev = eventTime(); return ev ? ev + 365 * 864e5 : null;
}
function renderCapsuleText() {
  const ms = capsuleOpenMs();
  const d = ms ? fmt(ms, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  $('#capLead').textContent = t('cap_lead', { d });
  $('#capDoneText').textContent = t('cap_done_text', { d });
}
$('#capName').value = localStorage.getItem('zr_name') || GUEST || '';
$('#capSend').addEventListener('click', async () => {
  const text = $('#capText').value.trim(), name = $('#capName').value.trim();
  if (!text) return toast(t('cap_err'), true);
  if (!name) { $('#capName').focus(); return toast(t('err_name'), true); }
  const btn = $('#capSend'); btn.disabled = true;
  try {
    await api.addCapsule({ name, text });
    localStorage.setItem('zr_name', name);
    $('#capsuleBox').hidden = true; $('#capSealed').hidden = false; celebrate(false);
  } catch (err) { console.error(err); toast(errMsg(err), true); }
  btn.disabled = false;
});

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
api.watchCouple((list) => { couple = list; renderCouple(); updateHeroImages(); });
api.watchHearts(onHearts);
api.watchVotes((l) => { votes = l; renderPolls(); });
api.watchLeaves((l) => { leaves = l; treeDirty = true; renderTreeCount(); });
api.watchStars((l) => { gstars = l; layoutStars(); renderStarsLead(); });
api.watchSongs((l) => { songs = l; renderSongs(); });
api.watchQuiz((list) => { leaders = list; renderLeaders(); });
if (GUEST && !sessionStorage.getItem('zr_tracked')) { sessionStorage.setItem('zr_tracked', '1'); api.trackOpen(GUEST).catch(() => {}); }
api.watchMedia((m) => { mediaHero = m.hero || ''; updateHeroImages(); });
api.watchMessages(false, (list) => { messages = list; renderWall(); syncLanterns(); });
api.watchPhotos(false, (list) => { photos = list; renderGallery(); });
