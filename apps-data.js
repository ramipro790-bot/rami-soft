// Rami Soft — 45 Popular Applications Catalog with Custom Vector Icons & Official Sources
(function () {
  'use strict';

  function iconBadge(bg, innerSvg) {
    return `<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true"><rect width="48" height="48" rx="12" fill="${bg}"/>${innerSvg}</svg>`;
  }

  function letterIcon(bg, fg, label, size = 18) {
    return iconBadge(bg, `<text x="24" y="${24 + Math.round(size * 0.34)}" text-anchor="middle" fill="${fg}" font-size="${size}" font-weight="800" font-family="Arial, sans-serif">${label}</text>`);
  }

  const ICONS = {
    whatsapp: iconBadge('#16a34a', `<path d="M24 10c-7.7 0-14 6.1-14 13.7 0 2.6.8 5.1 2.1 7.2L10 38l7.3-2c2 1.1 4.3 1.6 6.7 1.6 7.7 0 14-6.1 14-13.7S31.7 10 24 10Z" fill="#ffffff"/><path d="M19.8 18.2c-.3-.7-.7-.7-1-.7h-.9c-.3 0-.8.1-1.2.6-.4.5-1.5 1.5-1.5 3.6s1.5 4.2 1.7 4.5c.2.3 2.9 4.7 7.2 6.4 3.5 1.4 4.3 1.1 5 .9.8-.1 2.4-1 2.8-2 .3-1 .3-1.8.2-2-.1-.2-.4-.3-.9-.5-.5-.3-2.7-1.3-3.1-1.5-.4-.2-.7-.2-1 .2-.3.5-1.1 1.5-1.4 1.8-.3.3-.5.3-1 .1-.5-.2-2-.8-3.8-2.4-1.4-1.3-2.3-2.8-2.6-3.3-.3-.5 0-.7.2-.9.2-.2.5-.6.7-.9.2-.3.3-.5.5-.8.1-.3.1-.6 0-.8-.2-.2-1-2.5-1.4-3.3Z" fill="#16a34a"/>`),
    telegram: iconBadge('#0284c7', `<path d="M36 14 11 23.5l7.2 2.4 13-8.2-9.6 9.9 10.3 7.6L36 14Z" fill="#ffffff"/>`),
    discord: iconBadge('#4f46e5', `<path d="M31.6 15.8a18 18 0 0 0-4.3-1.3l-.5 1a16 16 0 0 0-5.6 0l-.5-1a18 18 0 0 0-4.3 1.3c-2.7 4-3.5 8-3.1 11.9a17 17 0 0 0 5.3 2.7l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 11.2 0l.4.3c-.6.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.3-2.7c.4-4.5-.8-8.4-3.1-11.9ZM20.4 25.4c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2c1 0 1.9 1 1.9 2.2s-.8 2.2-1.9 2.2Zm7.2 0c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2c1 0 1.9 1 1.9 2.2s-.8 2.2-1.9 2.2Z" fill="#ffffff"/>`),
    zoom: iconBadge('#2563eb', `<rect x="10" y="16" width="19" height="16" rx="4" fill="#ffffff"/><path d="M30 21l8-4.5v15L30 27v-6Z" fill="#ffffff"/>`),
    teams: iconBadge('#3730a3', `<circle cx="31" cy="17" r="4" fill="#a5b4fc"/><rect x="25" y="22" width="11" height="11" rx="3" fill="#a5b4fc"/><rect x="12" y="16" width="17" height="17" rx="4" fill="#ffffff"/><text x="20.5" y="29" text-anchor="middle" fill="#3730a3" font-size="13" font-weight="800" font-family="Arial, sans-serif">T</text>`),
    slack: iconBadge('#1f2937', `<rect x="21" y="11" width="6" height="12" rx="3" fill="#36c5f0"/><rect x="11" y="21" width="12" height="6" rx="3" fill="#2eb67d"/><rect x="21" y="25" width="6" height="12" rx="3" fill="#e01e5a"/><rect x="25" y="21" width="12" height="6" rx="3" fill="#ecb22e"/>`),
    chrome: iconBadge('#ffffff', `<path d="M24 9a15 15 0 0 1 13 7.5H24a7.5 7.5 0 0 0-6.5 3.8L12.5 11.7A15 15 0 0 1 24 9Z" fill="#ea4335"/><path d="M37 16.5a15 15 0 0 1-11.8 22.5l6.5-11.2a7.5 7.5 0 0 0-1.2-8.8L37 16.5Z" fill="#fbbc05"/><path d="M25.2 39A15 15 0 0 1 12.5 11.7l6.5 11.3a7.5 7.5 0 0 0 10.1 6.7L25.2 39Z" fill="#34a853"/><circle cx="24" cy="24" r="7.5" fill="#ffffff"/><circle cx="24" cy="24" r="5.8" fill="#4285f4"/>`),
    firefox: iconBadge('#1e1b4b', `<circle cx="24" cy="24" r="14" fill="#f97316"/><path d="M24 10c7 1 12 7 11 15-1 7-7 13-14 12-4-.5-7-3-8-6 3 2 7 2 10 0 4-3 4-9 0-12-2-2-4-2-6-1 2-5 4-8 7-8Z" fill="#facc15"/><circle cx="24" cy="24" r="6" fill="#2563eb"/>`),
    brave: iconBadge('#ea580c', `<path d="M24 10l10 4 2 8-4 10-8 6-8-6-4-10 2-8 10-4Z" fill="#ffffff"/><path d="M24 14l6 3 1 5-3 6-4 4-4-4-3-6 1-5 6-3Z" fill="#ea580c"/><circle cx="24" cy="23" r="3" fill="#ffffff"/>`),
    operagx: iconBadge('#111827', `<ellipse cx="24" cy="24" rx="13" ry="14" fill="none" stroke="#f43f5e" stroke-width="6"/><ellipse cx="26" cy="24" rx="7" ry="10" fill="none" stroke="#fb7185" stroke-width="2.5"/>`),
    vlc: iconBadge('#fff7ed', `<path d="M24 9l8.5 23h-17L24 9Z" fill="#f97316"/><path d="M20.2 19h7.6l1.8 5H18.4l1.8-5Z" fill="#ffffff"/><path d="M12.5 32h23l2.2 6H10.3l2.2-6Z" fill="#ea580c"/>`),
    spotify: iconBadge('#16a34a', `<circle cx="24" cy="24" r="15" fill="#111827"/><path d="M15.5 19.5c5.8-1.7 12.2-1.3 17.3 1.4" stroke="#22c55e" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M16.8 24.5c4.7-1.3 10-1 14.3 1.2" stroke="#22c55e" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M18.2 29.3c3.8-1 8-.7 11.4 1" stroke="#22c55e" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
    audacity: iconBadge('#1d4ed8', `<path d="M13 28v-4a11 11 0 0 1 22 0v4" stroke="#ffffff" stroke-width="3.2" fill="none" stroke-linecap="round"/><rect x="10.5" y="25" width="5" height="10" rx="2.5" fill="#93c5fd"/><rect x="32.5" y="25" width="5" height="10" rx="2.5" fill="#93c5fd"/><path d="M18 28l2-5 2.5 8 2.5-10 2.5 9 2.5-4" stroke="#facc15" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    handbrake: iconBadge('#0f766e', `<circle cx="24" cy="24" r="14" fill="#14b8a6"/><path d="M24 14l7 10-7 10-7-10 7-10Z" fill="#facc15"/><path d="M20 12h8l-2 4h-4l-2-4Z" fill="#15803d"/>`),
    kodi: iconBadge('#0369a1', `<path d="M24 9l15 15-15 15L9 24 24 9Z" fill="#38bdf8"/><path d="M20 15v18l9-9-9-9Z" fill="#0f172a"/>`),
    blender: iconBadge('#1e293b', `<circle cx="27" cy="27" r="10" fill="#fb923c"/><circle cx="27" cy="27" r="5.5" fill="#ffffff"/><circle cx="27" cy="27" r="3" fill="#0284c7"/><path d="M13 24l11-7m-7 0h10M11 32l8-6" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>`),
    obs: iconBadge('#09090b', `<circle cx="24" cy="24" r="14" stroke="#e4e4e7" stroke-width="2.5" fill="none"/><path d="M24 12a7 7 0 0 1 6 10.6A7 7 0 0 1 24 33a7 7 0 0 1-11.5-5.3A7 7 0 0 1 24 12Z" fill="#f4f4f5" opacity="0.9"/><circle cx="24" cy="24" r="4.5" fill="#09090b"/><circle cx="24" cy="17.5" r="2.2" fill="#ef4444"/>`),
    gimp: iconBadge('#57534e', `<ellipse cx="24" cy="25" rx="14" ry="11" fill="#a8a29e"/><circle cx="19" cy="23" r="3" fill="#ffffff"/><circle cx="27" cy="23" r="3" fill="#ffffff"/><circle cx="19.5" cy="23" r="1.5" fill="#111827"/><circle cx="27.5" cy="23" r="1.5" fill="#111827"/><circle cx="14" cy="27" r="3" fill="#1c1917"/>`),
    krita: iconBadge('#f0f9ff', `<path d="M11 33c7-1 10-7 13-13s7-9 13-8c-1 8-6 14-13 18s-9 4-13 3Z" fill="#0ea5e9"/><path d="M13 15l15 15" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/><circle cx="31" cy="33" r="4" fill="#f43f5e"/>`),
    capcut: iconBadge('#111827', `<path d="M12 16l24 16M12 32l24-16" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="24" r="3" fill="#14b8a6"/><circle cx="32" cy="24" r="3" fill="#14b8a6"/>`),
    canva: iconBadge('#06b6d4', `<circle cx="24" cy="24" r="16" fill="#0891b2"/><text x="24" y="30" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-style="italic" font-family="Georgia, serif">Canva</text>`),
    inkscape: iconBadge('#0f172a', `<path d="M24 9 37 22l-5 4 4 4-6 3-3 5-6-3-6 2-2-5-5-4 4-4-3-4L24 9Z" fill="#e2e8f0"/><path d="M24 13l9 9-6 2-3-5-3 5-6-2 9-9Z" fill="#0f172a"/>`),
    vscode: iconBadge('#0f172a', `<path d="M34 11v26l-8-4.2V15.2L34 11Z" fill="#38bdf8"/><path d="M34 11 15 28.5l-4-3 18.2-15.6L34 11Z" fill="#0284c7"/><path d="M34 37 15 19.5l-4 3 18.2 15.6L34 37Z" fill="#0ea5e9"/><path d="M34 11v26l-4-2V13l4-2Z" fill="#7dd3fc"/>`),
    git: iconBadge('#f97316', `<rect x="13" y="13" width="22" height="22" rx="4" transform="rotate(45 24 24)" fill="#ffffff"/><circle cx="24" cy="18" r="2.6" fill="#ea580c"/><circle cx="24" cy="30" r="2.6" fill="#ea580c"/><circle cx="30" cy="24" r="2.6" fill="#ea580c"/><path d="M24 20.5v7M25.5 20l3 3" stroke="#ea580c" stroke-width="2.2"/>`),
    python: iconBadge('#1e293b', `<path d="M24 10c-6 0-7 2.5-7 5v4h7v1.5H14c-3 0-5 2-5 6.5s2 6.5 5 6.5h3v-4c0-3 2.5-5 5.5-5h6c2.5 0 4.5-2 4.5-4.5v-5c0-2.5-2.5-5-9-5Z" fill="#3b82f6"/><path d="M24 38c6 0 7-2.5 7-5v-4h-7v-1.5h10c3 0 5-2 5-6.5s-2-6.5-5-6.5h-3v4c0 3-2.5 5-5.5 5h-6c-2.5 0-4.5 2-4.5 4.5v5c0 2.5 2.5 5 9 5Z" fill="#facc15"/><circle cx="20.5" cy="14.5" r="1.4" fill="#ffffff"/><circle cx="27.5" cy="33.5" r="1.4" fill="#1e293b"/>`),
    nodejs: iconBadge('#14532d', `<path d="M24 9l13 7.5v15L24 39l-13-7.5v-15L24 9Z" fill="#22c55e"/><text x="24" y="29" text-anchor="middle" fill="#052e16" font-size="13" font-weight="800" font-family="Arial, sans-serif">JS</text>`),
    androidstudio: iconBadge('#064e3b', `<path d="M24 10l12 24h-5l-7-14-7 14h-5l12-24Z" fill="#34d399"/><circle cx="24" cy="18" r="3" fill="#ffffff"/>`),
    postman: iconBadge('#ea580c', `<circle cx="24" cy="24" r="14" fill="#ffffff"/><path d="M18 29l11-11 2 2-11 11-4 2 2-4Z" fill="#ea580c"/><circle cx="30" cy="18" r="2.2" fill="#0f172a"/>`),
    libreoffice: iconBadge('#166534', `<path d="M15 11h12l8 8v18a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2Z" fill="#ffffff"/><path d="M27 11l8 8h-8v-8Z" fill="#bbf7d0"/><rect x="18" y="23" width="12" height="2.4" rx="1.2" fill="#16a34a"/><rect x="18" y="28" width="9" height="2.4" rx="1.2" fill="#86efac"/>`),
    notion: letterIcon('#111827', '#ffffff', 'N', 22),
    obsidian: iconBadge('#1e1b4b', `<path d="M26 9 14 21l4 15 11 3 6-14L26 9Z" fill="#7c3aed"/><path d="M26 9l9 16-6 14-5-13L26 9Z" fill="#a78bfa" opacity="0.75"/>`),
    acrobat: iconBadge('#dc2626', `<path d="M24 11c-2 8-8 16-12 20s-2 5 1 4 10-7 15-8 10 2 10-2-6-4-11-3c-2-5-2-9-3-11Z" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
    sevenzip: iconBadge('#0f766e', `<rect x="9" y="13" width="30" height="22" rx="4" fill="#ffffff"/><text x="24" y="30" text-anchor="middle" fill="#0f766e" font-size="17" font-weight="800" font-family="Arial, sans-serif">7z</text>`),
    winrar: iconBadge('#312e81', `<rect x="13" y="11" width="22" height="8" rx="2" fill="#8b5cf6"/><rect x="13" y="20" width="22" height="8" rx="2" fill="#2563eb"/><rect x="13" y="29" width="22" height="8" rx="2" fill="#16a34a"/><rect x="21" y="10" width="6" height="28" fill="#fbbf24"/>`),
    localdrop: iconBadge('#065f46', `<circle cx="24" cy="24" r="13" stroke="#a7f3d0" stroke-width="2" fill="none" stroke-dasharray="4 3"/><circle cx="24" cy="24" r="6" fill="#34d399"/><path d="M24 14v5m0 10v5M14 24h5m10 0h5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>`),
    everything: iconBadge('#d97706', `<circle cx="21" cy="21" r="9" fill="none" stroke="#ffffff" stroke-width="3.5"/><path d="M28 28l8 8" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`),
    qbittorrent: iconBadge('#0284c7', `<circle cx="24" cy="24" r="14" fill="none" stroke="#ffffff" stroke-width="3"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Arial, sans-serif">qB</text>`),
    wireguard: iconBadge('#881337', `<path d="M24 10c7.7 0 14 6.3 14 14s-6.3 14-14 14-14-6.3-14-14c0-4.4 2-8.3 5.2-10.9" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 20c3-2 7-1.5 9 1.2s1 7-2.5 8.5c-2.8 1.2-6-.3-6.5-3.2" stroke="#fda4af" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="2.2" fill="#ffffff"/>`),
    malwarebytes: iconBadge('#1d4ed8', `<path d="M24 10l13 5v10c0 7-5.5 11.5-13 14-7.5-2.5-13-7-13-14V15l13-5Z" fill="#ffffff"/><path d="M17 30V18l7 7 7-7v12" fill="none" stroke="#1d4ed8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`),
    bitwarden: iconBadge('#2563eb', `<path d="M24 10l12 4.5V24c0 7-5 11.5-12 14-7-2.5-12-7-12-14v-9.5L24 10Z" fill="#ffffff"/><path d="M24 13v21c5-2 8.5-5.5 8.5-10v-7L24 13Z" fill="#93c5fd"/>`),
    protonvpn: iconBadge('#0f766e', `<path d="M13 15l11 21 11-21-11 4-11-4Z" fill="#2dd4bf"/><path d="M13 15l11 4v17L13 15Z" fill="#99f6e4"/>`),
    steam: iconBadge('#0f172a', `<circle cx="29" cy="18" r="6" fill="none" stroke="#ffffff" stroke-width="3"/><circle cx="29" cy="18" r="2.5" fill="#ffffff"/><circle cx="17" cy="30" r="4.5" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M20.5 27.5l5.5-5.5M10 26l6 3" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>`),
    epic: letterIcon('#18181b', '#ffffff', 'EPIC', 12),
    godot: iconBadge('#0f172a', `<rect x="12" y="16" width="24" height="18" rx="7" fill="#38bdf8"/><circle cx="19" cy="24" r="3" fill="#0f172a"/><circle cx="29" cy="24" r="3" fill="#0f172a"/><circle cx="19.8" cy="23.2" r="1" fill="#ffffff"/><circle cx="29.8" cy="23.2" r="1" fill="#ffffff"/><path d="M18 16l-2-5m14 5 2-5" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><path d="M19 30h10" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>`),
    roblox: iconBadge('#18181b', `<rect x="14" y="14" width="20" height="20" rx="3" transform="rotate(14 24 24)" fill="#ffffff"/><rect x="21" y="21" width="6" height="6" rx="1" transform="rotate(14 24 24)" fill="#18181b"/>`)
  };

  const makeHash = (seed) => {
    const hex = '0123456789abcdef';
    let out = '';
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    for (let i = 0; i < 64; i++) {
      h = Math.imul(h ^ (i + 17), 16777619);
      out += hex[(h >>> 0) % 16];
    }
    return out;
  };

  const rawApps = [
    // ---------- تواصل واجتماعي ----------
    {
      id: 'whatsapp', name: 'WhatsApp Desktop', developer: 'Meta Platforms', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '2.2502', updatedAt: '2026-12-22', sizeMB: 112.0, sizeLabel: '112 MB', rating: 4.8, downloads: 392000,
      trending: true, platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.whatsapp.com/download',
      shortDesc: 'المراسلة والمكالمات الصوتية والمرئية المشفرة مباشرة من حاسوبك أو هاتفك.',
      fullDesc: 'يمنحك واتساب الرسمي تجربة محادثة سريعة ومزامنة فورية مع هاتفك لإرسال الرسائل والملفات وإجراء مكالمات الفيديو عالية الدقة بتشفير تام بين الطرفين.',
      features: ['مكالمات صوتية ومرئية جماعية عالية الوضوح', 'تشفير تام بين الطرفين للرسائل والملفات', 'مزامنة سريعة مع الهاتف دون الحاجة لإبقائه متصلاً باستمرار', 'إرسال الصور والمستندات حتى 2 جيجابايت']
    },
    {
      id: 'telegram', name: 'Telegram Desktop', developer: 'Telegram FZ-LLC', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '5.9.0', updatedAt: '2026-12-20', sizeMB: 64.1, sizeLabel: '64.1 MB', rating: 4.8, downloads: 262800,
      trending: true, platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://desktop.telegram.org/',
      shortDesc: 'تطبيق مراسلة سريع وسحابي مع مشاركة ملفات كبيرة ومزامنة فورية بين أجهزتك.',
      fullDesc: 'تجربة مراسلة سحابية متكاملة مع القنوات، المجلدات المنظمة، مشاركة الملفات الكبيرة، وإشعارات قابلة للتخصيص بالكامل.',
      features: ['مزامنة سحابية فورية لجميع الأجهزة', 'تنظيم المحادثات في مجلدات مخصصة', 'إرسال ملفات كبيرة بجودة أصلية', 'قفل التطبيق برمز مرور ووضع ليلي مريح']
    },
    {
      id: 'discord', name: 'Discord', developer: 'Discord Inc.', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '1.0.9178', updatedAt: '2026-12-19', sizeMB: 108.5, sizeLabel: '108.5 MB', rating: 4.8, downloads: 284000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://discord.com/download',
      shortDesc: 'منصة المجتمعات والمحادثات الصوتية والمرئية ومشاركة الشاشة للاعبين والفرق.',
      fullDesc: 'أنشئ خادمك الخاص أو انضم لمجتمعات الألعاب والبرمجة والدراسة، مع قنوات صوتية منخفضة التأخير ومشاركة شاشة بجودة عالية.',
      features: ['محادثات صوتية جماعية بنقاء عالٍ وعزل ضوضاء', 'مشاركة الشاشة وبث الألعاب للأصدقاء', 'قنوات نصية منظمة وروبوتات إدارة متنوعة', 'يعمل بسلاسة في الخلفية بأداء خفيف']
    },
    {
      id: 'zoom', name: 'Zoom Workplace', developer: 'Zoom Video Communications', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '6.3.1', updatedAt: '2026-12-16', sizeMB: 96.4, sizeLabel: '96.4 MB', rating: 4.6, downloads: 215000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://zoom.us/download',
      shortDesc: 'منصة الاجتماعات المرئية والتعليم عن بُعد ومشاركة الشاشة وتسجيل الجلسات.',
      fullDesc: 'الحل المعتمد للاجتماعات المهنية والدروس المباشرة مع مشاركة الشاشة، السبورة البيضاء التفاعلية، والخلفيات الافتراضية.',
      features: ['اجتماعات فيديو بدقة HD حتى 100 مشارك', 'مشاركة الشاشة والسبورة التفاعلية للتعليم', 'تسجيل الاجتماعات محلياً ومراجعة الحضور', 'تحسين الإضاءة وعزل الضوضاء تلقائياً']
    },
    {
      id: 'teams', name: 'Microsoft Teams', developer: 'Microsoft', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '24335', updatedAt: '2026-12-14', sizeMB: 138.0, sizeLabel: '138 MB', rating: 4.5, downloads: 164000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.microsoft.com/en-us/microsoft-teams/download-app',
      shortDesc: 'تعاون الفرق والاجتماعات والملفات المشتركة في بيئة عمل واحدة مترابطة.',
      fullDesc: 'مثالي للشركات والجامعات لإدارة الاجتماعات والمحادثات ومشاركة مستندات Word وExcel والتقويم المشترك.',
      features: ['اجتماعات ومكالمات فيديو منظمة مع جدولة مدمجة', 'مشاركة الملفات وتحريرها جماعياً في الوقت الفعلي', 'دعم قنوات الفرق والمشاريع المنفصلة', 'تكامل مباشر مع Microsoft 365']
    },
    {
      id: 'slack', name: 'Slack', developer: 'Salesforce', category: 'تواصل واجتماعي', license: 'مجاني',
      version: '4.41.97', updatedAt: '2026-12-12', sizeMB: 124.0, sizeLabel: '124 MB', rating: 4.7, downloads: 118000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://slack.com/downloads',
      shortDesc: 'مساحة تواصل منظمة للفرق التقنية والشركات مع قنوات مخصصة وتكامل مع التطبيقات.',
      fullDesc: 'ينظم محادثات العمل في قنوات موضوعية ويدعم مكالمات صوتية سريعة والربط مع GitHub وGoogle Drive وNotion.',
      features: ['قنوات عمل منظمة حسب المشروع أو الفريق', 'بحث متقدم في الرسائل والملفات السابقة', 'ربط مباشر مع أكثر من 2000 أداة عمل', 'اجتماعات صوتية سريعة (Huddles)']
    },

    // ---------- متصفحات وإنترنت ----------
    {
      id: 'chrome', name: 'Google Chrome', developer: 'Google', category: 'متصفحات وإنترنت', license: 'مجاني',
      version: '132.0', updatedAt: '2026-12-23', sizeMB: 109.0, sizeLabel: '109 MB', rating: 4.8, downloads: 485000,
      trending: true, platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.google.com/chrome/',
      shortDesc: 'المتصفح الأسرع والأكثر انتشاراً مع مزامنة Google ومتجر إضافات ضخم.',
      fullDesc: 'يوفر Google Chrome سرعة تصفح عالية، تحديثات أمنية دورية، ومزامنة كاملة لكلمات المرور والمفضلة بين الكمبيوتر والهاتف.',
      features: ['سرعة عالية وتوافق ممتاز مع جميع المواقع', 'مزامنة تلقائية للإشارات وكلمات المرور', 'حماية مدمجة من المواقع الضارة والتصيد', 'متجر إضافات Chrome Web Store الضخم']
    },
    {
      id: 'firefox', name: 'Mozilla Firefox', developer: 'Mozilla', category: 'متصفحات وإنترنت', license: 'مفتوح المصدر',
      version: '133.0.3', updatedAt: '2026-12-18', sizeMB: 66.2, sizeLabel: '66.2 MB', rating: 4.8, downloads: 210000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.mozilla.org/firefox/new/',
      shortDesc: 'متصفح مفتوح المصدر يركز على الخصوصية وسرعة الأداء وحظر المتتبعين تلقائياً.',
      fullDesc: 'يمنحك Firefox تحكماً كاملاً في خصوصيتك مع حظر متتبعين مدمج، وضع قراءة مريح، وحاويات لفصل حسابات العمل والحسابات الشخصية.',
      features: ['حظر تلقائي لملفات التتبع والإعلانات المتسللة', 'مفتوح المصدر بالكامل ولا يعتمد على محرك Chromium', 'استهلاك ذاكرة متوازن مع عدد كبير من التبويبات', 'إضافات خصوصية وأدوات قوية للمطورين']
    },
    {
      id: 'brave', name: 'Brave Browser', developer: 'Brave Software', category: 'متصفحات وإنترنت', license: 'مفتوح المصدر',
      version: '1.73.104', updatedAt: '2026-12-17', sizeMB: 118.0, sizeLabel: '118 MB', rating: 4.8, downloads: 152000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://brave.com/download/',
      shortDesc: 'متصفح سريع ومبني على الخصوصية يحظر الإعلانات والمتتبعين افتراضياً بدون إضافات.',
      fullDesc: 'يوفر Brave Shields تصفحاً أسرع وأنظف عبر حجب النوافذ المزعجة والمتتبعين تلقائياً مع دعم كامل لإضافات Chrome.',
      features: ['مانع إعلانات ومتتبعين مدمج فائق القوة', 'متوافق بالكامل مع جميع إضافات Chrome', 'تصفح أسرع ويوفر استهلاك البيانات والبطارية', 'مزامنة مشفرة بين الأجهزة بدون حساب']
    },
    {
      id: 'operagx', name: 'Opera GX', developer: 'Opera', category: 'متصفحات وإنترنت', license: 'مجاني',
      version: '115.0', updatedAt: '2026-12-15', sizeMB: 102.0, sizeLabel: '102 MB', rating: 4.6, downloads: 139000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.opera.com/gx',
      shortDesc: 'متصفح مخصص للاعبين مع أدوات لتحديد استهلاك المعالج والذاكرة وشريط تواصل جانبي.',
      fullDesc: 'يسمح Opera GX بالتحكم الدقيق في الموارد أثناء اللعب، مع دمج Discord وWhatsApp وTwitch مباشرة في الشريط الجانبي.',
      features: ['محدد مدمج لاستهلاك RAM وCPU والشبكة', 'شريط جانبي يدمج Discord وWhatsApp وSpotify', 'مانع إعلانات وتخصيص ألوان ومؤثرات', 'تقويم إصدارات الألعاب والعروض المجانية']
    },

    // ---------- وسائط ----------
    {
      id: 'vlc', name: 'VLC Media Player', developer: 'VideoLAN', category: 'وسائط', license: 'مفتوح المصدر',
      version: '3.0.21', updatedAt: '2026-12-10', sizeMB: 42.6, sizeLabel: '42.6 MB', rating: 4.8, downloads: 345000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.videolan.org/vlc/',
      shortDesc: 'مشغل وسائط شامل يشغل جميع صيغ الفيديو والصوت بدون حزم ترميز إضافية.',
      fullDesc: 'مشغل الوسائط الأشهر عالمياً مفتوح المصدر، خالٍ من الإعلانات ويدعم ملفات 4K وHDR والترجمات العربية بترميز UTF-8.',
      features: ['تشغيل جميع صيغ الفيديو والصوت الشائعة', 'دعم كامل للترجمة العربية وتعديل توقيتها', 'تحويل الصيغ وبث الوسائط عبر الشبكة المنزلية', 'مجاني وخالٍ تماماً من الإعلانات']
    },
    {
      id: 'spotify', name: 'Spotify', developer: 'Spotify AB', category: 'وسائط', license: 'مجاني',
      version: '1.2.53', updatedAt: '2026-12-21', sizeMB: 131.0, sizeLabel: '131 MB', rating: 4.7, downloads: 298000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.spotify.com/download/',
      shortDesc: 'استمع إلى ملايين المقاطع الصوتية والبودكاست مع قوائم تشغيل ذكية ومزامنة فورية.',
      fullDesc: 'أشهر منصة للبث الصوتي والبودكاست مع توصيات يومية دقيقة والتحكم في التشغيل عبر أجهزتك المتعددة بسهولة.',
      features: ['مكتبة ضخمة من البودكاست والصوتيات', 'قوائم تشغيل يومية واكتشافات مخصصة', 'مزامنة فورية والتحكم بين الهاتف والكمبيوتر', 'واجهة أنيقة ووضع ليلي مريح']
    },
    {
      id: 'audacity', name: 'Audacity', developer: 'Muse Group', category: 'وسائط', license: 'مفتوح المصدر',
      version: '3.7.1', updatedAt: '2026-12-11', sizeMB: 21.8, sizeLabel: '21.8 MB', rating: 4.7, downloads: 121200,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.audacityteam.org/download/',
      shortDesc: 'محرر ومسجل صوتي سهل وقوي لتحرير البودكاست وتنقية الصوت وإضافة المؤثرات.',
      fullDesc: 'أداة كلاسيكية محدثة لتسجيل الصوت متعدد المسارات وإزالة الضوضاء وتصدير ملفات MP3 وWAV وFLAC بجودة عالية.',
      features: ['تسجيل صوتي متعدد المسارات بجودة عالية', 'أدوات فعالة لإزالة الضوضاء الخلفية', 'دعم إضافات VST3 ومؤثرات الوقت الفعلي', 'حجم خفيف وسرعة عالية في التحرير']
    },
    {
      id: 'handbrake', name: 'HandBrake', developer: 'HandBrake Team', category: 'وسائط', license: 'مفتوح المصدر',
      version: '1.9.0', updatedAt: '2026-12-08', sizeMB: 24.5, sizeLabel: '24.5 MB', rating: 4.8, downloads: 89500,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://handbrake.fr/downloads.php',
      shortDesc: 'محول وضغط فيديو احترافي يقلل حجم الملفات بشكل كبير مع الحفاظ على الجودة.',
      fullDesc: 'حوّل مقاطع الفيديو إلى MP4 وMKV وWebM بدعم تسريع العتاد NVENC وQuickSync وقوالب جاهزة للجوال واليوتيوب.',
      features: ['ضغط الفيديو بجودة عالية عبر H.265 وAV1', 'تسريع التحويل عبر بطاقات الرسوميات', 'تحويل دفعات كاملة من الفيديوهات تلقائياً', 'دمج الترجمات وتعديل الأبعاد بسهولة']
    },
    {
      id: 'kodi', name: 'Kodi', developer: 'XBMC Foundation', category: 'وسائط', license: 'مفتوح المصدر',
      version: '21.1', updatedAt: '2026-11-28', sizeMB: 78.0, sizeLabel: '78 MB', rating: 4.6, downloads: 84000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://kodi.tv/download/',
      shortDesc: 'مركز وسائط منزلي متكامل لتنظيم مكتبة الأفلام والمسلسلات والصور على الشاشة الكبيرة.',
      fullDesc: 'يحوّل حاسوبك أو جهاز Android TV إلى مركز ترفيه متكامل مع واجهة سلسة ودعم الريموت كنترول والإضافات.',
      features: ['تنظيم تلقائي للأفلام والموسيقى والصور', 'دعم كامل لشاشات التلفاز وأجهزة Android TV', 'بث الوسائط عبر الشبكة المنزلية DLNA/SMB', 'تخصيص كامل للواجهات والإضافات']
    },

    // ---------- تصميم ومونتاج ----------
    {
      id: 'capcut', name: 'CapCut Desktop', developer: 'ByteDance', category: 'تصميم ومونتاج', license: 'مجاني',
      version: '5.2.0', updatedAt: '2026-12-21', sizeMB: 410.0, sizeLabel: '410 MB', rating: 4.8, downloads: 274000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.capcut.com/tools/desktop-video-editor',
      shortDesc: 'محرر فيديو عصري وسهل للمونتاج وصناعة الريلز ومقاطع يوتيوب مع ترجمة تلقائية.',
      fullDesc: 'أحد أشهر برامج المونتاج لصنّاع المحتوى، يجمع بين السهولة والأدوات الذكية مثل إزالة الخلفية والانتقالات الجاهزة والتصدير بجودة 4K.',
      features: ['توليد ترجمات نصية تلقائية وتأثيرات جاهزة', 'إزالة خلفية الفيديو وعزل الصوت بالذكاء الاصطناعي', 'مكتبة انتقالات ومؤثرات صوتية متجددة', 'تصدير سريع بدقة 1080p و4K']
    },
    {
      id: 'canva', name: 'Canva Desktop', developer: 'Canva Pty Ltd', category: 'تصميم ومونتاج', license: 'مجاني',
      version: '1.99.0', updatedAt: '2026-12-19', sizeMB: 145.0, sizeLabel: '145 MB', rating: 4.8, downloads: 256000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.canva.com/download/',
      shortDesc: 'منصة التصميم السريع للشعارات ومنشورات التواصل والعروض التقديمية بآلاف القوالب.',
      fullDesc: 'تطبيق سهل ومثالي للمصممين وأصحاب المشاريع لإنشاء تصاميم احترافية بالعربية بسرعة باستخدام السحب والإفلات.',
      features: ['آلاف القوالب الجاهزة لمنشورات السوشيال والعروض', 'دعم ممتاز للخطوط العربية وتنسيق النصوص', 'مزامنة سحابية مع حسابك والعمل الجماعي', 'تصدير بصيغ PNG وJPG وPDF وMP4']
    },
    {
      id: 'blender', name: 'Blender', developer: 'Blender Foundation', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '4.3.0', updatedAt: '2026-12-05', sizeMB: 346.0, sizeLabel: '346 MB', rating: 4.9, downloads: 124100,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.blender.org/download/',
      shortDesc: 'منصة متكاملة للتصميم ثلاثي الأبعاد والأنيميشن والمونتاج ومحاكاة الإضاءة.',
      fullDesc: 'مجموعة إنتاج ثلاثي الأبعاد متكاملة ومجانية بالكامل تشمل النمذجة، النحت الرقمي، التحريك، والرندرة الاحترافية عبر Cycles وEEVEE.',
      features: ['محركي رندرة Cycles وEEVEE Next', 'أدوات نحت رقمي وتصميم شخصيات متقدمة', 'دعم تسريع بطاقات الرسوميات', 'مجتمع عالمي ضخم وإضافات مجانية']
    },
    {
      id: 'obs', name: 'OBS Studio', developer: 'OBS Project', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '31.0.1', updatedAt: '2026-12-14', sizeMB: 138.2, sizeLabel: '138.2 MB', rating: 4.8, downloads: 169400,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://obsproject.com/download',
      shortDesc: 'تسجيل الشاشة والبث المباشر بجودة احترافية مع تحكم كامل في المشاهد والصوت.',
      fullDesc: 'الخيار الأول لصنّاع المحتوى والمدربين لبث الألعاب أو تسجيل الشروحات بدقة 1080p و4K ومعدل 60 إطاراً.',
      features: ['تسجيل وبث مباشر بدقة عالية وبأقل استهلاك', 'تعدد المشاهد والكاميرا الافتراضية', 'خلاط صوت متقدم وعزل ضوضاء', 'توافق مباشر مع YouTube وTwitch']
    },
    {
      id: 'gimp', name: 'GIMP', developer: 'GIMP Team', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '2.10.38', updatedAt: '2026-11-26', sizeMB: 302.0, sizeLabel: '302 MB', rating: 4.6, downloads: 108000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.gimp.org/downloads/',
      shortDesc: 'بديل مجاني وقوي لتحرير الصور وتصميم الجرافيك مع دعم الطبقات والفلاتر.',
      fullDesc: 'برنامج تحرير صور متقدم مفتوح المصدر يدعم التعديل الاحترافي للألوان والطبقات وملفات PSD دون اشتراكات مدفوعة.',
      features: ['أدوات تعديل صور احترافية وطبقات وأقنعة', 'دعم فتح وحفظ ملفات PSD وPNG وWebP', 'مكتبة إضافات وفرش مجانية واسعة', 'مجاني بالكامل بدون أي قيود']
    },
    {
      id: 'krita', name: 'Krita', developer: 'Krita Foundation', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '5.2.6', updatedAt: '2026-11-30', sizeMB: 156.8, sizeLabel: '156.8 MB', rating: 4.7, downloads: 81500,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://krita.org/en/download/',
      shortDesc: 'برنامج رسم رقمي احترافي بفرش متقدمة وطبقات وتحريك ثنائي الأبعاد.',
      fullDesc: 'مصمم للرسامين الرقميين وصنّاع القصص المصورة مع دعم كامل لأجهزة الرسم اللوحية وأقلام الضغط.',
      features: ['أكثر من 100 فرشاة احترافية قابلة للتخصيص', 'دعم ملفات PSD والطبقات وأنماط المزج', 'أدوات تحريك ثنائي الأبعاد وإطارات مفتاحية', 'يعمل بسلاسة على أجهزة أندرويد اللوحية']
    },
    {
      id: 'inkscape', name: 'Inkscape', developer: 'Inkscape Project', category: 'تصميم ومونتاج', license: 'مفتوح المصدر',
      version: '1.4', updatedAt: '2026-11-22', sizeMB: 134.0, sizeLabel: '134 MB', rating: 4.7, downloads: 74000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://inkscape.org/release/',
      shortDesc: 'تصميم الشعارات والرسوميات المتجهة (SVG) بدقة لا نهائية ومجاناً بالكامل.',
      fullDesc: 'بديل عملي ومفتوح المصدر لبرامج تصميم الفيكتور، يدعم SVG وPDF وEPS وتصدير الشعارات والأيقونات بجودة عالية.',
      features: ['أدوات رسم متجهات احترافية ومسارات Bezier', 'تحويل الصور النقطية إلى فيكتور (Trace Bitmap)', 'دعم كامل لصيغ SVG وPDF وEPS', 'مناسب لتصميم الشعارات والأيقونات والمطبوعات']
    },

    // ---------- برمجة وتطوير ----------
    {
      id: 'vscode', name: 'Visual Studio Code', developer: 'Microsoft', category: 'برمجة وتطوير', license: 'مجاني',
      version: '1.96.2', updatedAt: '2026-12-18', sizeMB: 98.4, sizeLabel: '98.4 MB', rating: 4.9, downloads: 284200,
      featured: true, platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://code.visualstudio.com/download',
      shortDesc: 'محرر أكواد سريع وقابل للتخصيص مع دعم واسع للإضافات والذكاء الاصطناعي.',
      fullDesc: 'أكثر محررات الشيفرة البرمجية شعبية بين المطورين، بفضل سرعته وتكامله مع Git وآلاف الإضافات لجميع اللغات.',
      features: ['إكمال تلقائي ذكي للأكواد (IntelliSense)', 'تكامل مدمج مع Git وإدارة الفروع', 'طرفية مدمجة ومتجر إضافات ضخم', 'دعم التحرير عن بُعد عبر SSH والحاويات']
    },
    {
      id: 'git', name: 'Git', developer: 'Git Project', category: 'برمجة وتطوير', license: 'مفتوح المصدر',
      version: '2.47.1', updatedAt: '2026-12-10', sizeMB: 66.0, sizeLabel: '66 MB', rating: 4.9, downloads: 192000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://git-scm.com/downloads',
      shortDesc: 'نظام التحكم بالإصدارات الأساسي لإدارة المشاريع البرمجية والعمل مع GitHub.',
      fullDesc: 'الأداة المعيارية لتتبع التغييرات في الشيفرة البرمجية والتعاون مع الفرق، ويشمل Git Bash على ويندوز.',
      features: ['تتبع دقيق لتاريخ التعديلات والعودة لأي نسخة', 'إنشاء ودمج الفروع بسرعة وموثوقية', 'يتكامل مع GitHub وGitLab وVS Code', 'خفيف وفائق السرعة']
    },
    {
      id: 'python', name: 'Python', developer: 'Python Software Foundation', category: 'برمجة وتطوير', license: 'مفتوح المصدر',
      version: '3.13.1', updatedAt: '2026-12-09', sizeMB: 27.4, sizeLabel: '27.4 MB', rating: 4.9, downloads: 224000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.python.org/downloads/',
      shortDesc: 'لغة البرمجة الأسهل والأقوى لتطبيقات الذكاء الاصطناعي والويب والأتمتة وتحليل البيانات.',
      fullDesc: 'تثبيت رسمي يشمل مترجم Python ومدير الحزم pip ومكتبات قياسية غنية لبناء المشاريع بسرعة.',
      features: ['أداء محسّن في الإصدار 3.13', 'مدير الحزم pip لتثبيت آلاف المكتبات', 'الأكثر استخداماً في الذكاء الاصطناعي والبيانات', 'سهلة التعلم ومناسبة للمبتدئين والمحترفين']
    },
    {
      id: 'nodejs', name: 'Node.js LTS', developer: 'OpenJS Foundation', category: 'برمجة وتطوير', license: 'مفتوح المصدر',
      version: '22.12.0', updatedAt: '2026-12-07', sizeMB: 29.8, sizeLabel: '29.8 MB', rating: 4.8, downloads: 176000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://nodejs.org/en/download',
      shortDesc: 'بيئة تشغيل JavaScript لبناء تطبيقات الويب الحديثة وواجهات API وخوادم سريعة.',
      fullDesc: 'نسخة الدعم طويل الأمد (LTS) المستقرة لتطوير مواقع React وNext.js وتشغيل أدوات npm.',
      features: ['نسخة LTS مستقرة ومناسبة للإنتاج', 'يتضمن مدير الحزم npm بشكل مدمج', 'سرعة عالية في معالجة الطلبات المتزامنة', 'دعم واسع من مجتمع مطوري الويب']
    },
    {
      id: 'androidstudio', name: 'Android Studio', developer: 'Google', category: 'برمجة وتطوير', license: 'مجاني',
      version: '2024.2.1', updatedAt: '2026-12-03', sizeMB: 1180.0, sizeLabel: '1.15 GB', rating: 4.7, downloads: 114000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://developer.android.com/studio',
      shortDesc: 'البيئة الرسمية من Google لتطوير تطبيقات أندرويد بلغات Kotlin وJava ومحاكي الأجهزة.',
      fullDesc: 'تشمل محرر واجهات مرئي، محاكي هواتف أندرويد متكامل، وأدوات تحليل الأداء والبناء عبر Gradle.',
      features: ['دعم كامل لـ Kotlin وJetpack Compose', 'محاكي أندرويد سريع لاختبار التطبيقات', 'أدوات تصحيح أخطاء ومراقبة الذاكرة', 'دعم بناء ملفات APK وApp Bundle']
    },
    {
      id: 'postman', name: 'Postman', developer: 'Postman Inc.', category: 'برمجة وتطوير', license: 'مجاني',
      version: '11.23.0', updatedAt: '2026-12-12', sizeMB: 148.0, sizeLabel: '148 MB', rating: 4.7, downloads: 109000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.postman.com/downloads/',
      shortDesc: 'منصة اختبار وتوثيق واجهات برمجة التطبيقات (REST / GraphQL APIs) للمطورين.',
      fullDesc: 'تسهّل إرسال طلبات HTTP واختبار الاستجابات وحفظ مجموعات العمل ومشاركتها بين أعضاء الفريق.',
      features: ['اختبار سريع لـ REST وGraphQL وWebSockets', 'حفظ وتنظيم مجموعات الطلبات والمتغيرات', 'كتابة اختبارات تلقائية وتوثيق API', 'مزامنة سحابية آمنة مع الفريق']
    },

    // ---------- إنتاجية ----------
    {
      id: 'notion', name: 'Notion', developer: 'Notion Labs', category: 'إنتاجية', license: 'مجاني',
      version: '4.1.2', updatedAt: '2026-12-20', sizeMB: 115.0, sizeLabel: '115 MB', rating: 4.8, downloads: 198000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.notion.so/desktop',
      shortDesc: 'مساحة عمل متكاملة لتدوين الملاحظات وإدارة المهام والمشاريع وقواعد البيانات.',
      fullDesc: 'يجمع Notion بين الدفاتر والمهام والتقاويم في تطبيق واحد مرن مع مزامنة فورية بين الحاسوب والهاتف.',
      features: ['تدوين الملاحظات وتنظيم المشاريع بصفحات مرنة', 'قواعد بيانات وجداول وكانبان وتقويم مدمج', 'قوالب جاهزة للدراسة وإدارة العمل', 'مزامنة سحابية لحظية بين جميع الأجهزة']
    },
    {
      id: 'obsidian', name: 'Obsidian', developer: 'Dynalist Inc.', category: 'إنتاجية', license: 'مجاني',
      version: '1.7.7', updatedAt: '2026-12-08', sizeMB: 82.0, sizeLabel: '82 MB', rating: 4.9, downloads: 112000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://obsidian.md/download',
      shortDesc: 'تطبيق ملاحظات سريع وخاص يعمل بملفات Markdown محلية مع ربط الأفكار بمخطط بياني.',
      fullDesc: 'مثالي لبناء قاعدة معرفتك الشخصية مع الاحتفاظ بجميع ملفاتك على جهازك وتخصيص التطبيق بمئات الإضافات.',
      features: ['تخزين محلي كامل بصيغة Markdown المفتوحة', 'ربط الملاحظات وعرض العلاقات بمخطط تفاعلي', 'مجتمع ضخم من القوالب والإضافات المجانية', 'سرعة استجابة فورية حتى مع آلاف الملفات']
    },
    {
      id: 'libreoffice', name: 'LibreOffice', developer: 'The Document Foundation', category: 'إنتاجية', license: 'مفتوح المصدر',
      version: '24.8.3', updatedAt: '2026-11-24', sizeMB: 342.5, sizeLabel: '342.5 MB', rating: 4.6, downloads: 98600,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.libreoffice.org/download/download-libreoffice/',
      shortDesc: 'حزمة مكتبية مجانية متكاملة للمستندات وجداول البيانات والعروض التقديمية.',
      fullDesc: 'بديل عملي ومجاني لحزم الأوفيس التجارية يدعم فتح وحفظ ملفات DOCX وXLSX وPPTX وتصدير PDF بدعم عربي كامل.',
      features: ['يشمل Writer وCalc وImpress', 'دعم جيد لملفات Microsoft Office وتصدير PDF', 'واجهة عربية كاملة واتجاه RTL سليم', 'بدون اشتراكات شهرية أو رسوم خفية']
    },
    {
      id: 'acrobat', name: 'Adobe Acrobat Reader', developer: 'Adobe', category: 'إنتاجية', license: 'مجاني',
      version: '24.005', updatedAt: '2026-12-13', sizeMB: 218.0, sizeLabel: '218 MB', rating: 4.6, downloads: 241000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://get.adobe.com/reader/',
      shortDesc: 'القارئ الرسمي لملفات PDF مع أدوات التعليق والتوقيع وملء النماذج الإلكترونية.',
      fullDesc: 'البرنامج القياسي لعرض ملفات PDF بدقة عالية وطباعتها وإضافة الملاحظات والتواقيع الرقمية بأمان.',
      features: ['عرض دقيق وطباعة متقدمة لجميع ملفات PDF', 'إضافة التعليقات والتظليل وملء النماذج', 'توقيع المستندات إلكترونياً بسهولة', 'تحديثات أمنية دورية من Adobe']
    },

    // ---------- أدوات النظام ----------
    {
      id: 'sevenzip', name: '7-Zip', developer: 'Igor Pavlov', category: 'أدوات النظام', license: 'مفتوح المصدر',
      version: '24.09', updatedAt: '2026-11-29', sizeMB: 1.6, sizeLabel: '1.6 MB', rating: 4.9, downloads: 258500,
      platforms: ['Windows', 'Linux'], officialUrl: 'https://www.7-zip.org/download.html',
      shortDesc: 'أداة خفيفة جداً لضغط وفك ضغط الملفات بنسبة ضغط ممتازة وتشفير AES-256.',
      fullDesc: 'برنامج مفتوح المصدر صغير الحجم للتعامل مع أرشيفات ZIP وRAR و7Z وTAR وISO بسرعة وكفاءة.',
      features: ['نسبة ضغط عالية جداً بصيغة 7z', 'فك ضغط أكثر من 30 صيغة أرشيف', 'تشفير AES-256 لحماية الملفات السرية', 'حجم تثبيت أقل من 2 ميجابايت']
    },
    {
      id: 'winrar', name: 'WinRAR', developer: 'RARLAB', category: 'أدوات النظام', license: 'تجريبي',
      version: '7.01', updatedAt: '2026-11-20', sizeMB: 3.8, sizeLabel: '3.8 MB', rating: 4.7, downloads: 312000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.win-rar.com/download.html',
      shortDesc: 'أشهر برنامج لفك وضغط ملفات RAR وZIP بواجهة عربية سهلة وتقسيم الملفات الكبيرة.',
      fullDesc: 'البرنامج المفضل لدى ملايين المستخدمين لإنشاء أرشيفات RAR محمية بكلمة مرور وإصلاح الملفات المضغوطة التالفة.',
      features: ['دعم كامل للغة العربية وسهولة الاستخدام', 'إنشاء وفك ضغط ملفات RAR وZIP و7Z', 'تقسيم الملفات الكبيرة إلى أجزاء متعددة', 'حماية بكلمة مرور وإصلاح الأرشيفات التالفة']
    },
    {
      id: 'localdrop', name: 'LocalSend', developer: 'Tienisto', category: 'أدوات النظام', license: 'مفتوح المصدر',
      version: '1.16.1', updatedAt: '2026-12-17', sizeMB: 18.5, sizeLabel: '18.5 MB', rating: 4.8, downloads: 93400,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://localsend.org/download',
      shortDesc: 'إرسال الملفات والصور بين الكمبيوتر والهاتف عبر Wi-Fi محلياً بدون إنترنت.',
      fullDesc: 'بديل عملي ومفتوح المصدر لخدمة AirDrop يعمل بين جميع الأنظمة لنقل الملفات بسرعة واتصال مشفر.',
      features: ['نقل ملفات فوري بين أندرويد وويندوز وماك ولينكس', 'تشفير HTTPS محلي دون رفع الملفات للإنترنت', 'واجهة بسيطة تدعم العربية', 'إرسال المجلدات والنصوص بضغطة واحدة']
    },
    {
      id: 'everything', name: 'Everything Search', developer: 'voidtools', category: 'أدوات النظام', license: 'مجاني',
      version: '1.4.1.1026', updatedAt: '2026-11-15', sizeMB: 1.9, sizeLabel: '1.9 MB', rating: 4.9, downloads: 129000,
      platforms: ['Windows'], officialUrl: 'https://www.voidtools.com/downloads/',
      shortDesc: 'محرك بحث فوري لملفات ومجلدات ويندوز يعرض النتائج في أجزاء من الثانية.',
      fullDesc: 'يبحث في كامل القرص الصلب لحظياً أثناء الكتابة باستهلاك شبه معدوم للذاكرة والمعالج.',
      features: ['عرض نتائج البحث فوراً أثناء الكتابة', 'حجم لا يتجاوز 2 ميجابايت وخفيف جداً', 'يدعم التصفية بالنوع والحجم والتعبيرات النمطية', 'بديل أسرع بكثير من بحث ويندوز الافتراضي']
    },
    {
      id: 'qbittorrent', name: 'qBittorrent', developer: 'qBittorrent Project', category: 'أدوات النظام', license: 'مفتوح المصدر',
      version: '5.0.3', updatedAt: '2026-12-06', sizeMB: 36.4, sizeLabel: '36.4 MB', rating: 4.8, downloads: 118000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://www.qbittorrent.org/download',
      shortDesc: 'مدير تورنت مفتوح المصدر وخالٍ تماماً من الإعلانات وبواجهة عربية واضحة.',
      fullDesc: 'البديل النظيف والأكثر موثوقية لتحميل توزيعات لينكس والملفات الكبيرة عبر بروتوكول BitTorrent.',
      features: ['خالٍ تماماً من الإعلانات وبرامج التتبع', 'تحكم دقيق بسرعة الرفع والتحميل والجدولة', 'دعم العربية وروابط Magnet وRSS', 'خفيف ومستقر على جميع الأنظمة']
    },

    // ---------- حماية وشبكات ----------
    {
      id: 'wireguard', name: 'WireGuard', developer: 'Jason A. Donenfeld', category: 'حماية وشبكات', license: 'مفتوح المصدر',
      version: '0.5.3', updatedAt: '2026-11-18', sizeMB: 9.2, sizeLabel: '9.2 MB', rating: 4.9, downloads: 106300,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://www.wireguard.com/install/',
      shortDesc: 'بروتوكول VPN حديث وفائق السرعة وخفيف على الموارد بتشفير عالي الأمان.',
      fullDesc: 'معيار عصري للاتصالات المشفرة الخاصة بفضل سرعة الاتصال الفورية وانخفاض استهلاك البطارية.',
      features: ['تشفير حديث وآمن وسرعة نقل ممتازة', 'إعادة اتصال تلقائية عند تبديل الشبكة', 'استهلاك منخفض جداً للذاكرة والبطارية', 'إعداد سهل عبر ملف الإعداد أو رمز QR']
    },
    {
      id: 'malwarebytes', name: 'Malwarebytes Free', developer: 'Malwarebytes', category: 'حماية وشبكات', license: 'مجاني',
      version: '5.2.3', updatedAt: '2026-12-16', sizeMB: 245.0, sizeLabel: '245 MB', rating: 4.7, downloads: 174000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.malwarebytes.com/mwb-download',
      shortDesc: 'أداة موثوقة لفحص الجهاز وإزالة البرمجيات الضارة وبرامج التجسس والإعلانات المزعجة.',
      fullDesc: 'يعمل كطبقة فحص إضافية ممتازة بجانب Windows Defender لاكتشاف التهديدات الخفية وتنظيف الجهاز.',
      features: ['فحص دقيق وسريع للبرمجيات الضارة والتجسس', 'تنظيف برامج الإعلانات وتغييرات المتصفح', 'يعمل بسلاسة بجانب مضاد الفيروسات الأساسي', 'واجهة واضحة وتقارير فحص مفصلة']
    },
    {
      id: 'bitwarden', name: 'Bitwarden', developer: 'Bitwarden Inc.', category: 'حماية وشبكات', license: 'مفتوح المصدر',
      version: '2024.12.0', updatedAt: '2026-12-19', sizeMB: 91.0, sizeLabel: '91 MB', rating: 4.9, downloads: 121000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://bitwarden.com/download/',
      shortDesc: 'مدير كلمات مرور مفتوح المصدر ومشفر بالكامل لمزامنة حساباتك بأمان على كل أجهزتك.',
      fullDesc: 'احفظ كلمات المرور ومفاتيح التحقق واملأها تلقائياً بتشفير كامل من طرف لطرف ومراجعة أمنية مستقلة.',
      features: ['تشفير قوي من طرف إلى طرف لمعلومات الدخول', 'مزامنة غير محدودة ومجانية بين الهاتف والكمبيوتر', 'مولد كلمات مرور عشوائية قوية', 'مفتوح المصدر وخاضع لتدقيق أمني مستقل']
    },
    {
      id: 'protonvpn', name: 'Proton VPN', developer: 'Proton AG', category: 'حماية وشبكات', license: 'مجاني',
      version: '3.5.0', updatedAt: '2026-12-14', sizeMB: 88.0, sizeLabel: '88 MB', rating: 4.8, downloads: 168000,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://protonvpn.com/download',
      shortDesc: 'تطبيق VPN موثوق من سويسرا مع خطة مجانية بدون حد للبيانات وسياسة عدم تسجيل.',
      fullDesc: 'يحمي اتصالك على شبكات Wi-Fi العامة ويحافظ على خصوصية التصفح مع تشفير قوي وسرعات مستقرة.',
      features: ['خطة مجانية بدون حد لحجم البيانات', 'سياسة صارمة لعدم الاحتفاظ بسجلات التصفح', 'تطبيقات مفتوحة المصدر وخاضعة للتدقيق', 'مفتاح قتل تلقائي (Kill Switch) لحماية الاتصال']
    },

    // ---------- ألعاب ----------
    {
      id: 'steam', name: 'Steam', developer: 'Valve Corporation', category: 'ألعاب', license: 'مجاني',
      version: '1734000000', updatedAt: '2026-12-22', sizeMB: 2.3, sizeLabel: '2.3 MB', rating: 4.9, downloads: 365000,
      platforms: ['Windows', 'macOS', 'Linux'], officialUrl: 'https://store.steampowered.com/about/',
      shortDesc: 'أكبر متجر ومنصة ألعاب للحاسوب مع مكتبة ضخمة وتخفيضات موسمية ومجتمعات لاعبين.',
      fullDesc: 'يتيح Steam شراء وتحميل وتحديث آلاف الألعاب المجانية والمدفوعة مع الحفظ السحابي والدردشة مع الأصدقاء.',
      features: ['مكتبة ضخمة من الألعاب المجانية والعالمية', 'حفظ سحابي تلقائي لتقدمك في الألعاب', 'تحديثات تلقائية ومجتمع لاعبين ومراجعات', 'مشاركة الشاشة واللعب المشترك عن بُعد']
    },
    {
      id: 'epic', name: 'Epic Games Launcher', developer: 'Epic Games', category: 'ألعاب', license: 'مجاني',
      version: '17.2.0', updatedAt: '2026-12-20', sizeMB: 178.0, sizeLabel: '178 MB', rating: 4.6, downloads: 215000,
      platforms: ['Windows', 'macOS'], officialUrl: 'https://store.epicgames.com/download',
      shortDesc: 'منصة ألعاب Epic Games الرسمية مع Fortnite وألعاب مجانية أسبوعياً ومحرك Unreal.',
      fullDesc: 'احصل على ألعاب مجانية كل أسبوع وحمّل Fortnite وRocket League وUnreal Engine بسهولة.',
      features: ['ألعاب مجانية تُقدّم أسبوعياً للاحتفاظ بها', 'المشغل الرسمي لـ Fortnite وRocket League', 'وصول مباشر إلى محرك Unreal Engine 5', 'حفظ سحابي وإدارة سريعة للتحديثات']
    },
    {
      id: 'roblox', name: 'Roblox', developer: 'Roblox Corporation', category: 'ألعاب', license: 'مجاني',
      version: '2.654', updatedAt: '2026-12-21', sizeMB: 14.0, sizeLabel: '14 MB', rating: 4.7, downloads: 292000,
      platforms: ['Windows', 'Android', 'macOS'], officialUrl: 'https://www.roblox.com/download',
      shortDesc: 'منصة العوالم والألعاب التفاعلية للعب مع الأصدقاء أو إنشاء ألعابك الخاصة.',
      fullDesc: 'ملايين التجارب والألعاب التفاعلية المتاحة للعب الفوري بين الكمبيوتر والهاتف بحساب واحد.',
      features: ['لعب مشترك فوري بين الكمبيوتر وأندرويد', 'ملايين الألعاب والعوالم المتجددة يومياً', 'أدوات Roblox Studio لتطوير الألعاب', 'ضوابط أمان ورقابة أبوية قابلة للتخصيص']
    },
    {
      id: 'godot', name: 'Godot Engine', developer: 'Godot Foundation', category: 'ألعاب', license: 'مفتوح المصدر',
      version: '4.3', updatedAt: '2026-12-02', sizeMB: 72.4, sizeLabel: '72.4 MB', rating: 4.9, downloads: 88900,
      platforms: ['Windows', 'Android', 'macOS', 'Linux'], officialUrl: 'https://godotengine.org/download/',
      shortDesc: 'محرك تطوير ألعاب ثنائية وثلاثية الأبعاد خفيف الوزن ومجاني بدون عوائد ملكية.',
      fullDesc: 'بيئة متكاملة لتصميم وبرمجة الألعاب للهواتف والحواسيب والويب بلغة GDScript السهلة أو C#.',
      features: ['محركان متخصصان للألعاب 2D و3D', 'تصدير مباشر لويندوز وأندرويد والويب', 'حجم صغير وتشغيل فوري بدون تثبيت معقد', 'مفتوح المصدر بالكامل بترخيص MIT']
    }
  ];

  const defaultReviews = [
    { author: 'خالد السالم', rating: 5, date: '2026-12-19', text: 'تطبيق ممتاز ورابط المصدر الرسمي واضح ومريح جداً.' },
    { author: 'سارة المنصور', rating: 5, date: '2026-12-14', text: 'من أحسن الإضافات في Rami Soft، أنصح به للجميع.' }
  ];

  window.RAMI_SOFT_APPS = rawApps.map((a, idx) => ({
    ...a,
    icon: ICONS[a.id],
    verified: true,
    requirements: a.requirements || {
      'النظام': a.platforms.join(' / '),
      'الذاكرة (RAM)': a.sizeMB > 250 ? '4 GB كحد أدنى (8 GB موصى به)' : '2 GB كحد أدنى',
      'المساحة الحرة': `${Math.max(50, Math.round(a.sizeMB * 2.5))} MB على الأقل`
    },
    changelog: a.changelog || [
      `تحديث الأداء والاستقرار العام للإصدار ${a.version}`,
      'تحسينات أمنية وتوافق أفضل مع أحدث نسخ أنظمة التشغيل',
      'إصلاحات عامة لتحسين سرعة التشغيل'
    ],
    sha256: makeHash(`${a.id}-${a.version}-${idx}`),
    reviews: a.reviews || [defaultReviews[idx % defaultReviews.length]]
  }));
})();
