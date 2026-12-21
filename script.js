// Central configuration: paste your YouTube demo link or update release download URLs here.
const SITE_CONFIG = {
  youtubeDemoUrl: 'https://youtu.be/girPtrstvwo',
  setupDownloadUrl:
    'https://drive.google.com/file/d/1-fFWVgqM7LB3v-l9I7Fe4mjGLSOJ2b-W/view?usp=drive_link',
  portableDownloadUrl:
    'https://drive.google.com/file/d/1vt4abFSd8sRkALwzoNyX43txVZUkV1le/view?usp=drive_link'
};

const TRANSLATIONS = {
  fr: {
    brandSub: 'Baiboly sy Fihirana',
    navFeatures: 'Fonctionnalités',
    navScreenshots: 'Aperçus',
    navDemos: 'Démos',
    navDownload: 'Télécharger',
    ctaHeader: 'Télécharger',
    heroBadge: 'v2.1.1 · Windows 10/11 (64-bit) · 100 % Hors-ligne',
    heroTitle: "La Parole, les cantiques et la projection d'église, enfin unifiés.",
    heroDesc:
      "FANOMPOANA réunit 6 traductions bibliques (dont l'Hébreu), l'ensemble du Fihirana Advantista, la projection multi-écran en 1 clic, la comparaison côte à côte, la télécommande smartphone et l'audio hors-ligne.",
    heroDownload: 'Télécharger pour Windows',
    heroDemoBtn: 'Voir la démo vidéo',
    heroMeta: 'Gratuit · Aucune installation requise en version Portable · Développé par Toky Hénoc',
    featuresTitle: "Conçu pour le culte et l'étude personnelle",
    featuresSub:
      'Une interface claire et rapide, pensée pour les techniciens de régie, les prédicateurs et les familles.',
    feat1Title: 'Baiboly en 6 traductions',
    feat1Desc:
      'MG65, DIEM, KJV, LSG, BDM et Hébreu (RTL). Recherche plein texte FTS5 instantanée, surlignage 5 couleurs, favoris et export image PNG.',
    feat2Title: 'Projection comparée flexible',
    feat2Desc:
      'Activez « Comparer » pour projeter 2 à 4 versions ensemble, côte à côte (Gauche / Droite) ou empilées (Haut / Bas).',
    feat3Title: 'Fihirana & Transposition',
    feat3Desc:
      "Cantiques Malagasy, Français, Anglais, Hiran'ny Ankizy et catégories personnalisées. Recherche par paroles, transposition de tonalité et feuille PDF.",
    feat4Title: 'Projection 1-clic & Formatage direct',
    feat4Desc:
      'Choisissez le verset ou le chant et cliquez sur « Ouvrir la projection ». Police, taille, gras, alignement et espacement accessibles directement comme dans Word.',
    feat5Title: 'Télécommande Smartphone & OBS',
    feat5Desc:
      'Contrôlez la projection en Wi-Fi depuis un téléphone via QR Code. Sortie Browser Source intégrée pour OBS Studio (transparent ou fond vert).',
    feat6Title: 'Audio hors-ligne & Culte complet',
    feat6Desc:
      'Téléchargement audio par catégorie, Programme du culte par glisser-déposer, diaporamas Tetikasa, plans de lecture et sauvegarde chiffrée AES-256-GCM.',
    feat7Tag: 'Nouvelle fonctionnalité',
    feat7Title: "3 ouvrages d'Ellen G. White",
    feat7Desc:
      "Ilay Fitiavana Mandresy · Patriarika sy Mpaminany · Ny Dia eo amin'i Kristy. Trois ouvrages disponibles et prêts à projeter.",
    screensTitle: "Aperçu de l'interface",
    screensSub: 'Thème clair apaisant par défaut, thème sombre pour la régie en salle obscure.',
    demosTitle: 'Démos vidéo',
    demosSub:
      'Découvrez FANOMPOANA en action : prise en main rapide, projection en église et télécommande mobile.',
    demoComingTag: 'YouTube · Tutoriel complet',
    demoComingTitle: 'FANOMPOANA : le logiciel complet pour votre église',
    demoComingDesc:
      'Découvrez la projection, la Bible, les cantiques, la télécommande et OBS dans cette présentation complète.',
    demoChaptersTitle: 'Au programme de la démo',
    chap1Title: 'Recherche biblique & Comparaison',
    chap1Desc:
      'Raccourcis clavier, navigation instantanée et projection Gauche/Droite ou Haut/Bas.',
    chap2Title: 'Cantiques & Régie en 1 clic',
    chap2Desc:
      'Touche R pour le refrain, mise en forme directe style Word et bouton Ouvrir la projection.',
    chap3Title: 'Télécommande Smartphone & OBS',
    chap3Desc: 'Connexion par QR Code sur le réseau local et incrustation vidéo pour le direct.',
    dlTitle: 'Télécharger FANOMPOANA v2.1.1',
    dlSub: 'Choisissez la version adaptée à votre ordinateur Windows 10 ou Windows 11 (64-bit).',
    dlRec: 'Recommandé',
    dlSetupTitle: 'Installateur Windows (Setup)',
    dlSetupDesc:
      "Installe l'application avec raccourcis Bureau et Menu Démarrer. Conserve vos données personnelles lors des mises à jour.",
    dlSetupCta: "Télécharger l'Installateur",
    dlPortBadge: 'Sans installation',
    dlPortTitle: 'Version Portable',
    dlPortDesc:
      "Exécutable autonome prêt à lancer depuis n'importe quel dossier ou clé USB, idéal pour l'ordinateur de l'église.",
    dlPortCta: 'Télécharger la version Portable',
    reqTitle: 'Configuration requise :',
    reqDesc:
      "Windows 10 / 11 (64-bit) · 4 Go RAM minimum · 500 Mo d'espace libre · Fonctionne entièrement sans connexion Internet après téléchargement.",
    footerAuthor: 'Développé par Toky Hénoc'
  },
  mg: {
    brandSub: 'Baiboly sy Fihirana',
    navFeatures: 'Fampiasa',
    navScreenshots: 'Sary',
    navDemos: 'Démo',
    navDownload: 'Hampidina',
    ctaHeader: 'Hampidina',
    heroBadge: 'v2.1.1 · Windows 10/11 (64-bit) · Tsy mila Internet',
    heroTitle: 'Ny Teny, ny fihirana ary ny projection ao am-piangonana, tafatambatra.',
    heroDesc:
      "FANOMPOANA dia manambatra Baiboly dikan-teny 6 (misy Hébreu), Fihirana Advantista feno, projection amin'ny ecran faharoa indray mandeha manindry, fampitahana andininy, télécommande smartphone ary audio offline.",
    heroDownload: "Hampidina ho an'ny Windows",
    heroDemoBtn: 'Hijery ny vidéo démo',
    heroMeta: 'Maimaim-poana · Misy version Portable · Novolavolain’i Toky Hénoc',
    featuresTitle: "Natao ho an'ny fanompoam-pivavahana sy ny fianakaviana",
    featuresSub: 'Tsotra, haingana ary mazava ho an’ny teknisianina, mpitory teny sy ny rehetra.',
    feat1Title: 'Baiboly dikan-teny 6',
    feat1Desc:
      'MG65, DIEM, KJV, LSG, BDM ary Hébreu (RTL). Fikarohana haingana FTS5, loko 5, tiana ary fanaovana sary PNG.',
    feat2Title: 'Projection fampitahana',
    feat2Desc:
      'Ampiasao ny « Hampitaha » mba hampisehoana dikan-teny 2 hatramin’ny 4: Ankavia/Ankavanana na Ambony/Ambany.',
    feat3Title: 'Fihirana & Fanovana tonalité',
    feat3Desc:
      "Malagasy, Frantsay, Anglisy, Hiran'ny Ankizy ary sokajy manokana. Fikarohana tononkira, +/- tonalité ary PDF.",
    feat4Title: 'Projection tsotra & Endrika haingana',
    feat4Desc:
      "Safidio ny andininy na hira dia tsindrio ny « Sokafy ny projection ». Soratra, habe, matavy, fandaharana ary elanelana eo no ho eo.",
    feat5Title: 'Télécommande Smartphone & OBS',
    feat5Desc:
      'Baikoy amin’ny finday amin’ny alalan’ny QR Code Wi-Fi. Misy fivoahana mivantana ho an’ny OBS Studio.',
    feat6Title: 'Audio offline & Fandaharana',
    feat6Desc:
      'Fampidinana audio, Fandaharana fanompoam-pivavahana, Tetikasa, fandaharana mamaky Baiboly ary sync voaaro AES-256-GCM.',
    feat7Tag: 'Fampiasa vaovao',
    feat7Title: 'Boky Ellen G. White 3',
    feat7Desc:
      "Ilay Fitiavana Mandresy · Patriarika sy Mpaminany · Ny Dia eo amin'i Kristy. Vonona hikarohana sy hampiseho.",
    screensTitle: 'Endriky ny rindranasa',
    screensSub: 'Endrika mazava tsara amin’ny antoandro, maizina mahazo aina amin’ny hariva.',
    demosTitle: 'Vidéo démo',
    demosSub: 'Jereo ny fampiasana ny FANOMPOANA amin’ny fanompoam-pivavahana.',
    demoComingTag: 'YouTube · Tutorial feno',
    demoComingTitle: 'FANOMPOANA : rindranasa feno ho an’ny fiangonana',
    demoComingDesc: 'Hitanareo ny projection, Baiboly, fihirana, télécommande ary OBS ato amin’ity fanazavana feno ity.',
    demoChaptersTitle: 'Izay ho hita ao amin’ny démo',
    chap1Title: 'Fikarohana Baiboly & Fampitahana',
    chap1Desc: 'Fikarohana haingana sy projection Ankavia/Ankavanana na Ambony/Ambany.',
    chap2Title: 'Fihirana & Régie indray manindry',
    chap2Desc: 'Bokotra R ho an’ny isan’andininy sy ny fanovana soratra toy ny Word.',
    chap3Title: 'Télécommande Smartphone & OBS',
    chap3Desc: 'Fifandraisana QR Code amin’ny finday sy OBS Browser Source.',
    dlTitle: 'Hampidina ny FANOMPOANA v2.1.1',
    dlSub: "Safidio izay mety amin'ny solosainao Windows 10 na 11 (64-bit).",
    dlRec: 'Tsara indrindra',
    dlSetupTitle: 'Installateur Windows (Setup)',
    dlSetupDesc: 'Mametraka ny rindranasa sy ny sary famantarana eo amin’ny birao Windows.',
    dlSetupCta: 'Hampidina ny Installateur',
    dlPortBadge: 'Tsy mila fametrahana',
    dlPortTitle: 'Version Portable',
    dlPortDesc: 'Azo alefa avy hatrany avy amin’ny clé USB na tahiry tsotra.',
    dlPortCta: 'Hampidina ny Portable',
    reqTitle: 'Fepetra ilaina :',
    reqDesc: 'Windows 10 / 11 (64-bit) · RAM 4 Go · Tahiry 500 Mo · Tsy mila Internet rehefa tafiditra.',
    footerAuthor: 'Novolavolain’i Toky Hénoc'
  },
  en: {
    brandSub: 'Baiboly sy Fihirana',
    navFeatures: 'Features',
    navScreenshots: 'Screenshots',
    navDemos: 'Demos',
    navDownload: 'Download',
    ctaHeader: 'Download',
    heroBadge: 'v2.1.1 · Windows 10/11 (64-bit) · 100% Offline',
    heroTitle: 'Scripture, Adventist hymnals, and church projection unified.',
    heroDesc:
      'FANOMPOANA brings together 6 Bible translations (including RTL Hebrew), complete Adventist hymnals, 1-click multi-screen projection, side-by-side comparison, smartphone remote, and offline audio.',
    heroDownload: 'Download for Windows',
    heroDemoBtn: 'Watch Video Demo',
    heroMeta: 'Free · Portable version available · Developed by Toky Hénoc',
    featuresTitle: 'Built for worship and personal study',
    featuresSub: 'A clean, fast desktop workflow designed for media teams, pastors, and families.',
    feat1Title: 'Bible in 6 Translations',
    feat1Desc:
      'MG65, DIEM, KJV, LSG, BDM and Hebrew (RTL). Instant FTS5 search, 5 highlight colors, favorites, and PNG verse cards.',
    feat2Title: 'Split Comparison Projection',
    feat2Desc:
      'Turn on Compare to project 2 to 4 translations side by side (Left / Right) or stacked (Top / Bottom).',
    feat3Title: 'Hymnals & Key Transposition',
    feat3Desc:
      "Malagasy, French, English, Hiran'ny Ankizy, plus custom categories. Lyrics search, key transposition, and PDF sheets.",
    feat4Title: '1-Click Projection & Word-style Ribbon',
    feat4Desc:
      'Pick a verse or hymn and click Open Projection. Font, size, bold, alignment, and spacing right inside the workspace.',
    feat5Title: 'Smartphone Remote & OBS Output',
    feat5Desc:
      'Control slides over Wi-Fi from your phone via QR Code. Built-in OBS Studio Browser Source (transparent or chroma).',
    feat6Title: 'Offline Audio & Service Planner',
    feat6Desc:
      'Category audio downloads, drag-and-drop service planner, Tetikasa slides, reading plans, and AES-256-GCM encrypted backup.',
    feat7Tag: 'New feature',
    feat7Title: '3 Ellen G. White books',
    feat7Desc:
      "Ilay Fitiavana Mandresy · Patriarika sy Mpaminany · Ny Dia eo amin'i Kristy. Available now and ready to search and project.",
    screensTitle: 'Interface Preview',
    screensSub: 'Calm light theme by default, tailored dark theme for dim projection booths.',
    demosTitle: 'Video Demos',
    demosSub: 'See FANOMPOANA in action: quick setup, church projection, and mobile remote.',
    demoComingTag: 'YouTube · Full Tutorial',
    demoComingTitle: 'FANOMPOANA: the complete church software',
    demoComingDesc:
      'Explore projection, Bible study, hymnals, mobile remote control, and OBS in this complete walkthrough.',
    demoChaptersTitle: 'What will be covered',
    chap1Title: 'Bible Search & Split Comparison',
    chap1Desc: 'Keyboard navigation and Left/Right or Top/Bottom multi-version projection.',
    chap2Title: 'Hymns & 1-Click Live Stage',
    chap2Desc: 'R key for refrain toggle, inline Word-style controls, and Open Projection.',
    chap3Title: 'Smartphone Remote & OBS',
    chap3Desc: 'LAN QR Code pairing and transparent OBS streaming overlay.',
    dlTitle: 'Download FANOMPOANA v2.1.1',
    dlSub: 'Choose the package that fits your Windows 10 or Windows 11 (64-bit) PC.',
    dlRec: 'Recommended',
    dlSetupTitle: 'Windows Installer (Setup)',
    dlSetupDesc:
      'Standard installer with Desktop & Start Menu shortcuts while preserving your data across updates.',
    dlSetupCta: 'Download Installer',
    dlPortBadge: 'No install needed',
    dlPortTitle: 'Portable Edition',
    dlPortDesc: 'Standalone executable ready to run from any folder or USB drive at church.',
    dlPortCta: 'Download Portable',
    reqTitle: 'System Requirements:',
    reqDesc: 'Windows 10 / 11 (64-bit) · 4 GB RAM min · 500 MB free disk space · Runs 100% offline.',
    footerAuthor: 'Developed by Toky Hénoc'
  }
};

