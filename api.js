// ============================================================
//  طبقة البيانات: Firebase (لو متظبط) أو وضع تجريبي على الجهاز
//  الموقع ولوحة التحكم بيكلموا الملف ده بس — مفيش Firebase مباشر في أي مكان تاني
// ============================================================
import { FIREBASE_CONFIG, USE_FIREBASE_STORAGE, DEFAULT_SETTINGS } from './config.js?v=12';

const configured = (c) =>
  !!(c && c.apiKey && c.projectId && !/your-|YOUR_/i.test(c.apiKey + c.projectId));

export const DEMO = !configured(FIREBASE_CONFIG);
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---------------- أدوات الصور ----------------
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
    img.src = url;
  });
}
function drawScaled(img, maxDim) {
  const s = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * s));
  const h = Math.max(1, Math.round(img.naturalHeight * s));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return c;
}
// بيرجّع نسخة كاملة مضغوطة (< 900KB) + مصغّرة للمعرض
export async function makeImageVariants(file, fullMax = 1600) {
  const img = await loadImage(file);
  let full = '';
  for (const [dim, q] of [[fullMax, 0.82], [fullMax, 0.65], [1280, 0.65], [1000, 0.6]]) {
    full = drawScaled(img, dim).toDataURL('image/jpeg', q);
    if (full.length < 900000) break;
  }
  const thumb = drawScaled(img, 520).toDataURL('image/jpeg', 0.72);
  return { full, thumb, w: img.naturalWidth, h: img.naturalHeight };
}
export function dataURLtoBlob(dataURL) {
  const [head, b64] = dataURL.split(',');
  const mime = head.match(/:(.*?);/)[1];
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

const byNewest = (a, b) => (b.createdAt || 0) - (a.createdAt || 0);
// مفتاح ثابت لاسم الضيف (علشان نعدّ مرات فتح الدعوة)
export const normName = (x) => String(x || '').trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652\u0640]/g, '').replace(/\s+/g, ' ');
export const slugKey = (name) => 'g_' + [...normName(name)].map((c) => c.codePointAt(0).toString(36)).join('-').slice(0, 400);

