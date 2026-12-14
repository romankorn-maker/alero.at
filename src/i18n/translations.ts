// ─────────────────────────────────────────────────────────────────────────────
// Alero i18n — single source of truth for all UI strings
// Usage: import { t } from '../i18n/translations'; then t('de', 'nav.home')
// ─────────────────────────────────────────────────────────────────────────────

export type Lang = 'de' | 'en';

const translations = {
  de: {
    // ── Meta / Layout ──────────────────────────────────────────────────────
    'meta.home.title': 'Alero Handels GmbH — Lebensmittel & Verpackung für Gastronomie in Wien',
    'meta.home.desc': 'Seit 2009 beliefert Alero Restaurants, Hotels und Catering in Wien. Tiefkühlprodukte, Öle, Verpackung und Hygiene — bestellen Sie bequem in unserer App.',

    // ── Nav ───────────────────────────────────────────────────────────────
    'nav.home': 'Startseite',
    'nav.about': 'Über uns',
    'nav.products': 'Produkte',
    'nav.news': 'Aktuelles',
    'nav.contact': 'Kontakt',
    'nav.openApp': 'App öffnen',
    'nav.openMenu': 'Menü öffnen',
    'nav.closeMenu': 'Menü schließen',
    'nav.tagline': 'Großhandel · B2B · Wien seit 2009',

    // ── Header / lang switcher ─────────────────────────────────────────────
    'lang.switch': 'EN',
    'lang.switchHref': '/en',
    'lang.switchLabel': 'Switch to English',

    // ── Hero ──────────────────────────────────────────────────────────────
    'hero.slide1.tag': 'Aktion · Tiefkühl · sofort lieferbar',
    'hero.slide1.titleA': 'Tiefkühlprodukte',
    'hero.slide1.titleB': 'für Gastro & Handel',
    'hero.slide1.desc': 'Pommes, Wedges und weitere Tiefkühl-Klassiker für die professionelle Küche. Bestellen Sie schnell und planbar in der Alero App.',
    'hero.slide1.cta': 'Tiefkühl in der App ansehen',
    'hero.slide1.tab': 'Tiefkühl bis −20%',
    'hero.slide1.tabLabel': '01 · Aktion',
    'hero.slide2.tag': 'Eigenmarke · Sonnenblumenöl',
    'hero.slide2.titleA': 'Alero Sonnenblumenöl',
    'hero.slide2.titleB': 'für die Profiküche',
    'hero.slide2.desc': 'Sonnenblumenöl unter eigener Marke in praktischen Gebindegrößen. Verlässlich verfügbar für Gastronomie, Catering und Handel.',
    'hero.slide2.cta': 'Zum Öl-Sortiment',
    'hero.slide2.tab': 'Alero Öl',
    'hero.slide2.tabLabel': '02 · Eigene Marke',
    'hero.slide3.tag': 'Saison · Grillen & Holzkohle',
    'hero.slide3.titleA': 'Grillen, Holzkohle',
    'hero.slide3.titleB': 'und Brennholz für Profis',
    'hero.slide3.desc': 'Holzkohle, Grillzubehör und Brennholz für Gastronomie und Sommergeschäft. Direkt aus dem Lager in Wien — schnell und planbar verfügbar für Ihren Betrieb.',
    'hero.slide3.cta': 'Grillsortiment ansehen',
    'hero.slide3.tab': 'Grillen & Holzkohle',
    'hero.slide3.tabLabel': '03 · Saison',
    'hero.slide4.tag': 'Klassiker · Snacks & Beilagen',
    'hero.slide4.titleA': 'Nuggets, Wedges,<br>Onion Rings',
    'hero.slide4.titleB': 'und mehr',
    'hero.slide4.desc': 'Friteusenfertige Klassiker für schnelle Abläufe: Snacks, Beilagen und Fingerfood in großen Gebinden — ideal für Profiküchen, Catering und Imbiss.',
    'hero.slide4.cta': 'Snacks in der App ansehen',
    'hero.slide4.tab': 'Nuggets, Wedges & Co.',
    'hero.slide4.tabLabel': '04 · Klassiker',
    'hero.viewProducts': 'Sortiment ansehen',
    'hero.banner.tag': 'Tiefkühl · sofort lieferbar',
    'hero.banner.titleA': 'Tiefkühlprodukte',
    'hero.banner.titleB': 'für Gastro & Handel',
    'hero.banner.desc': 'Pommes, Wedges und weitere Tiefkühl-Klassiker für die professionelle Küche. Bestellen Sie schnell und planbar in der Alero App.',
    'hero.banner.cta': 'Tiefkühl in der App ansehen',

    // ── ProductGrid ───────────────────────────────────────────────────────
    'products.eyebrow': 'Unser Sortiment',
    'products.title': 'Acht Bereiche.<br>Ein Lieferant.',
    'products.desc': 'Tiefkühl-Klassiker, Speiseöle eigener Marke, Grillsortiment, Verpackung und Hygiene — alles aus einer Hand. Vollständiger Katalog mit Preisen in der Alero App. Bestellungen werden im Zentrallager Dassanowskyweg konfektioniert und in Wien innerhalb von 24 Stunden geliefert.',
    'products.cta': 'Sortiment',
    'products.catalog.eyebrow': 'Vollständiger Katalog',
    'products.catalog.title': 'Alle Produkte, Preise und Verfügbarkeiten in der App',
    'products.catalog.cta': 'App öffnen',

    // ── About ─────────────────────────────────────────────────────────────
    'about.eyebrow': 'Über Alero · seit 2009',
    'about.title': 'Der Wiener Lieferant für <em>Gastronomie</em> & Imbisse',
    'about.desc': 'Alero Handels GmbH beliefert seit über fünfzehn Jahren Restaurants, Imbisse und Catering-Betriebe in Wien. Tiefkühl-Klassiker namhafter Marken wie <strong>McCain</strong>, Sonnenblumenöl unter unserer <strong>eigenen Marke alero</strong>, ein komplettes Grillsortiment mit Holzkohle und Brennholz, plus Verpackung für jeden Take-away-Bedarf — alles aus einer Hand.',
    'about.bullet1.title': 'Eigenes Zentrallager',
    'about.bullet1.text': 'Dassanowskyweg 16a, 1220 Wien — kein Drittlager, keine versteckten Wege.',
    'about.bullet2.title': 'Lieferung innerhalb 24 Stunden',
    'about.bullet2.text': 'nach Bestellung in der Alero App, Wien und Umgebung.',
    'about.bullet3.title': 'B2B-Sortiment',
    'about.bullet3.text': 'Restaurants, Hotels, Catering, Imbisse — Großgebinde und Profi-Mengen.',
    'about.link': 'Mehr über uns erfahren',
    'about.stat1': 'Lieferung',
    'about.stat2': 'Kunden in Wien',
    'about.stat3': 'Produktbereiche',
    'about.warehouse': 'Alero Zentrallager in Wien',
    'about.warehouseLabel': 'Zentrallager',
    'about.badge': 'Jahre in Wien',

    // ── Reviews ───────────────────────────────────────────────────────────
    'reviews.eyebrow': 'Stimmen aus Wien',
    'reviews.title': 'Was unsere Kunden sagen',
    'reviews.subtitle': 'Stammkunden aus Wiener Restaurants und Catering-Betrieben — seit Jahren an unserer Seite.',
    'reviews.1.text': '„Wir arbeiten seit fünf Jahren mit Alero. Zuverlässige Lieferungen, immer pünktlich, und wenn mal etwas fehlt, wird es sofort geregelt. Das Beste: die App macht das Bestellen wirklich einfach."',
    'reviews.1.name': 'Michael K.',
    'reviews.1.role': 'Inhaber · Restaurant Zur Linde, Wien',
    'reviews.2.text': '„Alero liefert uns regelmäßig Tiefkühlware und Öl. Kein Stress, kein Hin und Her — wir bestellen montags in der App, dienstags ist alles da. Das ist Verlässlichkeit."',
    'reviews.2.name': 'Anna S.',
    'reviews.2.role': 'Operations · Catering Service Wien GmbH',

    // ── Team ──────────────────────────────────────────────────────────────
    'team.eyebrow': 'Unser Team',
    'team.title': 'Ihre persönlichen Ansprechpartner',
    'team.subtitle': 'Keine Hotline, keine Wartezeiten — Sie sprechen direkt mit den Menschen, die Ihre Bestellung kennen.',
    'team.1.role': 'Geschäftsführer',
    'team.1.desc': 'Geschäftsführung, Strategie, Partnerschaften',
    'team.2.role': 'Finanzleiterin',
    'team.2.desc': 'Finanzen, Buchhaltung, Controlling',
    'team.3.role': 'Kundenbetreuer',
    'team.3.desc': 'Kundenbetreuung, Bestellungen, Support',

    // ── News ──────────────────────────────────────────────────────────────
    'news.eyebrow': 'Aktionen & Neuigkeiten',
    'news.title': 'Sonderangebote, neue Produkte und nützliche Tipps für Ihren Betrieb',
    'news.all': 'Alle Beiträge ansehen →',
    'news.readMore': 'Weiterlesen →',

    // ── AppPromo ──────────────────────────────────────────────────────────
    'app.eyebrow': 'Alero Mobile App',
    'app.title': 'Bestellen Sie in<br><em>wenigen Klicks</em>',
    'app.desc': 'Vollständiger Katalog, Bestellhistorie, Lieferverfolgung und schnelles Nachbestellen Ihrer Standardartikel — alles in der Alero App für iOS und Android.',
    'app.ios.pre': 'Download im',
    'app.ios.label': 'App Store',
    'app.android.pre': 'Erhältlich bei',
    'app.android.label': 'Google Play',
    'app.alt': 'Alero App auf iPhone',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.nav': 'Navigation',
    'footer.download': 'App herunterladen',
    'footer.hours.mon': 'Mo–Do',
    'footer.hours.fri': 'Freitag',
    'footer.copy': '© 2026 Alero Handels GmbH · Alle Rechte vorbehalten',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.agb': 'AGB',

    // ── StickyBanner ──────────────────────────────────────────────────────
    'banner.prefix': 'Alero App:',
    'banner.message': 'Das komplette Sortiment mit tagesaktuellen Preisen — jederzeit bequem bestellen.',
    'banner.cta': 'App öffnen →',
  },

  en: {
    // ── Meta / Layout ──────────────────────────────────────────────────────
    'meta.home.title': 'Alero Handels GmbH — Food & Packaging for Hospitality in Vienna',
    'meta.home.desc': 'Since 2009 Alero supplies restaurants, hotels and catering businesses in Vienna. Frozen food, oils, packaging and hygiene products — order easily via our app.',

    // ── Nav ───────────────────────────────────────────────────────────────
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.products': 'Products',
    'nav.news': 'News',
    'nav.contact': 'Contact',
    'nav.openApp': 'Open App',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.tagline': 'Wholesale · B2B · Vienna since 2009',

    // ── Header / lang switcher ─────────────────────────────────────────────
    'lang.switch': 'DE',
    'lang.switchHref': '/',
    'lang.switchLabel': 'Zur deutschen Version wechseln',

    // ── Hero ──────────────────────────────────────────────────────────────
    'hero.slide1.tag': 'Promotion · Frozen · Ready to ship',
    'hero.slide1.titleA': 'Frozen Food',
    'hero.slide1.titleB': 'for Restaurants & Trade',
    'hero.slide1.desc': 'Fries, wedges and other frozen classics for the professional kitchen. Order quickly and reliably via the Alero App.',
    'hero.slide1.cta': 'View frozen range in app',
    'hero.slide1.tab': 'Frozen up to −20%',
    'hero.slide1.tabLabel': '01 · Promotion',
    'hero.slide2.tag': 'Own Brand · Sunflower Oil',
    'hero.slide2.titleA': 'Alero Sunflower Oil',
    'hero.slide2.titleB': 'for the professional kitchen',
    'hero.slide2.desc': 'Sunflower oil under our own brand in convenient pack sizes. Reliably available for hospitality, catering and trade.',
    'hero.slide2.cta': 'View oil range',
    'hero.slide2.tab': 'Alero Oil',
    'hero.slide2.tabLabel': '02 · Own Brand',
    'hero.slide3.tag': 'Season · Grilling & Charcoal',
    'hero.slide3.titleA': 'Grilling, Charcoal',
    'hero.slide3.titleB': 'and Firewood for Pros',
    'hero.slide3.desc': 'Charcoal, grilling accessories and firewood for hospitality and summer business. Direct from our Vienna warehouse — fast and reliable for your operation.',
    'hero.slide3.cta': 'View grilling range',
    'hero.slide3.tab': 'Grilling & Charcoal',
    'hero.slide3.tabLabel': '03 · Season',
    'hero.slide4.tag': 'Classics · Snacks & Sides',
    'hero.slide4.titleA': 'Nuggets, Wedges,<br>Onion Rings',
    'hero.slide4.titleB': 'and more',
    'hero.slide4.desc': 'Deep-fry-ready classics for fast service: snacks, sides and finger food in bulk packs — ideal for professional kitchens, catering and takeaways.',
    'hero.slide4.cta': 'View snacks in app',
    'hero.slide4.tab': 'Nuggets, Wedges & more',
    'hero.slide4.tabLabel': '04 · Classics',
    'hero.viewProducts': 'View range',
    'hero.banner.tag': 'Frozen · ready to ship',
    'hero.banner.titleA': 'Frozen Products',
    'hero.banner.titleB': 'for Gastro & Trade',
    'hero.banner.desc': 'Fries, wedges and other frozen classics for the professional kitchen. Order quickly and reliably via the Alero App.',
    'hero.banner.cta': 'View frozen range in app',

    // ── ProductGrid ───────────────────────────────────────────────────────
    'products.eyebrow': 'Our Range',
    'products.title': 'Eight Categories.<br>One Supplier.',
    'products.desc': 'Frozen classics, own-brand cooking oils, grilling range, packaging and hygiene — all from one source. Full catalogue with prices in the Alero App. Orders are picked at our central warehouse on Dassanowskyweg and delivered within Vienna in 24 hours.',
    'products.cta': 'Range',
    'products.catalog.eyebrow': 'Full Catalogue',
    'products.catalog.title': 'All products, prices and availability in the app',
    'products.catalog.cta': 'Open App',

    // ── About ─────────────────────────────────────────────────────────────
    'about.eyebrow': 'About Alero · since 2009',
    'about.title': 'Vienna\'s supplier for <em>hospitality</em> & takeaways',
    'about.desc': 'Alero Handels GmbH has been supplying restaurants, takeaways and catering businesses in Vienna for over fifteen years. Frozen classics from brands like <strong>McCain</strong>, sunflower oil under our <strong>own brand alero</strong>, a complete grilling range with charcoal and firewood, plus packaging for every takeaway need — all from one source.',
    'about.bullet1.title': 'Own central warehouse',
    'about.bullet1.text': 'Dassanowskyweg 16a, 1220 Vienna — no third-party logistics, no hidden routes.',
    'about.bullet2.title': 'Delivery within 24 hours',
    'about.bullet2.text': 'after ordering via the Alero App, Vienna and surroundings.',
    'about.bullet3.title': 'B2B range',
    'about.bullet3.text': 'Restaurants, hotels, catering, takeaways — bulk packs and professional quantities.',
    'about.link': 'Learn more about us',
    'about.stat1': 'Delivery',
    'about.stat2': 'Customers in Vienna',
    'about.stat3': 'Product areas',
    'about.warehouse': 'Alero central warehouse in Vienna',
    'about.warehouseLabel': 'Central Warehouse',
    'about.badge': 'Years in Vienna',

    // ── Reviews ───────────────────────────────────────────────────────────
    'reviews.eyebrow': 'Voices from Vienna',
    'reviews.title': 'What our customers say',
    'reviews.subtitle': 'Regular customers from Vienna restaurants and catering businesses — by our side for years.',
    'reviews.1.text': '"We have been working with Alero for five years. Reliable deliveries, always on time, and if something is missing it gets sorted immediately. Best of all: the app makes ordering really simple."',
    'reviews.1.name': 'Michael K.',
    'reviews.1.role': 'Owner · Restaurant Zur Linde, Vienna',
    'reviews.2.text': '"Alero regularly delivers frozen goods and oil to us. No stress, no back and forth — we order on Mondays in the app and everything is there on Tuesdays. That\'s reliability."',
    'reviews.2.name': 'Anna S.',
    'reviews.2.role': 'Operations · Catering Service Wien GmbH',

    // ── Team ──────────────────────────────────────────────────────────────
    'team.eyebrow': 'Our Team',
    'team.title': 'Your personal contacts',
    'team.subtitle': 'No call centre, no waiting — you speak directly with the people who know your order.',
    'team.1.role': 'Managing Director',
    'team.1.desc': 'Management, strategy, partnerships',
    'team.2.role': 'Head of Finance',
    'team.2.desc': 'Finance, accounting, controlling',
    'team.3.role': 'Customer Manager',
    'team.3.desc': 'Customer service, orders, support',

    // ── News ──────────────────────────────────────────────────────────────
    'news.eyebrow': 'Promotions & News',
    'news.title': 'Special offers, new products and useful tips for your business',
    'news.all': 'View all posts →',
    'news.readMore': 'Read more →',

    // ── AppPromo ──────────────────────────────────────────────────────────
    'app.eyebrow': 'Alero Mobile App',
    'app.title': 'Order in<br><em>just a few taps</em>',
    'app.desc': 'Full catalogue, order history, delivery tracking and quick reordering of your regular items — all in the Alero App for iOS and Android.',
    'app.ios.pre': 'Download on the',
    'app.ios.label': 'App Store',
    'app.android.pre': 'Get it on',
    'app.android.label': 'Google Play',
    'app.alt': 'Alero App on iPhone',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.nav': 'Navigation',
    'footer.download': 'Download app',
    'footer.hours.mon': 'Mon–Thu',
    'footer.hours.fri': 'Friday',
    'footer.copy': '© 2026 Alero Handels GmbH · All rights reserved',
    'footer.impressum': 'Imprint',
    'footer.privacy': 'Privacy Policy',
    'footer.agb': 'Terms & Conditions',

    // ── StickyBanner ──────────────────────────────────────────────────────
    'banner.prefix': 'Alero App:',
    'banner.message': 'The full range with up-to-date prices — order anytime.',
    'banner.cta': 'Open App →',
  },
} as const;

export type TranslationKey = keyof typeof translations.de;

export function t(lang: Lang, key: TranslationKey): string {
  return translations[lang][key] ?? translations.de[key] ?? key;
}

export function getLangFromPath(path: string): Lang {
  return path.startsWith('/en') ? 'en' : 'de';
}

export function getAlternatePath(currentPath: string, lang: Lang): string {
  if (lang === 'en') {
    // strip /en prefix to get DE path
    return currentPath.replace(/^\/en/, '') || '/';
  } else {
    // add /en prefix
    return '/en' + (currentPath === '/' ? '' : currentPath);
  }
}
