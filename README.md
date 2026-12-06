# Zeyad & Rawan — موقع الخطوبة + لوحة التحكم

## الملفات
| الملف | الوظيفة |
|---|---|
| `index.html` | الموقع للضيوف |
| `admin.html` | لوحة التحكم |
| `config.js` | **الملف الوحيد اللي بتعدّله** (بيانات Firebase) |
| `api.js` | كل التعامل مع Firebase |
| `firestore.rules` / `storage.rules` | قواعد الأمان |

من غير Firebase الموقع شغال **وضع تجريبي** (البيانات على الجهاز بس). جرّبه بأي سيرفر محلي:
`python3 -m http.server` وافتح `http://localhost:8000` (لازم سيرفر، مش فتح الملف مباشرة).

## ربط Firebase (مرة واحدة)
1. [console.firebase.google.com](https://console.firebase.google.com) ← **Add project**.
2. **Build ← Firestore Database ← Create database** (Production mode، أقرب region زي `europe-west`).
3. **Build ← Authentication ← Get started ← Email/Password ← Enable**.
   بعدها **Users ← Add user** واعمل إيميل وباسورد الأدمن.
4. **Project settings ← Your apps ← Web (`</>`)** ← انسخ `firebaseConfig` وحطه في `config.js`.
5. **Firestore ← Rules** ← الصق محتوى `firestore.rules` ← **Publish**.
6. خلّي حسابك أدمن: **Firestore ← Start collection** باسم `admins`، والـ Document ID = الـ **UID** بتاع اليوزر
   (من Authentication ← Users)، وأي حقل مثلًا `role: "owner"`.
   (لو دخلت اللوحة قبل الخطوة دي، هتظهرلك رسالة فيها المسار بالـ UID جاهز.)
7. **Authentication ← Settings ← Authorized domains** ← ضيف `zeyadandrawan.site`.
8. ادخل `admin.html` ← **الإعدادات** ← اظبط التاريخ والمكان ← **حفظ** (لازم تحفظ مرة واحدة على الأقل).

## الصور
- الافتراضي: الصور بتتضغط (≈ 300KB) وتتحفظ جوه Firestore — **شغال على الخطة المجانية**
  (مساحة 1GB ≈ 3000 صورة).
- لو عندك خطة Blaze: `USE_FIREBASE_STORAGE = true` + فعّل Storage + الصق `storage.rules`.

## الرفع على الدومين
أي استضافة ملفات ثابتة: GitHub Pages / Cloudflare Pages / Firebase Hosting (`firebase deploy` — ملف `firebase.json` جاهز).

## لوحة التحكم فيها
- نظرة عامة: عدد الحاضرين المتوقع، الردود، آخر نشاط.
- الحضور: بحث، فلترة، واتساب لكل ضيف، تصدير Excel.
- التهاني والصور: إظهار/إخفاء/حذف، تحميل الصور ZIP.
- الإعدادات: كل نصوص الموقع عربي/إنجليزي، التاريخ، الخريطة، صورة الغلاف، فتح/قفل كل قسم، **مراجعة قبل النشر**.
- المشاركة: QR للدعوة وللصور، كارت QR للطباعة على الترابيزات، رسالة واتساب جاهزة.
- المظهر: 5 ثيمات أو ألوان مخصصة، خط العناوين، تشغيل/إيقاف الظرف والمؤثرات، صورة الغلاف، موسيقى.
- الأقسام: ترتيب وإخفاء أي قسم، صور العروسين، برنامج الحفل، أسئلة شائعة، شريط إعلان.
- نصوص الموقع: تغيير أي عنوان أو زرار عربي/إنجليزي.
- قائمة الضيوف: لينك شخصي لكل ضيف + مين رد ومين لأ. وطباعة دفتر التهاني كتذكار.
- **عرض شاشة القاعة**: سلايد شو بالصور والتهاني لحظيًا على البروجكتور.