// ============================================================
//  الوضع التجريبي (localStorage) — علشان تجرّب من غير Firebase
// ============================================================
function demoBackend() {
  const K = 'zr_demo_';
  const subs = {};
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(K + k)) ?? d; } catch { return d; } };
  const emit = (k) => (subs[k] || []).forEach((f) => f());
  const write = (k, v) => {
    try { localStorage.setItem(K + k, JSON.stringify(v)); }
    catch { throw new Error('quota'); }
    emit(k);
  };
  window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith(K)) emit(e.key.slice(K.length)); });
  const watch = (k, fn) => {
    (subs[k] ||= []).push(fn); fn();
    return () => { subs[k] = subs[k].filter((f) => f !== fn); };
  };
  const list = (k) => read(k, []);
  const patch = (k, id, p) => write(k, list(k).map((x) => (x.id === id ? { ...x, ...p } : x)));
  const remove = (k, id) => write(k, list(k).filter((x) => x.id !== id));
  const settings = () => ({ ...DEFAULT_SETTINGS, ...read('settings', {}) });

  return {
    watchSettings: (cb) => watch('settings', () => cb(settings())),
    saveSettings: async (p) => write('settings', { ...read('settings', {}), ...p }),
    watchMedia: (cb) => watch('media', () => cb(read('media', {}))),
    saveMedia: async (p) => write('media', { ...read('media', {}), ...p }),
    watchCouple: (cb) => watch('couple', () => cb(list('couple').sort((a, b) => a.order - b.order))),
    addCouple: async (file) => {
      const v = await makeImageVariants(file, 1000);
      write('couple', [...list('couple'), { id: newId(), img: v.full, order: Date.now(), createdAt: Date.now() }]);
    },
    updateCouple: async (id, p) => patch('couple', id, p),
    deleteCouple: async (id) => remove('couple', id),

    addMessage: async (m) => {
      const s = settings();
      if (!s.messagesOpen) throw new Error('closed');
      write('messages', [...list('messages'), { ...m, id: newId(), likes: 0, approved: !s.moderation, createdAt: Date.now() }]);
    },
    watchMessages: (admin, cb) => watch('messages', () =>
      cb(list('messages').filter((m) => admin || m.approved).sort(byNewest))),
    likeMessage: async (id, d) => patch('messages', id, { likes: Math.max(0, (list('messages').find((m) => m.id === id)?.likes || 0) + d) }),
    updateMessage: async (id, p) => patch('messages', id, p),
    deleteMessage: async (id) => remove('messages', id),

    addPhoto: async (file, meta = {}, onProgress = () => {}) => {
      const s = settings();
      if (!s.uploadsOpen) throw new Error('closed');
      onProgress(0.3);
      const v = await makeImageVariants(file, 1000);
      onProgress(0.8);
      const id = newId();
      write('photoFiles_' + id, v.full);
      write('photos', [...list('photos'), { id, name: meta.name || '', thumb: v.thumb, url: '', w: v.w, h: v.h, approved: !s.moderation, createdAt: Date.now() }]);
      onProgress(1);
    },
    watchPhotos: (admin, cb) => watch('photos', () => cb(list('photos').filter((p) => admin || p.approved).sort(byNewest))),
    getPhotoFull: async (p) => p.url || read('photoFiles_' + p.id, p.thumb),
    updatePhoto: async (id, p) => patch('photos', id, p),
    deletePhoto: async (p) => { localStorage.removeItem(K + 'photoFiles_' + p.id); remove('photos', p.id); },

    addPost: async (k, v) => write(k, [...list(k), { ...v, id: newId(), createdAt: Date.now() }]),
    watchPosts: (k, cb) => watch(k, () => cb(list(k).sort((a, b) => a.createdAt - b.createdAt))),
    deletePost: async (k, id) => remove(k, id),
    watchDoc: (k, cb) => watch('doc_' + k, () => cb(read('doc_' + k, {}))),
    saveDoc: async (k, v) => write('doc_' + k, v),
    addLeaf: async (v) => write('leaves', [...list('leaves'), { ...v, id: newId(), createdAt: Date.now() }]),
    watchLeaves: (cb) => watch('leaves', () => cb(list('leaves').sort((a, b) => a.createdAt - b.createdAt))),
    deleteLeaf: async (id) => remove('leaves', id),
    addStar: async (v) => write('stars', [...list('stars'), { ...v, id: newId(), createdAt: Date.now() }]),
    watchStars: (cb) => watch('stars', () => cb(list('stars').sort((a, b) => a.createdAt - b.createdAt))),
    deleteStar: async (id) => remove('stars', id),
    addVote: async (v) => write('votes', [...list('votes'), { ...v, id: newId(), createdAt: Date.now() }]),
    watchVotes: (cb) => watch('votes', () => cb(list('votes'))),
    clearVotes: async () => write('votes', []),
    addSong: async (v) => write('songs', [...list('songs'), { ...v, id: newId(), createdAt: Date.now() }]),
    watchSongs: (cb) => watch('songs', () => cb(list('songs').sort(byNewest))),
    deleteSong: async (id) => remove('songs', id),
    watchHearts: (cb) => watch('hearts', () => cb(read('hearts', 0))),
    addHearts: async (n) => write('hearts', read('hearts', 0) + n),
    addCapsule: async (c) => write('capsules', [...list('capsules'), { ...c, id: newId(), createdAt: Date.now() }]),
    watchCapsules: (cb) => watch('capsules', () => cb(list('capsules').sort(byNewest))),
    deleteCapsule: async (id) => remove('capsules', id),
    addQuiz: async (q) => write('quiz', [...list('quiz'), { ...q, id: newId(), createdAt: Date.now() }]),
    watchQuiz: (cb) => watch('quiz', () => cb(list('quiz').sort((a, b) => b.score / b.total - a.score / a.total || a.createdAt - b.createdAt))),
    deleteQuiz: async (id) => remove('quiz', id),
    trackOpen: async (name) => {
      const key = slugKey(name); const all = read('opens', {});
      all[key] = all[key] ? { ...all[key], count: all[key].count + 1, last: Date.now() } : { name, count: 1, first: Date.now(), last: Date.now() };
      write('opens', all);
    },
    watchOpens: (cb) => watch('opens', () => cb(Object.entries(read('opens', {})).map(([id, v]) => ({ id, ...v })))),
    addRsvp: async (r) => {
      if (!settings().rsvpOpen) throw new Error('closed');
      write('rsvps', [...list('rsvps'), { ...r, id: newId(), createdAt: Date.now() }]);
    },
    watchRsvps: (cb) => watch('rsvps', () => cb(list('rsvps').sort(byNewest))),
    deleteRsvp: async (id) => remove('rsvps', id),

    // في الوضع التجريبي أي إيميل/باسورد بيدخل
    onAuth: (cb) => watch('auth', () => { const u = read('auth', null); cb(u ? { user: u, admin: true } : null); }),
    login: async (email) => write('auth', { email, uid: 'demo' }),
    logout: async () => write('auth', null)
  };
}