function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.hostname.includes('youtu.be')) {
      return u.pathname.replace('/', '').slice(0, 11);
    }
    if (u.searchParams.get('v')) {
      return u.searchParams.get('v').slice(0, 11);
    }
    const parts = u.pathname.split('/').filter(Boolean);
    const idx = parts.findIndex((p) => p === 'embed' || p === 'shorts');
    if (idx >= 0 && parts[idx + 1]) {
      return parts[idx + 1].slice(0, 11);
    }
  } catch {
    return '';
  }
  return '';
}

function initSite() {
  initScrollAnimations();

  // Download links
  const setupBtn = document.getElementById('dl-setup-btn');
  const portableBtn = document.getElementById('dl-portable-btn');
  if (setupBtn) setupBtn.href = SITE_CONFIG.setupDownloadUrl;
  if (portableBtn) portableBtn.href = SITE_CONFIG.portableDownloadUrl;

  // YouTube embed when configured
  const videoId = extractYouTubeId(SITE_CONFIG.youtubeDemoUrl);
  const ytContainer = document.getElementById('youtube-container');
  if (videoId && ytContainer) {
    const embedUrl = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);
    const origin = window.location.origin;
    if (origin && origin !== 'null') embedUrl.searchParams.set('origin', origin);
    ytContainer.innerHTML = `<iframe src="${embedUrl.href}" title="FANOMPOANA : le logiciel complet pour votre église" loading="lazy" referrerpolicy="origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('fanompoana-web-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeBtn?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    localStorage.setItem('fanompoana-web-theme', cur);
  });

  // Mobile navigation
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const closeMenu = () => {
    mainNav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Ouvrir le menu');
  };
  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
    mainNav?.classList.toggle('is-open', !isOpen);
  });
  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) closeMenu();
  });

  // Language switcher
  const langSelect = document.getElementById('lang-select');
  const applyLang = (loc) => {
    const dict = TRANSLATIONS[loc] || TRANSLATIONS.fr;
    document.documentElement.lang = loc;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
  };
  langSelect?.addEventListener('change', (e) => applyLang(e.target.value));

  // Gallery tabs
  const tabs = document.querySelectorAll('.tab-btn');
  const activeImg = document.getElementById('gallery-active-img');
  const captionEl = document.getElementById('gallery-caption');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const src = btn.getAttribute('data-shot');
      const cap = btn.getAttribute('data-caption');
      if (src && activeImg) activeImg.src = src;
      if (cap && captionEl) captionEl.textContent = cap;
    });
  });

  // Lightbox
  const zoomBtn = document.getElementById('gallery-zoom-btn');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbClose = document.getElementById('lightbox-close');

  const closeLb = () => {
    if (lightbox) lightbox.hidden = true;
  };

  zoomBtn?.addEventListener('click', () => {
    if (!lightbox || !lbImg || !activeImg) return;
    lbImg.src = activeImg.src;
    if (lbCap && captionEl) lbCap.textContent = captionEl.textContent;
    lightbox.hidden = false;
  });

  lbClose?.addEventListener('click', closeLb);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });
}

function initScrollAnimations() {
  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const revealItems = document.querySelectorAll(
    '.section-head, .feature-card, .gallery-tabs, .gallery-stage, .demo-player-card, ' +
    '.demo-chapters, .download-card, .req-box'
  );
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealItems.forEach((item, index) => {
    item.classList.add('reveal-item');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
    observer.observe(item);
  });
  document.body.classList.add('motion-ready');
}

document.addEventListener('DOMContentLoaded', initSite);
