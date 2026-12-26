(function () {
  'use strict';

  const ICONS = {
    vscode: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#0f172a"/><path d="M34 11v26l-8-4.2V15.2L34 11Z" fill="#38bdf8"/><path d="M34 11 15 28.5l-4-3 18.2-15.6L34 11Z" fill="#0284c7"/><path d="M34 37 15 19.5l-4 3 18.2 15.6L34 37Z" fill="#0ea5e9"/><path d="M34 11v26l-4-2V13l4-2Z" fill="#7dd3fc"/></svg>`,
    vlc: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#fff7ed"/><path d="M24 9l8.5 23h-17L24 9Z" fill="#f97316"/><path d="M20.2 19h7.6l1.8 5H18.4l1.8-5Z" fill="#ffffff"/><path d="M12.5 32h23l2.2 6H10.3l2.2-6Z" fill="#ea580c"/></svg>`,
    blender: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#1e293b"/><circle cx="27" cy="27" r="10" fill="#fb923c"/><circle cx="27" cy="27" r="5.5" fill="#ffffff"/><circle cx="27" cy="27" r="3" fill="#0284c7"/><path d="M13 24l11-7m-7 0h10M11 32l8-6" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    obs: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#09090b"/><circle cx="24" cy="24" r="14" stroke="#e4e4e7" stroke-width="2.5" fill="none"/><path d="M24 12a7 7 0 0 1 6 10.6A7 7 0 0 1 24 33a7 7 0 0 1-11.5-5.3A7 7 0 0 1 24 12Z" fill="#f4f4f5" opacity="0.9"/><circle cx="24" cy="24" r="4.5" fill="#09090b"/><circle cx="24" cy="17.5" r="2.2" fill="#ef4444"/></svg>`,
    sevenzip: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#0f766e"/><rect x="9" y="13" width="30" height="22" rx="4" fill="#ffffff"/><text x="17" y="30" fill="#0f766e" font-size="18" font-weight="800" font-family="Arial, sans-serif">7z</text></svg>`,
    telegram: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#0284c7"/><path d="M36 14 11 23.5l7.2 2.4 13-8.2-9.6 9.9 10.3 7.6L36 14Z" fill="#ffffff"/></svg>`,
    libreoffice: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#166534"/><path d="M15 11h12l8 8v18a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2Z" fill="#ffffff"/><path d="M27 11l8 8h-8v-8Z" fill="#bbf7d0"/><rect x="18" y="23" width="12" height="2.4" rx="1.2" fill="#16a34a"/><rect x="18" y="28" width="9" height="2.4" rx="1.2" fill="#86efac"/></svg>`,
    wireguard: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#881337"/><path d="M24 10c7.7 0 14 6.3 14 14s-6.3 14-14 14-14-6.3-14-14c0-4.4 2-8.3 5.2-10.9" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 20c3-2 7-1.5 9 1.2s1 7-2.5 8.5c-2.8 1.2-6-.3-6.5-3.2" stroke="#fda4af" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="2.2" fill="#ffffff"/></svg>`,
    krita: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#f0f9ff"/><path d="M11 33c7-1 10-7 13-13s7-9 13-8c-1 8-6 14-13 18s-9 4-13 3Z" fill="#0ea5e9"/><path d="M13 15l15 15" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/><circle cx="31" cy="33" r="4" fill="#f43f5e"/></svg>`,
    audacity: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#1d4ed8"/><path d="M13 28v-4a11 11 0 0 1 22 0v4" stroke="#ffffff" stroke-width="3.2" fill="none" stroke-linecap="round"/><rect x="10.5" y="25" width="5" height="10" rx="2.5" fill="#93c5fd"/><rect x="32.5" y="25" width="5" height="10" rx="2.5" fill="#93c5fd"/><path d="M18 28l2-5 2.5 8 2.5-10 2.5 9 2.5-4" stroke="#facc15" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    godot: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#0f172a"/><rect x="12" y="16" width="24" height="18" rx="7" fill="#38bdf8"/><circle cx="19" cy="24" r="3" fill="#0f172a"/><circle cx="29" cy="24" r="3" fill="#0f172a"/><circle cx="19.8" cy="23.2" r="1" fill="#ffffff"/><circle cx="29.8" cy="23.2" r="1" fill="#ffffff"/><path d="M18 16l-2-5m14 5 2-5" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><path d="M19 30h10" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    localdrop: `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#065f46"/><circle cx="24" cy="24" r="13" stroke="#a7f3d0" stroke-width="2" fill="none" stroke-dasharray="4 3"/><circle cx="24" cy="24" r="6" fill="#34d399"/><path d="M24 14v5m0 10v5M14 24h5m10 0h5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/></svg>`
  };

  const APPS = [
    {
      id: 'vscode', name: 'Visual Studio Code', developer: 'Microsoft', category: 'برمجة وتطوير', license: 'مجاني',
      version: '1.96.2', updatedAt: '2026-12-18', sizeMB: 98.4, sizeLabel: '98.4 MB', rating: 4.9, downloads: 184200,
      featured: true, trending: true, platforms: ['Windows', 'macOS', 'Linux'], icon: ICONS.vscode,
      shortDesc: 'محرر أكواد سريع وقابل للتخصيص مع دعم واسع للإضافات والذكاء الاصطناعي.',
      fullDesc: 'يُعد Visual Studio Code من أكثر محررات الشيفرة البرمجية شعبية بين المطورين، بفضل سرعته العالية وتكامله المباشر مع Git ومصحح الأخطاء المدمج وآلاف الإضافات للغات الويب وبايثون وتطبيقات الهواتف.',
      features: ['إكمال تلقائي ذكي للأكواد (IntelliSense)', 'تكامل مدمج مع Git وإدارة الفروع', 'طرفية مدمجة ومتجر إضافات غني', 'دعم التحرير عن بُعد عبر SSH والحاويات'],
      requirements: { 'النظام': 'Windows 10/11 (64-bit) أو macOS 12+', 'الذاكرة (RAM)': '4 GB كحد أدنى (8 GB موصى به)', 'المساحة الحرة': '500 MB على الأقل' },
      changelog: ['تحسين سرعة بدء التشغيل وإدارة الذاكرة', 'تطوير البحث السريع في الملفات', 'تحديثات أمنية وإصلاح مشكلات الطرفية'],
      sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      reviews: [
        { author: 'خالد السالم', rating: 5, date: '2026-12-19', text: 'أفضل محرر أكواد استخدمته، خفيف ومليء بالإضافات المفيدة.' },
        { author: 'نورة العتيبي', rating: 5, date: '2026-12-12', text: 'النسخة هنا نظيفة والتحميل مباشر بدون أي إعلانات مزعجة.' }
      ]
    },
    {
      id: 'vlc', name: 'VLC Media Player', developer: 'VideoLAN', category: 'وسائط', license: 'مفتوح المصدر',
      version: '3.0.21', updatedAt: '2026-12-10', sizeMB: 42.6, sizeLabel: '42.6 MB', rating: 4.8, downloads: 245000,
      trending: true, platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.vlc,
      shortDesc: 'مشغل وسائط شامل يشغل تقريباً جميع صيغ الفيديو والصوت بدون حزم ترميز إضافية.',
      fullDesc: 'مشغل الوسائط الأشهر عالمياً مفتوح المصدر، خالٍ تماماً من الإعلانات وبرامج التتبع، ويدعم تشغيل ملفات 4K وHDR والترجمات العربية بترميز UTF-8 وبث الفيديو عبر الشبكة المحلية.',
      features: ['تشغيل جميع صيغ الفيديو والصوت', 'دعم كامل للترجمة العربية والتحكم بالتوقيت', 'تحويل الصيغ وبث الوسائط محلياً', 'مجاني بالكامل بدون إعلانات'],
      requirements: { 'النظام': 'Windows 7+ / Android 7+ / macOS 11+ / Linux', 'الذاكرة (RAM)': '1 GB كحد أدنى', 'المساحة الحرة': '150 MB' },
      changelog: ['تحسين تسريع العتاد لمقاطع 4K AV1', 'إصلاح عرض بعض الترجمات العربية متعددة الأسطر', 'تحسينات استقرار على أندرويد 15'],
      sha256: '8a9d2f41c7b8419a2e10d5f6c3a4b9e7012f3d4c5b6a7e8f9a0b1c2d3e4f5a61',
      reviews: [{ author: 'ماجد الحربي', rating: 5, date: '2026-12-15', text: 'لا غنى عنه على أي جهاز، يشغل كل شيء بسلاسة تامة.' }]
    },
    {
      id: 'telegram', name: 'Telegram Desktop', developer: 'Telegram FZ-LLC', category: 'إنتاجية', license: 'مجاني',
      version: '5.9.0', updatedAt: '2026-12-20', sizeMB: 64.1, sizeLabel: '64.1 MB', rating: 4.8, downloads: 162800,
      trending: true, platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.telegram,
      shortDesc: 'تطبيق مراسلة سريع وسحابي مع مشاركة ملفات كبيرة ومزامنة فورية بين أجهزتك.',
      fullDesc: 'يمنحك Telegram Desktop تجربة مراسلة سريعة وموثوقة على سطح المكتب مع دعم القنوات، المجلدات المنظمة، مشاركة الملفات حتى 2 جيجابايت، وإشعارات قابلة للتخصيص بالكامل.',
      features: ['مزامنة سحابية فورية لجميع المحادثات', 'تنظيم المحادثات في مجلدات مخصصة', 'إرسال ملفات كبيرة بجودة أصلية', 'وضع ليلي مريح وقفل برمز مرور'],
      requirements: { 'النظام': 'Windows 10/11 / Android 6+ / macOS 12+ / Linux', 'الذاكرة (RAM)': '2 GB موصى به', 'المساحة الحرة': '250 MB' },
      changelog: ['تحسين سرعة تحميل الفيديو ومعاينة الصور', 'خيارات فرز جديدة للمجلدات', 'تحسين استهلاك البطارية'],
      sha256: '3f1c7a9d5e2b8401c6f7a8b9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9',
      reviews: [{ author: 'سارة المنصور', rating: 5, date: '2026-12-21', text: 'سرعة المزامنة رائعة ومجلدات العمل نظمت يومي بالكامل.' }]
    },
    {
      id: 'sevenzip', name: '7-Zip', developer: 'Igor Pavlov', category: 'أدوات النظام', license: 'مفتوح المصدر',
      version: '24.09', updatedAt: '2026-11-29', sizeMB: 1.6, sizeLabel: '1.6 MB', rating: 4.9, downloads: 218500,
      trending: true, platforms: ['Windows', 'Linux'], icon: ICONS.sevenzip,
      shortDesc: 'أداة خفيفة جداً لضغط وفك ضغط الملفات بنسبة ضغط ممتازة وتشفير AES-256.',
      fullDesc: 'برنامج مفتوح المصدر صغير الحجم وشديد الكفاءة للتعامل مع أرشيفات ZIP وRAR و7Z وTAR وISO مع دعم التشفير القوي وكلمات المرور لحماية ملفاتك المهمة.',
      features: ['نسبة ضغط عالية جداً بصيغة 7z', 'فك ضغط أكثر من 30 صيغة أرشيف', 'تشفير AES-256 لحماية الملفات', 'حجم تثبيت أقل من 2 ميجابايت'],
      requirements: { 'النظام': 'Windows 7/8/10/11 أو Linux CLI', 'الذاكرة (RAM)': '512 MB', 'المساحة الحرة': '10 MB' },
      changelog: ['تسريع فك ضغط RAR وZIP', 'تحسين التوافق مع أسماء الملفات العربية الطويلة', 'إصلاحات أمنية عامة'],
      sha256: 'b2c4e6f8a0d1c3e5f7a9b1d3e5f7a9b1c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f3',
      reviews: [{ author: 'عمر الدوسري', rating: 5, date: '2026-12-03', text: 'خفيف وسريع وبديل ممتاز للبرامج المدفوعة المزعجة.' }]
    },
    {
      id: 'blender', name: 'Blender', developer: 'Blender Foundation', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '4.3.0', updatedAt: '2026-12-05', sizeMB: 346.0, sizeLabel: '346 MB', rating: 4.9, downloads: 94100,
      platforms: ['Windows', 'macOS', 'Linux'], icon: ICONS.blender,
      shortDesc: 'منصة متكاملة للتصميم ثلاثي الأبعاد والأنيميشن والمونتاج ومحاكاة الإضاءة.',
      fullDesc: 'مجموعة إنتاج ثلاثي الأبعاد متكاملة ومجانية بالكامل تشمل النمذجة، النحت الرقمي، الإكساء، التحريك، الرندرة الاحترافية عبر Cycles وEEVEE، وتحرير الفيديو.',
      features: ['محركي رندرة Cycles وEEVEE Next', 'أدوات نحت رقمي وتصميم شخصيات متقدمة', 'دعم تسريع بطاقات الرسوميات', 'مجتمع عالمي ضخم وإضافات مجانية'],
      requirements: { 'النظام': 'Windows 10/11 / macOS 12+ / Linux', 'الذاكرة (RAM)': '8 GB (16 GB موصى به)', 'المساحة الحرة': '2 GB' },
      changelog: ['تحديث Grease Pencil 3', 'تحسين الإضاءة في EEVEE', 'دعم أفضل لصيغ USD وglTF'],
      sha256: '4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
      reviews: [{ author: 'يوسف القحطاني', rating: 5, date: '2026-12-09', text: 'إصدار 4.3 قفزة كبيرة في السرعة وجودة الرندرة.' }]
    },
    {
      id: 'obs', name: 'OBS Studio', developer: 'OBS Project', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '31.0.1', updatedAt: '2026-12-14', sizeMB: 138.2, sizeLabel: '138.2 MB', rating: 4.8, downloads: 129400,
      platforms: ['Windows', 'macOS', 'Linux'], icon: ICONS.obs,
      shortDesc: 'تسجيل الشاشة والبث المباشر بجودة احترافية مع تحكم كامل في المشاهد والصوت.',
      fullDesc: 'الخيار الأول لصنّاع المحتوى والمدربين لبث الألعاب أو تسجيل الشروحات بدقة 1080p و4K ومعدل 60 إطاراً، مع خلاط صوت متقدم وفلاتر عزل الضوضاء.',
      features: ['تسجيل وبث مباشر بدقة عالية', 'تعدد المشاهد والكاميرا الافتراضية', 'خلاط صوت متقدم وعزل ضوضاء', 'توافق مباشر مع YouTube وTwitch'],
      requirements: { 'النظام': 'Windows 10/11 / macOS 12+ / Linux', 'الذاكرة (RAM)': '4 GB (8 GB موصى به)', 'المساحة الحرة': '600 MB' },
      changelog: ['تحسين مرمز NVIDIA NVENC', 'إصلاح تزامن الصوت في التسجيلات الطويلة', 'تحسين دعم الشاشات عالية التحديث'],
      sha256: '7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f',
      reviews: [{ author: 'فيصل الشمري', rating: 5, date: '2026-12-16', text: 'أستخدمه يومياً لتسجيل الدورات التعليمية وجودته ممتازة.' }]
    },
    {
      id: 'libreoffice', name: 'LibreOffice', developer: 'The Document Foundation', category: 'إنتاجية', license: 'مفتوح المصدر',
      version: '24.8.3', updatedAt: '2026-11-24', sizeMB: 342.5, sizeLabel: '342.5 MB', rating: 4.6, downloads: 78600,
      platforms: ['Windows', 'macOS', 'Linux'], icon: ICONS.libreoffice,
      shortDesc: 'حزمة مكتبية مجانية متكاملة تشمل محرر نصوص وجداول بيانات وعروضاً تقديمية.',
      fullDesc: 'بديل عملي ومجاني لحزم الأوفيس التجارية يدعم فتح وحفظ ملفات DOCX وXLSX وPPTX وتصدير PDF مباشرة مع دعم كامل للغة العربية واتجاه الكتابة RTL.',
      features: ['يشمل Writer وCalc وImpress', 'دعم جيد لملفات Microsoft Office', 'واجهة عربية كاملة واتجاه RTL', 'بدون اشتراكات شهرية'],
      requirements: { 'النظام': 'Windows 10/11 / macOS 11+ / Linux', 'الذاكرة (RAM)': '4 GB موصى به', 'المساحة الحرة': '1.5 GB' },
      changelog: ['تحسين تنسيقات الجداول العربية', 'دوال جديدة في Calc', 'تسريع فتح الملفات الكبيرة'],
      sha256: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
      reviews: [{ author: 'منى الزهراني', rating: 4, date: '2026-12-01', text: 'عملي جداً للعمل والدراسة ويوفر تكلفة الاشتراكات.' }]
    },
    {
      id: 'wireguard', name: 'WireGuard', developer: 'Jason A. Donenfeld', category: 'حماية وشبكات', license: 'مفتوح المصدر',
      version: '0.5.3', updatedAt: '2026-11-18', sizeMB: 9.2, sizeLabel: '9.2 MB', rating: 4.9, downloads: 86300,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.wireguard,
      shortDesc: 'بروتوكول VPN حديث وفائق السرعة وخفيف على الموارد بتشفير عالي الأمان.',
      fullDesc: 'يُعد WireGuard معياراً عصرياً للاتصالات المشفرة الخاصة بفضل شيفرته المبسطة وسرعة اتصاله الفورية وانخفاض استهلاك البطارية على الهواتف والحواسيب المحمولة.',
      features: ['تشفير حديث وسرعة نقل عالية', 'اتصال فوري وإعادة اتصال تلقائية', 'استهلاك منخفض جداً للبطارية', 'إعداد سهل عبر رمز QR'],
      requirements: { 'النظام': 'Windows 10/11 / Android 5+ / macOS 12+ / Linux', 'الذاكرة (RAM)': '512 MB', 'المساحة الحرة': '30 MB' },
      changelog: ['تحسين استقرار الانتقال بين Wi-Fi و5G', 'تحديث مكتبات التشفير'],
      sha256: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e',
      reviews: [{ author: 'طارق العمري', rating: 5, date: '2026-11-28', text: 'الأسرع والأكثر استقراراً لربط الشبكة المنزلية والمكتبية.' }]
    },
    {
      id: 'krita', name: 'Krita', developer: 'Krita Foundation', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '5.2.6', updatedAt: '2026-11-30', sizeMB: 156.8, sizeLabel: '156.8 MB', rating: 4.7, downloads: 61500,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.krita,
      shortDesc: 'برنامج رسم رقمي احترافي بفرش متقدمة وطبقات وتحريك ثنائي الأبعاد.',
      fullDesc: 'مصمم خصيصاً للرسامين الرقميين وصنّاع القصص المصورة، مع محرك فرش مرن ودعم كامل لأجهزة الرسم اللوحية وأقلام الضغط وطبقات التعديل المتقدمة.',
      features: ['أكثر من 100 فرشاة احترافية', 'دعم ملفات PSD والطبقات والأقنعة', 'أدوات تحريك ثنائي الأبعاد', 'يدعم الأجهزة اللوحية بنظام أندرويد'],
      requirements: { 'النظام': 'Windows 10/11 / Android 8+ / macOS 12+ / Linux', 'الذاكرة (RAM)': '4 GB (8 GB موصى به)', 'المساحة الحرة': '700 MB' },
      changelog: ['تحسين سلاسة الرسم باللمس', 'إصلاح ألوان تصدير PNG وWebP', 'تحسين استجابة التحويل السريع'],
      sha256: 'c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
      reviews: [{ author: 'لمى الغامدي', rating: 5, date: '2026-12-08', text: 'الفرش مذهلة ويعمل على التابلت بسلاسة.' }]
    },
    {
      id: 'audacity', name: 'Audacity', developer: 'Muse Group', category: 'وسائط', license: 'مفتوح المصدر',
      version: '3.7.1', updatedAt: '2026-12-11', sizeMB: 21.8, sizeLabel: '21.8 MB', rating: 4.7, downloads: 91200,
      platforms: ['Windows', 'macOS', 'Linux'], icon: ICONS.audacity,
      shortDesc: 'محرر ومسجل صوتي سهل وقوي لتحرير البودكاست وتنقية الصوت وإضافة المؤثرات.',
      fullDesc: 'أداة كلاسيكية محدثة لتسجيل الصوت متعدد المسارات، إزالة الضوضاء الخلفية، قص ودمج المقاطع الصوتية، وتصدير ملفات MP3 وWAV وFLAC بجودة عالية.',
      features: ['تسجيل صوتي متعدد المسارات', 'إزالة الضوضاء وموازنة الصوت', 'دعم إضافات VST3', 'حجم خفيف وسرعة عالية'],
      requirements: { 'النظام': 'Windows 10/11 / macOS 12+ / Linux', 'الذاكرة (RAM)': '4 GB موصى به', 'المساحة الحرة': '200 MB' },
      changelog: ['تحسين أداء المشاريع الطويلة', 'خيارات تصدير سريعة', 'تحسين واجهة التأثيرات'],
      sha256: '5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b',
      reviews: [{ author: 'راشد البقمي', rating: 5, date: '2026-12-14', text: 'الأفضل لتحرير حلقات البودكاست وتنظيف الصوت.' }]
    },
    {
      id: 'godot', name: 'Godot Engine', developer: 'Godot Foundation', category: 'ألعاب', license: 'مفتوح المصدر',
      version: '4.3', updatedAt: '2026-12-02', sizeMB: 72.4, sizeLabel: '72.4 MB', rating: 4.9, downloads: 68900,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.godot,
      shortDesc: 'محرك تطوير ألعاب ثنائية وثلاثية الأبعاد خفيف الوزن ومجاني بدون عوائد ملكية.',
      fullDesc: 'يوفر Godot بيئة متكاملة لتصميم وبرمجة الألعاب للهواتف والحواسيب والويب باستخدام لغة GDScript السهلة أو C#، مع تصدير سريع لجميع المنصات دون رسوم مخفية.',
      features: ['محركان للألعاب 2D و3D', 'تصدير مباشر لويندوز وأندرويد والويب', 'حجم صغير وتشغيل فوري', 'مفتوح المصدر بترخيص MIT'],
      requirements: { 'النظام': 'Windows 10+ / Android 9+ / macOS 12+ / Linux', 'الذاكرة (RAM)': '4 GB (8 GB موصى به)', 'المساحة الحرة': '500 MB' },
      changelog: ['تحسينات محرك 2D والإضاءة', 'تطوير محرر Shader المرئي', 'تحسين تصدير أندرويد'],
      sha256: '2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c',
      reviews: [{ author: 'أنس الجهني', rating: 5, date: '2026-12-06', text: 'خفيف وسريع وممتع جداً في بناء أول لعبة مستقلة.' }]
    },
    {
      id: 'localdrop', name: 'LocalSend', developer: 'Tienisto', category: 'أدوات النظام', license: 'مفتوح المصدر',
      version: '1.16.1', updatedAt: '2026-12-17', sizeMB: 18.5, sizeLabel: '18.5 MB', rating: 4.8, downloads: 73400,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], icon: ICONS.localdrop,
      shortDesc: 'إرسال الملفات والصور بين الكمبيوتر والهاتف عبر شبكة Wi-Fi بدون إنترنت.',
      fullDesc: 'بديل عملي ومفتوح المصدر لخدمة AirDrop يعمل بين جميع الأنظمة (أندرويد، ويندوز، ماك، لينكس) لنقل الملفات بسرعة عالية وباتصال مشفر داخل شبكتك المحلية فقط.',
      features: ['نقل ملفات فوري بين جميع الأنظمة', 'تشفير HTTPS محلي دون خوادم خارجية', 'واجهة عربية بسيطة', 'إرسال المجلدات والنصوص بضغطة واحدة'],
      requirements: { 'النظام': 'Windows 10/11 / Android 7+ / macOS 11+ / Linux', 'الذاكرة (RAM)': '1 GB', 'المساحة الحرة': '60 MB' },
      changelog: ['تسريع اكتشاف الأجهزة القريبة', 'تحسين نقل ملفات الفيديو الكبيرة', 'تحسين دعم RTL'],
      sha256: '6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d',
      reviews: [{ author: 'سلطان المالكي', rating: 5, date: '2026-12-20', text: 'أنقذني في نقل الملفات بين جوال أندرويد واللابتوب بسرعة خيالية.' }]
    }
  ];

  const PLATFORMS = ['all', 'Windows', 'Android', 'macOS', 'Linux'];
  const CATEGORIES = ['الكل', 'إنتاجية', 'تصميم ومونتاج', 'برمجة وتطوير', 'أدوات النظام', 'حماية وشبكات', 'وسائط', 'ألعاب'];

  const KEYS = {
    theme: 'ramisoft_theme',
    favorites: 'ramisoft_favorites_v1',
    downloads: 'ramisoft_downloads_v1',
    reviews: 'ramisoft_reviews_v1',
    requests: 'ramisoft_requests_v1'
  };

  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const state = {
    theme: localStorage.getItem(KEYS.theme) || 'light',
    search: '', platform: 'all', category: 'الكل', license: 'all', sort: 'downloads', view: 'grid',
    favorites: load(KEYS.favorites, ['vscode', 'vlc']),
    downloads: load(KEYS.downloads, []),
    userReviews: load(KEYS.reviews, {}),
    requests: load(KEYS.requests, []),
    activeModalAppId: null, activeDetailTab: 'overview', selectedDownloadOS: 'Windows'
  };

  const timers = new Map();
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const fmtDL = n => n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'K' : String(n);
  const getApp = id => APPS.find(a => a.id === id);
  const isFav = id => state.favorites.includes(id);
  const allReviews = app => [...(state.userReviews[app.id] || []), ...app.reviews];
  const star = on => `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="${on ? 'star' : 'star-dim'}"><path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z"/></svg>`;

  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(KEYS.theme, t); } catch {}
    $('theme-icon').innerHTML = t === 'dark'
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
      : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
  }

  function toast(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = 'toast';
    const color = type === 'success' ? 'var(--success)' : 'var(--primary)';
    el.innerHTML = `<span style="width:8px;height:8px;border-radius:99px;background:${color};flex-shrink:0;"></span><span>${esc(msg)}</span>`;
    $('toast-container').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 200ms'; setTimeout(() => el.remove(), 220); }, 3000);
  }

  function syncCounts() {
    $('favorites-count').textContent = state.favorites.length;
    $('downloads-count').textContent = state.downloads.length;
    $('stat-total-apps').textContent = APPS.length;
  }

  function createInfoFile(app, os) {
    const text = `Rami Soft — ملف معلومات التحميل\nالتطبيق: ${app.name}\nالمطور: ${app.developer}\nالإصدار: ${app.version}\nالنظام: ${os}\nالحجم: ${app.sizeLabel}\nSHA-256: ${app.sha256}\n`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${app.id}-${app.version}-${os.toLowerCase()}-ramisoft.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function toggleFavorite(id) {
    const app = getApp(id);
    if (!app) return;
    const i = state.favorites.indexOf(id);
    if (i >= 0) { state.favorites.splice(i, 1); toast(`تمت إزالة ${app.name} من المفضلة`); }
    else { state.favorites.push(id); toast(`تمت إضافة ${app.name} إلى المفضلة`, 'success'); }
    save(KEYS.favorites, state.favorites);
    syncCounts(); renderAll(); renderFavorites();
    if (state.activeModalAppId === id) renderDetail(id);
  }

  function startDownload(id, osOverride) {
    const app = getApp(id);
    if (!app) return;
    const os = osOverride && app.platforms.includes(osOverride) ? osOverride : app.platforms[0];
    const dlId = `${id}_${Date.now()}`;
    state.downloads.unshift({ id: dlId, appId: id, name: app.name, version: app.version, os, sizeLabel: app.sizeLabel, progress: 8, status: 'downloading' });
    if (state.downloads.length > 20) state.downloads.pop();
    save(KEYS.downloads, state.downloads);
    syncCounts(); renderDownloads();
    toast(`بدأ تحميل ${app.name} (${os})`);
    runTimer(dlId, app);
  }

  function runTimer(dlId, app) {
    if (timers.has(dlId)) clearInterval(timers.get(dlId));
    const t = setInterval(() => {
      const item = state.downloads.find(d => d.id === dlId);
      if (!item || item.status !== 'downloading') { clearInterval(t); timers.delete(dlId); return; }
      item.progress = Math.min(100, item.progress + 14 + Math.floor(Math.random() * 12));
      if (item.progress >= 100) {
        item.status = 'completed';
        clearInterval(t); timers.delete(dlId);
        toast(`اكتمل تحميل ${item.name} بنجاح`, 'success');
        if (app) createInfoFile(app, item.os);
      }
      save(KEYS.downloads, state.downloads);
      renderDownloads();
    }, 380);
    timers.set(dlId, t);
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return APPS.filter(a => {
      const okOS = state.platform === 'all' || a.platforms.includes(state.platform);
      const okCat = state.category === 'الكل' || a.category === state.category;
      const okLic = state.license === 'all' || a.license === state.license;
      const okQ = !q || a.name.toLowerCase().includes(q) || a.developer.toLowerCase().includes(q) || a.category.toLowerCase().includes(q) || a.shortDesc.toLowerCase().includes(q);
      return okOS && okCat && okLic && okQ;
    }).sort((a, b) => {
      if (state.sort === 'rating') return b.rating - a.rating;
      if (state.sort === 'newest') return new Date(b.updatedAt) - new Date(a.updatedAt);
      if (state.sort === 'size') return a.sizeMB - b.sizeMB;
      return b.downloads - a.downloads;
    });
  }

  function renderSpotlight() {
    const app = APPS.find(a => a.featured) || APPS[0];
    $('spotlight-card').innerHTML = `
      <div class="spotlight-top">
        <div class="app-icon">${app.icon}</div>
        <div style="min-width:0;flex:1;">
          <div style="font-size:12px;font-weight:600;color:var(--primary);">اختيار المحرر</div>
          <div style="font-size:16px;font-weight:700;">${esc(app.name)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);">${esc(app.developer)} · الإصدار ${esc(app.version)} · ${esc(app.sizeLabel)}</div>
        </div>
        <button type="button" class="btn btn-primary" data-dl="${app.id}">تحميل</button>
      </div>
    `;
  }

  function renderPlatforms() {
    $('platform-pills').innerHTML = PLATFORMS.map(p =>
      `<button type="button" class="chip ${state.platform === p ? 'is-active' : ''}" data-os="${p}">${p === 'all' ? 'الكل' : p}</button>`
    ).join('');
  }

  function renderCategories() {
    $('category-tabs').innerHTML = CATEGORIES.map(c =>
      `<button type="button" role="tab" aria-selected="${state.category === c}" class="chip ${state.category === c ? 'is-active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
    ).join('');
  }

  function renderTrending() {
    $('trending-grid').innerHTML = APPS.filter(a => a.trending).slice(0, 4).map(a => `
      <article class="trend-card" data-open="${a.id}">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="app-icon app-icon-sm">${a.icon}</div>
          <div style="min-width:0;">
            <div style="font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.name)}</div>
            <div style="font-size:12px;color:var(--text-muted);">${esc(a.category)} · ${esc(a.sizeLabel)}</div>
          </div>
        </div>
        <div class="trend-footer">
          <span class="rating tabular">${star(true)}${a.rating.toFixed(1)} <span style="color:var(--text-muted);font-weight:400;">(${fmtDL(a.downloads)})</span></span>
          <button type="button" class="btn btn-secondary" style="height:30px;padding:0 12px;font-size:12.5px;" data-dl="${a.id}">تحميل</button>
        </div>
      </article>
    `).join('');
  }

  function renderCatalog() {
    const list = getFiltered();
    $('catalog-count-label').textContent = `عرض ${list.length} من أصل ${APPS.length} تطبيق`;
    $('view-grid-btn').classList.toggle('is-active', state.view === 'grid');
    $('view-list-btn').classList.toggle('is-active', state.view === 'list');

    const active = [];
    if (state.platform !== 'all') active.push(`النظام: ${state.platform}`);
    if (state.category !== 'الكل') active.push(`الفئة: ${state.category}`);
    if (state.license !== 'all') active.push(`الترخيص: ${state.license}`);
    if (state.search.trim()) active.push(`بحث: "${state.search.trim()}"`);
    $('active-filters-bar').classList.toggle('is-visible', active.length > 0);
    $('active-filters-text').textContent = `التصفية النشطة: ${active.join(' · ')}`;

    const container = $('apps-container');
    if (list.length === 0) {
      container.innerHTML = '';
      $('empty-state').classList.add('is-visible');
      return;
    }
    $('empty-state').classList.remove('is-visible');

    if (state.view === 'grid') {
      container.className = 'apps-grid';
      container.innerHTML = list.map(a => `
        <article class="app-card" data-open="${a.id}">
          <div class="app-card-head">
            <div class="app-card-meta">
              <div class="app-icon">${a.icon}</div>
              <div style="min-width:0;">
                <h3 class="app-title">${esc(a.name)}</h3>
                <div class="app-dev">${esc(a.developer)} · v${esc(a.version)}</div>
                <div class="tag-row">
                  <span class="tag">${esc(a.category)}</span>
                  <span style="font-size:12px;color:var(--text-muted);">${esc(a.license)}</span>
                </div>
              </div>
            </div>
            <button type="button" class="fav-btn ${isFav(a.id) ? 'is-fav' : ''}" data-fav="${a.id}" aria-label="حفظ في المفضلة">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav(a.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
          </div>
          <p class="app-desc">${esc(a.shortDesc)}</p>
          <div class="tag-row">${a.platforms.map(os => `<span class="tag tag-outline">${esc(os)}</span>`).join('')}</div>
          <div class="app-card-foot">
            <div class="app-stats tabular">
              <span class="rating">${star(true)}${a.rating.toFixed(1)}</span>
              <span>${esc(a.sizeLabel)}</span>
            </div>
            <button type="button" class="btn btn-primary" style="height:36px;" data-dl="${a.id}">تحميل</button>
          </div>
        </article>
      `).join('');
    } else {
      container.className = 'apps-list';
      container.innerHTML = list.map(a => `
        <article class="app-row" data-open="${a.id}">
          <div style="display:flex;align-items:center;gap:14px;min-width:0;">
            <div class="app-icon app-icon-sm">${a.icon}</div>
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h3 class="app-title">${esc(a.name)}</h3>
                <span class="tag">${esc(a.category)}</span>
              </div>
              <div style="font-size:13px;color:var(--text-muted);">${esc(a.shortDesc)}</div>
            </div>
          </div>
          <div class="app-row-right">
            <div class="app-stats tabular">
              <span class="rating">${star(true)}${a.rating.toFixed(1)}</span>
              <span>v${esc(a.version)}</span>
              <span>${esc(a.sizeLabel)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="fav-btn ${isFav(a.id) ? 'is-fav' : ''}" data-fav="${a.id}" aria-label="المفضلة">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav(a.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
              <button type="button" class="btn btn-primary" style="height:36px;" data-dl="${a.id}">تحميل</button>
            </div>
          </div>
        </article>
      `).join('');
    }
  }

  function renderDetail(id) {
    const app = getApp(id);
    if (!app) return;
    state.activeModalAppId = id;
    if (!app.platforms.includes(state.selectedDownloadOS)) state.selectedDownloadOS = app.platforms[0];

    $('detail-header-content').innerHTML = `
      <div class="app-icon app-icon-lg">${app.icon}</div>
      <div style="min-width:0;">
        <h2 id="detail-title" style="margin:0;font-size:21px;">${esc(app.name)}</h2>
        <div style="font-size:13.5px;color:var(--text-muted);margin:3px 0;">${esc(app.developer)} · ${esc(app.category)} · ${esc(app.license)}</div>
        <div class="app-stats tabular">
          <span class="rating">${star(true)}${app.rating.toFixed(1)}</span>
          <span>${fmtDL(app.downloads)} تحميل</span>
          <span>v${esc(app.version)}</span>
        </div>
      </div>
    `;

    const tabs = [
      { id: 'overview', label: 'نظرة عامة' },
      { id: 'changelog', label: 'التحديثات' },
      { id: 'security', label: 'الأمان والبصمة' },
      { id: 'reviews', label: `المراجعات (${allReviews(app).length})` }
    ];

    let body = '';
    if (state.activeDetailTab === 'overview') {
      body = `
        <p style="margin:0;font-size:14.5px;line-height:1.75;">${esc(app.fullDesc)}</p>
        <div>
          <h3 style="margin:0 0 10px;font-size:15px;">أبرز المزايا</h3>
          <ul style="margin:0;padding-right:18px;color:var(--text-muted);font-size:14px;display:flex;flex-direction:column;gap:6px;">
            ${app.features.map(f => `<li>${esc(f)}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 style="margin:0 0 10px;font-size:15px;">متطلبات التشغيل</h3>
          <div class="req-table">
            ${Object.entries(app.requirements).map(([k, v]) => `<div class="req-row"><span style="color:var(--text-muted);">${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')}
          </div>
        </div>
      `;
    } else if (state.activeDetailTab === 'changelog') {
      body = `
        <div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--text-muted);">
          <strong style="color:var(--text);">الإصدار ${esc(app.version)}</strong>
          <span>${esc(app.updatedAt)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${app.changelog.map(c => `<div class="info-box" style="padding:12px 14px;font-size:14px;">${esc(c)}</div>`).join('')}
        </div>
      `;
    } else if (state.activeDetailTab === 'security') {
      body = `
        <div class="info-box" style="display:flex;gap:12px;align-items:flex-start;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" style="flex-shrink:0;margin-top:2px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          <div>
            <div style="font-weight:700;font-size:14.5px;">سليم وآمن (0 / 72)</div>
            <div style="font-size:13px;color:var(--text-muted);">بيانات فحص نموذجية توضح طريقة عرض سلامة الملفات وبصمتها الرقمية.</div>
          </div>
        </div>
        <div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">بصمة SHA-256</div>
          <div class="hash-box">
            <code>${esc(app.sha256)}</code>
            <button type="button" class="btn btn-secondary" style="height:32px;font-size:12.5px;" data-copy="${esc(app.sha256)}">نسخ</button>
          </div>
        </div>
      `;
    } else {
      body = `
        <form id="review-form" class="info-box" style="display:flex;flex-direction:column;gap:10px;">
          <strong style="font-size:14px;">أضف تقييمك</strong>
          <div class="form-grid">
            <input id="rev-author" class="form-input" type="text" required placeholder="اسمك" />
            <select id="rev-rating" class="form-input">
              <option value="5">5 نجوم — ممتاز</option>
              <option value="4">4 نجوم — جيد جداً</option>
              <option value="3">3 نجوم — جيد</option>
              <option value="2">نجمتان — مقبول</option>
              <option value="1">نجمة — ضعيف</option>
            </select>
          </div>
          <textarea id="rev-text" class="form-textarea" rows="2" required placeholder="شارك تجربتك مع التطبيق..."></textarea>
          <div><button type="submit" class="btn btn-primary" style="height:34px;font-size:13px;">نشر التقييم</button></div>
        </form>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${allReviews(app).map(r => `
            <div class="info-box" style="padding:14px;">
              <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:4px;">
                <strong>${esc(r.author)}</strong>
                <span style="color:var(--text-muted);font-size:12px;">${esc(r.date)}</span>
              </div>
              <div style="display:flex;gap:2px;margin-bottom:6px;">${[1,2,3,4,5].map(n => star(n <= r.rating)).join('')}</div>
              <div style="font-size:13.5px;color:var(--text-muted);">${esc(r.text)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    $('detail-body').innerHTML = `
      <div class="info-box" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);">اختر النظام:</span>
          ${app.platforms.map(os => `<button type="button" class="chip ${state.selectedDownloadOS === os ? 'is-active' : ''}" data-sel-os="${os}" style="height:32px;">${os}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-secondary btn-icon ${isFav(app.id) ? 'is-fav' : ''}" data-fav="${app.id}" aria-label="المفضلة">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav(app.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
          <button type="button" class="btn btn-primary" data-dl-modal="${app.id}">تحميل (${esc(app.sizeLabel)})</button>
        </div>
      </div>
      <div class="tabs">${tabs.map(t => `<button type="button" class="tab-btn ${state.activeDetailTab === t.id ? 'is-active' : ''}" data-dtab="${t.id}">${esc(t.label)}</button>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:14px;">${body}</div>
    `;

    const rf = $('review-form');
    if (rf) rf.addEventListener('submit', e => {
      e.preventDefault();
      const author = $('rev-author').value.trim();
      const text = $('rev-text').value.trim();
      const rating = parseInt($('rev-rating').value, 10) || 5;
      if (!author || !text) return;
      state.userReviews[app.id] = state.userReviews[app.id] || [];
      state.userReviews[app.id].unshift({ author, rating, text, date: new Date().toISOString().slice(0, 10) });
      save(KEYS.reviews, state.userReviews);
      toast('شكراً لك! تم حفظ تقييمك.', 'success');
      renderDetail(app.id);
    });
  }

  function renderDownloads() {
    if (!state.downloads.length) {
      $('downloads-list').innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);font-size:14px;">لا توجد تحميلات حالياً. اضغط على زر تحميل في أي تطبيق للبدء.</div>`;
      return;
    }
    $('downloads-list').innerHTML = state.downloads.map(d => {
      const app = getApp(d.appId);
      const label = d.status === 'completed' ? 'اكتمل التحميل' : d.status === 'paused' ? 'متوقف مؤقتاً' : `جاري التحميل... ${d.progress}%`;
      return `
        <div class="info-box" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="app-icon app-icon-sm">${app ? app.icon : ''}</div>
            <div style="min-width:0;flex:1;">
              <div style="font-size:14px;font-weight:700;">${esc(d.name)}</div>
              <div style="font-size:12px;color:var(--text-muted);">${esc(d.os)} · v${esc(d.version)} · ${esc(d.sizeLabel)}</div>
            </div>
            <button type="button" class="fav-btn" data-rm-dl="${d.id}" aria-label="حذف">✕</button>
          </div>
          <div class="progress-track"><div class="progress-fill ${d.status === 'completed' ? 'is-done' : ''}" style="width:${d.progress}%"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;">
            <span style="color:${d.status === 'completed' ? 'var(--success)' : 'var(--text-muted)'};">${label}</span>
            ${d.status === 'downloading' ? `<button type="button" class="text-link" data-tog-dl="${d.id}">إيقاف</button>` : ''}
            ${d.status === 'paused' ? `<button type="button" class="text-link" data-tog-dl="${d.id}">استئناف</button>` : ''}
            ${d.status === 'completed' ? `<button type="button" class="text-link" data-redl="${d.id}">حفظ الملف</button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderFavorites() {
    const items = state.favorites.map(getApp).filter(Boolean);
    if (!items.length) {
      $('favorites-list').innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);font-size:14px;">قائمة المفضلة فارغة حالياً.</div>`;
      return;
    }
    $('favorites-list').innerHTML = items.map(a => `
      <div class="info-box" style="padding:12px;display:flex;align-items:center;gap:10px;">
        <div class="app-icon app-icon-sm" style="cursor:pointer;" data-open="${a.id}">${a.icon}</div>
        <div style="min-width:0;flex:1;cursor:pointer;" data-open="${a.id}">
          <div style="font-size:14px;font-weight:700;">${esc(a.name)}</div>
          <div style="font-size:12px;color:var(--text-muted);">${esc(a.category)} · ${esc(a.sizeLabel)}</div>
        </div>
        <button type="button" class="btn btn-primary" style="height:32px;font-size:12.5px;" data-dl="${a.id}">تحميل</button>
        <button type="button" class="fav-btn" data-fav="${a.id}" aria-label="إزالة">✕</button>
      </div>
    `).join('');
  }

  function renderRequests() {
    $('saved-requests-box').style.display = state.requests.length ? 'block' : 'none';
    $('saved-requests-list').innerHTML = state.requests.slice(0, 5).map(r =>
      `<li class="info-box" style="padding:8px 12px;display:flex;justify-content:space-between;"><strong>${esc(r.name)} (${esc(r.os)})</strong><span style="color:var(--text-muted);">${esc(r.date)}</span></li>`
    ).join('');
  }

  function open(id) { $(id).classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function close(id) {
    $(id).classList.remove('is-open');
    if (id === 'detail-modal') state.activeModalAppId = null;
    if (!['detail-modal', 'downloads-drawer', 'favorites-drawer', 'request-modal'].some(x => $(x).classList.contains('is-open'))) {
      document.body.style.overflow = '';
    }
  }

  function renderAll() { renderSpotlight(); renderPlatforms(); renderCategories(); renderTrending(); renderCatalog(); syncCounts(); }

  function resetFilters() {
    state.search = ''; state.platform = 'all'; state.category = 'الكل'; state.license = 'all'; state.sort = 'downloads';
    $('header-search').value = ''; $('hero-search').value = ''; $('sort-select').value = 'downloads'; $('license-select').value = 'all';
    renderAll();
  }

  document.addEventListener('click', e => {
    const t = e.target;
    let el;
    if ((el = t.closest('[data-close-modal]'))) return close(el.dataset.closeModal);
    if ((el = t.closest('[data-fav]'))) { e.stopPropagation(); return toggleFavorite(el.dataset.fav); }
    if ((el = t.closest('[data-dl-modal]'))) { e.stopPropagation(); startDownload(el.dataset.dlModal, state.selectedDownloadOS); return open('downloads-drawer'); }
    if ((el = t.closest('[data-dl]'))) { e.stopPropagation(); return startDownload(el.dataset.dl, state.platform !== 'all' ? state.platform : undefined); }
    if ((el = t.closest('[data-sel-os]'))) { state.selectedDownloadOS = el.dataset.selOs; return renderDetail(state.activeModalAppId); }
    if ((el = t.closest('[data-dtab]'))) { state.activeDetailTab = el.dataset.dtab; return renderDetail(state.activeModalAppId); }
    if ((el = t.closest('[data-copy]'))) {
      navigator.clipboard?.writeText(el.dataset.copy).then(() => toast('تم نسخ بصمة SHA-256', 'success')).catch(() => toast('يمكنك النسخ يدوياً'));
      return;
    }
    if ((el = t.closest('[data-os]'))) { state.platform = el.dataset.os; return renderAll(); }
    if ((el = t.closest('[data-cat]'))) { state.category = el.dataset.cat; return renderAll(); }
    if ((el = t.closest('[data-quick-cat]'))) { state.category = el.dataset.quickCat; renderAll(); return $('catalog').scrollIntoView({ behavior: 'smooth' }); }
    if ((el = t.closest('[data-footer-os]'))) { state.platform = el.dataset.footerOs; state.category = 'الكل'; renderAll(); return $('catalog').scrollIntoView({ behavior: 'smooth' }); }
    if ((el = t.closest('[data-rm-dl]'))) {
      const id = el.dataset.rmDl;
      if (timers.has(id)) { clearInterval(timers.get(id)); timers.delete(id); }
      state.downloads = state.downloads.filter(d => d.id !== id);
      save(KEYS.downloads, state.downloads); syncCounts(); return renderDownloads();
    }
    if ((el = t.closest('[data-tog-dl]'))) {
      const d = state.downloads.find(x => x.id === el.dataset.togDl);
      if (!d) return;
      if (d.status === 'downloading') { d.status = 'paused'; clearInterval(timers.get(d.id)); timers.delete(d.id); }
      else { d.status = 'downloading'; runTimer(d.id, getApp(d.appId)); }
      save(KEYS.downloads, state.downloads); return renderDownloads();
    }
    if ((el = t.closest('[data-redl]'))) {
      const d = state.downloads.find(x => x.id === el.dataset.redl);
      const a = d && getApp(d.appId);
      if (a) { createInfoFile(a, d.os); toast(`تم حفظ ملف ${a.name}`, 'success'); }
      return;
    }
    if ((el = t.closest('[data-open]'))) { state.activeDetailTab = 'overview'; renderDetail(el.dataset.open); return open('detail-modal'); }
  });

  const syncSearch = v => { state.search = v; $('header-search').value = v; $('hero-search').value = v; renderCatalog(); };
  $('header-search').addEventListener('input', e => syncSearch(e.target.value));
  $('hero-search').addEventListener('input', e => syncSearch(e.target.value));
  $('hero-search-btn').addEventListener('click', () => $('catalog').scrollIntoView({ behavior: 'smooth' }));
  $('sort-select').addEventListener('change', e => { state.sort = e.target.value; renderCatalog(); });
  $('license-select').addEventListener('change', e => { state.license = e.target.value; renderCatalog(); });
  $('view-grid-btn').addEventListener('click', () => { state.view = 'grid'; renderCatalog(); });
  $('view-list-btn').addEventListener('click', () => { state.view = 'list'; renderCatalog(); });
  $('view-top-rated-btn').addEventListener('click', () => { state.sort = 'rating'; $('sort-select').value = 'rating'; renderCatalog(); $('catalog').scrollIntoView({ behavior: 'smooth' }); });
  $('reset-filters-btn').addEventListener('click', resetFilters);
  $('empty-reset-btn').addEventListener('click', resetFilters);
  $('theme-toggle').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
  $('open-downloads-btn').addEventListener('click', () => { renderDownloads(); open('downloads-drawer'); });
  $('footer-downloads-link').addEventListener('click', () => { renderDownloads(); open('downloads-drawer'); });
  $('open-favorites-btn').addEventListener('click', () => { renderFavorites(); open('favorites-drawer'); });
  $('footer-favorites-link').addEventListener('click', () => { renderFavorites(); open('favorites-drawer'); });
  $('clear-downloads-btn').addEventListener('click', () => {
    state.downloads = state.downloads.filter(d => d.status !== 'completed');
    save(KEYS.downloads, state.downloads); syncCounts(); renderDownloads(); toast('تم مسح التحميلات المكتملة');
  });
  ['nav-request-btn', 'banner-request-btn', 'empty-request-btn', 'footer-request-link'].forEach(id => {
    $(id).addEventListener('click', () => { renderRequests(); open('request-modal'); });
  });
  $('request-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('req-name').value.trim();
    if (!name) return;
    state.requests.unshift({ name, os: $('req-os').value, cat: $('req-cat').value, notes: $('req-notes').value.trim(), date: new Date().toISOString().slice(0, 10) });
    save(KEYS.requests, state.requests); $('request-form').reset(); renderRequests();
    toast(`تم تسجيل طلبك لإضافة ${name} بنجاح`, 'success'); close('request-modal');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') ['detail-modal', 'downloads-drawer', 'favorites-drawer', 'request-modal'].forEach(close);
    else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault(); (window.innerWidth >= 900 ? $('header-search') : $('hero-search')).focus();
    }
  });

  applyTheme(state.theme);
  renderAll();
  renderDownloads();
  renderFavorites();
})();