// ============================================================
//  Firebase (Firestore + Auth + Storage اختياري)
// ============================================================
async function firebaseBackend() {
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [appMod, fs, au] = await Promise.all([
    import(base + 'firebase-app.js'),
    import(base + 'firebase-firestore.js'),
    import(base + 'firebase-auth.js')
  ]);
  const app = appMod.initializeApp(FIREBASE_CONFIG);
  const db = fs.getFirestore(app);
  const auth = au.getAuth(app);
  let st = null, storage = null;
  if (USE_FIREBASE_STORAGE) {
    st = await import(base + 'firebase-storage.js');
    storage = st.getStorage(app);
  }
  const { doc, getDoc, setDoc, collection, onSnapshot, query, where, updateDoc,
    deleteDoc, serverTimestamp, increment, writeBatch } = fs;

  let settings = { ...DEFAULT_SETTINGS };
  const ms = (t) => (t && t.toMillis ? t.toMillis() : t || 0);
  const rows = (snap) => snap.docs
    .map((d) => { const x = d.data({ serverTimestamps: 'estimate' }); return { ...x, id: d.id, createdAt: ms(x.createdAt) }; })
    .sort(byNewest);
  const live = (q, cb) => onSnapshot(q, (s) => cb(rows(s)), (e) => { console.error(e); cb([]); });
  const pub = (name, admin) => (admin ? collection(db, name) : query(collection(db, name), where('approved', '==', true)));
  const fullCache = new Map();

  return {
    watchSettings: (cb) => onSnapshot(doc(db, 'settings', 'site'),
      (d) => { settings = { ...DEFAULT_SETTINGS, ...(d.data() || {}) }; cb(settings); },
      (e) => { console.error(e); cb(settings); }),
    saveSettings: (p) => setDoc(doc(db, 'settings', 'site'), p, { merge: true }),
    watchMedia: (cb) => onSnapshot(doc(db, 'settings', 'media'), (d) => cb(d.data() || {}), () => cb({})),
    saveMedia: (p) => setDoc(doc(db, 'settings', 'media'), p, { merge: true }),
    watchCouple: (cb) => onSnapshot(collection(db, 'couple'),
      (s) => cb(s.docs.map((d) => ({ ...d.data(), id: d.id })).sort((a, b) => (a.order || 0) - (b.order || 0))), () => cb([])),
    addCouple: async (file) => {
      const v = await makeImageVariants(file, 1400);
      await setDoc(doc(collection(db, 'couple')), { img: v.full, order: Date.now(), createdAt: serverTimestamp() });
    },
    updateCouple: (id, p) => updateDoc(doc(db, 'couple', id), p),
    deleteCouple: (id) => deleteDoc(doc(db, 'couple', id)),

    addMessage: (m) => setDoc(doc(collection(db, 'messages')), {
      name: m.name, relation: m.relation || '', type: m.type, text: m.text || '', drawing: m.drawing || '', audio: m.audio || '',
      likes: 0, approved: settings.moderation !== true, createdAt: serverTimestamp()
    }),
    watchMessages: (admin, cb) => live(pub('messages', admin), cb),
    likeMessage: (id, d) => updateDoc(doc(db, 'messages', id), { likes: increment(d) }),
    updateMessage: (id, p) => updateDoc(doc(db, 'messages', id), p),
    deleteMessage: (id) => deleteDoc(doc(db, 'messages', id)),

    addPhoto: async (file, meta = {}, onProgress = () => {}) => {
      onProgress(0.1);
      const v = await makeImageVariants(file);
      onProgress(0.35);
      const ref = doc(collection(db, 'photos'));
      const base = { name: (meta.name || '').slice(0, 40), thumb: v.thumb, w: v.w, h: v.h,
        approved: settings.moderation !== true, createdAt: serverTimestamp() };
      if (storage) {
        const path = `photos/${ref.id}.jpg`;
        const task = st.uploadBytesResumable(st.ref(storage, path), dataURLtoBlob(v.full), { contentType: 'image/jpeg' });
        await new Promise((res, rej) => task.on('state_changed',
          (s) => onProgress(0.35 + 0.55 * (s.bytesTransferred / s.totalBytes)), rej, res));
        const url = await st.getDownloadURL(task.snapshot.ref);
        await setDoc(ref, { ...base, url, storage: path });
      } else {
        const b = writeBatch(db);
        b.set(doc(db, 'photoFiles', ref.id), { data: v.full });
        b.set(ref, { ...base, url: '', storage: '' });
        await b.commit();
      }
      onProgress(1);
    },
    watchPhotos: (admin, cb) => live(pub('photos', admin), cb),
    getPhotoFull: async (p) => {
      if (p.url) return p.url;
      if (fullCache.has(p.id)) return fullCache.get(p.id);
      const d = await getDoc(doc(db, 'photoFiles', p.id));
      const data = d.data()?.data || p.thumb;
      fullCache.set(p.id, data);
      return data;
    },
    updatePhoto: (id, p) => updateDoc(doc(db, 'photos', id), p),
    deletePhoto: async (p) => {
      if (p.storage && storage) { try { await st.deleteObject(st.ref(storage, p.storage)); } catch (e) { console.warn(e); } }
      const b = writeBatch(db);
      b.delete(doc(db, 'photos', p.id));
      b.delete(doc(db, 'photoFiles', p.id));
      await b.commit();
    },

    addPost: (k, v) => setDoc(doc(collection(db, k)), { ...(k === 'bottles' ? { name: v.name, text: v.text } : k === 'beats' ? { name: v.name, bpm: v.bpm } : { name: v.name, color: v.color }), createdAt: serverTimestamp() }),
    watchDoc: (k, cb) => onSnapshot(doc(db, 'settings', k), (d) => cb(d.data() || {}), () => cb({})),
    saveDoc: (k, v) => setDoc(doc(db, 'settings', k), v),
    watchPosts: (k, cb) => live(collection(db, k), (l) => cb(l.reverse())),
    deletePost: (k, id) => deleteDoc(doc(db, k, id)),
    addLeaf: (v) => setDoc(doc(collection(db, 'leaves')), { name: v.name, color: v.color, createdAt: serverTimestamp() }),
    watchLeaves: (cb) => live(collection(db, 'leaves'), (l) => cb(l.reverse())),
    deleteLeaf: (id) => deleteDoc(doc(db, 'leaves', id)),
    addStar: (v) => setDoc(doc(collection(db, 'stars')), { name: v.name, createdAt: serverTimestamp() }),
    watchStars: (cb) => live(collection(db, 'stars'), (l) => cb(l.reverse())),
    deleteStar: (id) => deleteDoc(doc(db, 'stars', id)),
    addVote: (v) => setDoc(doc(collection(db, 'votes')), { poll: v.poll | 0, option: v.option | 0, createdAt: serverTimestamp() }),
    watchVotes: (cb) => live(collection(db, 'votes'), cb),
    clearVotes: async () => { const snap = await fs.getDocs(collection(db, 'votes')); const b = writeBatch(db); snap.docs.slice(0, 450).forEach((d) => b.delete(d.ref)); await b.commit(); },
    addSong: (v) => setDoc(doc(collection(db, 'songs')), { name: v.name, song: v.song, createdAt: serverTimestamp() }),
    watchSongs: (cb) => live(collection(db, 'songs'), cb),
    deleteSong: (id) => deleteDoc(doc(db, 'songs', id)),
    watchHearts: (cb) => onSnapshot(doc(db, 'stats', 'hearts'), (d) => cb(d.data()?.count || 0), () => cb(0)),
    addHearts: async (n) => {
      const ref = doc(db, 'stats', 'hearts'); n = Math.max(1, Math.min(20, n | 0));
      try { await updateDoc(ref, { count: increment(n) }); }
      catch { try { await setDoc(ref, { count: n }); } catch (e) { console.warn(e); } }
    },
    addCapsule: (c) => setDoc(doc(collection(db, 'capsules')), { name: c.name, text: c.text, createdAt: serverTimestamp() }),
    watchCapsules: (cb) => live(collection(db, 'capsules'), cb),
    deleteCapsule: (id) => deleteDoc(doc(db, 'capsules', id)),
    addQuiz: (q) => setDoc(doc(collection(db, 'quiz')), { name: q.name, score: q.score | 0, total: q.total | 0, createdAt: serverTimestamp() }),
    watchQuiz: (cb) => onSnapshot(collection(db, 'quiz'), (snap) => cb(rows(snap).sort((a, b) => b.score / b.total - a.score / a.total || a.createdAt - b.createdAt)), () => cb([])),
    deleteQuiz: (id) => deleteDoc(doc(db, 'quiz', id)),
    trackOpen: async (name) => {
      const ref = doc(db, 'opens', slugKey(name));
      try { await updateDoc(ref, { count: increment(1), last: serverTimestamp() }); }
      catch { try { await setDoc(ref, { name: name.slice(0, 60), count: 1, first: serverTimestamp(), last: serverTimestamp() }); } catch (e) { console.warn(e); } }
    },
    watchOpens: (cb) => onSnapshot(collection(db, 'opens'), (snap) => cb(snap.docs.map((d) => { const x = d.data({ serverTimestamps: 'estimate' }); return { ...x, id: d.id, last: ms(x.last), first: ms(x.first) }; })), () => cb([])),
    addRsvp: (r) => setDoc(doc(collection(db, 'rsvps')), {
      name: r.name, phone: r.phone || '', attending: !!r.attending, guests: r.guests | 0,
      note: r.note || '', createdAt: serverTimestamp()
    }),
    watchRsvps: (cb) => live(collection(db, 'rsvps'), cb),
    deleteRsvp: (id) => deleteDoc(doc(db, 'rsvps', id)),

    onAuth: (cb) => au.onAuthStateChanged(auth, async (user) => {
      if (!user) return cb(null);
      let admin = false;
      try { admin = (await getDoc(doc(db, 'admins', user.uid))).exists(); } catch { admin = false; }
      cb({ user: { email: user.email, uid: user.uid }, admin });
    }),
    login: (email, pass) => au.signInWithEmailAndPassword(auth, email, pass),
    logout: () => au.signOut(auth)
  };
}

// لو مكتبة Firebase ماتحمّلتش (نت ضعيف/محجوب) الموقع مايقفش — يشتغل بنسخة محلية ويبيّن تنبيه
export let OFFLINE = false;
async function connect() {
  if (DEMO) return demoBackend();
  try {
    return await Promise.race([firebaseBackend(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 12000))]);
  } catch (e) {
    console.error('Firebase unavailable', e);
    OFFLINE = true;
    return demoBackend();
  }
}
export const api = await connect();
