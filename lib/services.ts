type ServiceContent = {
  shortTitle: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  highlights: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  faq: { q: string; a: string }[];
};

export type Service = ServiceContent & {
  slug: string;
  slugEn: string;
  slugDe: string;
  color: string;
  en: ServiceContent;
  de: ServiceContent;
};

export const services: Service[] = [
  {
    slug: "web-sitesi-yapimi",
    slugEn: "web-development",
    slugDe: "webentwicklung",
    shortTitle: "Web Sitesi & Web Uygulaması",
    cardDescription:
      "Next.js ve React ile hızlı, mobil uyumlu ve SEO dostu kurumsal web siteleri ve web uygulamaları.",
    metaTitle: "Web Sitesi Yapımı & Web Tasarım",
    metaDescription:
      "Türkiye genelinde ve yurt dışında web sitesi yapımı ve web tasarım hizmeti. Next.js & React ile hızlı, mobil uyumlu, SEO dostu kurumsal web siteleri. Ücretsiz teklif için Veyron Soft.",
    keywords: [
      "web sitesi yapımı",
      "web tasarım",
      "kurumsal web sitesi",
      "web sitesi yaptırma",
      "web yazılım firması",
      "e-ticaret sitesi",
    ],
    h1: "Web Sitesi Yapımı & Web Tasarım",
    intro:
      "Veyron Soft olarak Türkiye genelinde ve yurt dışında kurumsal web sitesi, e-ticaret ve web uygulaması geliştiriyoruz. Next.js ve React altyapısıyla; Google'da üst sıralara çıkmanızı sağlayan, hızlı açılan, mobil uyumlu ve modern web siteleri tasarlıyoruz. Talepleriniz web sitesi çözümlerimizle hayat bulsun.",
    highlights: [
      { title: "Hızlı & Performanslı", desc: "Saniyeler değil milisaniyeler. Next.js ile optimize edilmiş, 90+ Lighthouse skorlu siteler." },
      { title: "SEO Dostu", desc: "Google'da bulunmanız için teknik SEO, hız ve yapısal veri en baştan kuruluyor." },
      { title: "Mobil Uyumlu", desc: "Telefon, tablet ve masaüstünde kusursuz görünen responsive tasarım." },
      { title: "Yönetilebilir", desc: "İçeriğinizi kolayca güncelleyebileceğiniz panel ve entegrasyonlar." },
    ],
    process: [
      { step: "01", title: "Keşif", desc: "İhtiyaçlarınızı ve hedeflerinizi dinliyor, kapsamı netleştiriyoruz." },
      { step: "02", title: "Tasarım", desc: "Markanıza özel, modern arayüz tasarımını birlikte onaylıyoruz." },
      { step: "03", title: "Geliştirme", desc: "Hızlı ve güvenli kodlama, düzenli güncellemelerle ilerliyoruz." },
      { step: "04", title: "Yayın & Destek", desc: "Siteyi yayına alıyor, SEO ve bakım desteği sağlıyoruz." },
    ],
    faq: [
      { q: "Web sitesi yaptırmak ne kadar sürer?", a: "Kurumsal tanıtım siteleri genellikle 1-3 hafta, e-ticaret ve web uygulamaları kapsamına göre 3-8 hafta arasında teslim edilir." },
      { q: "Web sitesi yaptırmak ne kadar tutar?", a: "Fiyat; sayfa sayısı, tasarım ve özelliklere göre değişir. Net bir teklif için iletişim formundan ücretsiz görüşme talep edebilirsiniz." },
      { q: "Sitem Google'da çıkacak mı?", a: "Evet. Tüm sitelerimizi teknik SEO, hız optimizasyonu ve yapısal veri ile teslim ediyoruz; Google Search Console kurulumunu da yapıyoruz." },
      { q: "Siteyi kendim güncelleyebilir miyim?", a: "Evet. İhtiyacınıza göre içerik yönetim paneli veya kolay düzenlenebilir yapı sunuyoruz." },
    ],
    color: "from-[#38bdf8] to-[#0ea5e9]",
    en: {
      shortTitle: "Website & Web App Development",
      cardDescription:
        "Fast, mobile-friendly and SEO-friendly corporate websites and web apps built with Next.js and React.",
      metaTitle: "Website Development & Web Design",
      metaDescription:
        "Website development and web design services across Turkey and internationally. Fast, mobile-friendly, SEO-friendly corporate websites built with Next.js & React. Get a free quote from Veyron Soft.",
      keywords: [
        "website development",
        "web design",
        "corporate website",
        "web app development",
        "software company Turkey",
        "e-commerce website",
      ],
      h1: "Website Development & Web Design",
      intro:
        "At Veyron Soft, we build corporate websites, e-commerce platforms and web apps for clients across Turkey and internationally. Using Next.js and React, we design fast-loading, mobile-friendly, modern websites that help you rank higher on Google. Every request meets its website solution.",
      highlights: [
        { title: "Fast & Performant", desc: "Milliseconds, not seconds. Sites optimized with Next.js, scoring 90+ on Lighthouse." },
        { title: "SEO-Friendly", desc: "Technical SEO, speed and structured data are built in from day one so you can be found on Google." },
        { title: "Mobile-Friendly", desc: "Responsive design that looks flawless on phone, tablet and desktop." },
        { title: "Manageable", desc: "Panels and integrations that let you update your content easily." },
      ],
      process: [
        { step: "01", title: "Discovery", desc: "We listen to your needs and goals and scope the project." },
        { step: "02", title: "Design", desc: "We design and approve a modern interface tailored to your brand together." },
        { step: "03", title: "Development", desc: "We build with fast, secure code and ship regular updates." },
        { step: "04", title: "Launch & Support", desc: "We launch the site and provide SEO and maintenance support." },
      ],
      faq: [
        { q: "How long does it take to build a website?", a: "Corporate presence sites typically take 1-3 weeks; e-commerce and web apps take 3-8 weeks depending on scope." },
        { q: "How much does a website cost?", a: "Pricing depends on the number of pages, design and features. Contact us for a free consultation and quote." },
        { q: "Will my site rank on Google?", a: "Yes. Every site we deliver includes technical SEO, speed optimization and structured data, plus Google Search Console setup." },
        { q: "Can I update the site myself?", a: "Yes. Depending on your needs, we provide a content management panel or an easily editable structure." },
      ],
    },
    de: {
      shortTitle: "Website- & Webanwendungsentwicklung",
      cardDescription:
        "Schnelle, mobilfreundliche und SEO-freundliche Unternehmenswebsites und Webanwendungen mit Next.js und React.",
      metaTitle: "Webentwicklung & Webdesign",
      metaDescription:
        "Webentwicklung und Webdesign für Kunden in der Türkei und international. Schnelle, mobilfreundliche, SEO-freundliche Unternehmenswebsites mit Next.js & React. Kostenloses Angebot von Veyron Soft.",
      keywords: [
        "Webentwicklung",
        "Webdesign",
        "Unternehmenswebsite",
        "Webanwendung entwickeln",
        "Softwarefirma Türkei",
        "E-Commerce-Website",
      ],
      h1: "Webentwicklung & Webdesign",
      intro:
        "Bei Veyron Soft entwickeln wir Unternehmenswebsites, E-Commerce-Plattformen und Webanwendungen für Kunden in der Türkei und international. Mit Next.js und React gestalten wir schnelle, mobilfreundliche, moderne Websites, die Ihnen helfen, bei Google besser gefunden zu werden. Jede Anfrage findet ihre Website-Lösung.",
      highlights: [
        { title: "Schnell & Performant", desc: "Millisekunden statt Sekunden. Mit Next.js optimierte Seiten mit 90+ Lighthouse-Score." },
        { title: "SEO-freundlich", desc: "Technisches SEO, Geschwindigkeit und strukturierte Daten werden von Anfang an eingebaut, damit Sie bei Google gefunden werden." },
        { title: "Mobilfreundlich", desc: "Responsives Design, das auf Smartphone, Tablet und Desktop einwandfrei aussieht." },
        { title: "Einfach zu verwalten", desc: "Panels und Integrationen, mit denen Sie Ihre Inhalte einfach aktualisieren können." },
      ],
      process: [
        { step: "01", title: "Analyse", desc: "Wir hören uns Ihre Anforderungen und Ziele an und definieren den Projektumfang." },
        { step: "02", title: "Design", desc: "Wir gestalten und stimmen gemeinsam eine moderne, markengerechte Oberfläche ab." },
        { step: "03", title: "Entwicklung", desc: "Wir entwickeln mit schnellem, sicherem Code und liefern regelmäßige Updates." },
        { step: "04", title: "Launch & Support", desc: "Wir bringen die Website online und bieten SEO- und Wartungssupport." },
      ],
      faq: [
        { q: "Wie lange dauert die Entwicklung einer Website?", a: "Unternehmens-Websites dauern in der Regel 1-3 Wochen; E-Commerce- und Webanwendungen 3-8 Wochen, je nach Umfang." },
        { q: "Was kostet eine Website?", a: "Der Preis hängt von der Seitenanzahl, dem Design und den Funktionen ab. Kontaktieren Sie uns für eine kostenlose Beratung und ein Angebot." },
        { q: "Wird meine Website bei Google gefunden?", a: "Ja. Jede von uns gelieferte Website enthält technisches SEO, Geschwindigkeitsoptimierung und strukturierte Daten sowie die Einrichtung der Google Search Console." },
        { q: "Kann ich die Website selbst aktualisieren?", a: "Ja. Je nach Bedarf bieten wir ein Content-Management-Panel oder eine leicht bearbeitbare Struktur." },
      ],
    },
  },
  {
    slug: "e-ticaret-yazilimi",
    slugEn: "ecommerce-development",
    slugDe: "e-commerce-entwicklung",
    shortTitle: "E-Ticaret Yazılımı",
    cardDescription:
      "Next.js altyapılı, hızlı ve güvenli e-ticaret siteleri; ödeme, kargo ve stok entegrasyonlarıyla satışa hazır.",
    metaTitle: "E-Ticaret Yazılımı & E-Ticaret Sitesi Yaptırma",
    metaDescription:
      "Türkiye genelinde ve yurt dışında e-ticaret sitesi yaptırma hizmeti. Next.js ile hızlı, güvenli e-ticaret yazılımı; ödeme, kargo ve stok entegrasyonu dahil. Ücretsiz teklif için Veyron Soft.",
    keywords: [
      "e ticaret sitesi yaptırma",
      "e ticaret yazılımı",
      "online mağaza kurma",
      "e ticaret sitesi kurma",
      "sanal mağaza yazılımı",
      "e ticaret altyapısı",
    ],
    h1: "E-Ticaret Yazılımı & E-Ticaret Sitesi Yaptırma",
    intro:
      "Veyron Soft olarak Next.js altyapısıyla hızlı, güvenli ve ölçeklenebilir e-ticaret siteleri geliştiriyoruz. Ödeme sistemleri, kargo entegrasyonları ve stok yönetimiyle satışa hazır bir online mağaza kuruyoruz. Talepleriniz e-ticaret çözümlerimizle hayat bulsun.",
    highlights: [
      { title: "Ödeme Entegrasyonu", desc: "iyzico, PayTR gibi güvenli ödeme altyapılarını sorunsuz entegre ediyoruz." },
      { title: "Stok & Kargo Yönetimi", desc: "Ürün, stok ve kargo takibini tek panelden yönetebileceğiniz sistemler kuruyoruz." },
      { title: "Hızlı & Güvenli Altyapı", desc: "Next.js ile yüksek trafiğe dayanıklı, hızlı açılan e-ticaret siteleri." },
      { title: "SEO Dostu Ürün Sayfaları", desc: "Google'da ürünlerinizin bulunmasını sağlayan teknik SEO ve yapısal veri." },
    ],
    process: [
      { step: "01", title: "Analiz", desc: "Ürün yelpazenizi, ödeme ve kargo ihtiyaçlarınızı birlikte belirliyoruz." },
      { step: "02", title: "Tasarım", desc: "Markanıza uygun, dönüşüm odaklı mağaza arayüzünü tasarlıyoruz." },
      { step: "03", title: "Geliştirme & Entegrasyon", desc: "Ödeme, kargo ve stok entegrasyonlarını geliştirip test ediyoruz." },
      { step: "04", title: "Yayın & Destek", desc: "Mağazanızı yayına alıyor, satış sonrası teknik destek sağlıyoruz." },
    ],
    faq: [
      { q: "E-ticaret sitesi yaptırmak ne kadar sürer?", a: "Kapsam ve entegrasyonlara göre değişir, genellikle 4-8 hafta arasında teslim ediyoruz." },
      { q: "Hangi ödeme sistemlerini entegre ediyorsunuz?", a: "iyzico, PayTR gibi yaygın Türkiye ödeme altyapılarının yanı sıra Stripe gibi uluslararası sistemleri de entegre edebiliyoruz." },
      { q: "Kargo entegrasyonu yapıyor musunuz?", a: "Evet, Yurtiçi Kargo, Aras Kargo gibi kargo firmalarıyla otomatik entegrasyon kuruyoruz." },
      { q: "Mevcut ürünlerimi siteye ben mi ekleyeceğim?", a: "Kolay kullanılabilir bir yönetim paneli sunuyoruz, isterseniz toplu ürün aktarımında da destek oluyoruz." },
    ],
    color: "from-[#fbbf24] to-[#f59e0b]",
    en: {
      shortTitle: "E-Commerce Development",
      cardDescription:
        "Fast, secure e-commerce sites built with Next.js, ready to sell with payment, shipping and inventory integrations.",
      metaTitle: "E-Commerce Development & Online Store Setup",
      metaDescription:
        "E-commerce website development services across Turkey and internationally. Fast, secure e-commerce software built with Next.js, including payment, shipping and inventory integration. Get a free quote from Veyron Soft.",
      keywords: [
        "e-commerce development",
        "online store development",
        "e-commerce website",
        "e-commerce software",
        "e-commerce platform",
        "online store setup",
      ],
      h1: "E-Commerce Development & Online Store Setup",
      intro:
        "At Veyron Soft, we build fast, secure and scalable e-commerce sites with Next.js. We set up online stores ready to sell, complete with payment systems, shipping integrations and inventory management. Every request meets its e-commerce solution.",
      highlights: [
        { title: "Payment Integration", desc: "We seamlessly integrate secure payment providers like iyzico, PayTR and Stripe." },
        { title: "Inventory & Shipping Management", desc: "We build systems that let you manage products, stock and shipping from a single panel." },
        { title: "Fast & Secure Infrastructure", desc: "Fast-loading e-commerce sites built with Next.js that handle high traffic." },
        { title: "SEO-Friendly Product Pages", desc: "Technical SEO and structured data that help customers find your products on Google." },
      ],
      process: [
        { step: "01", title: "Analysis", desc: "We define your product range, payment and shipping needs together." },
        { step: "02", title: "Design", desc: "We design a conversion-focused store interface tailored to your brand." },
        { step: "03", title: "Development & Integration", desc: "We build and test payment, shipping and inventory integrations." },
        { step: "04", title: "Launch & Support", desc: "We launch your store and provide post-sale technical support." },
      ],
      faq: [
        { q: "How long does it take to build an e-commerce site?", a: "It depends on scope and integrations; we typically deliver within 4-8 weeks." },
        { q: "Which payment systems do you integrate?", a: "Common Turkish providers like iyzico and PayTR, as well as international systems like Stripe." },
        { q: "Do you handle shipping integrations?", a: "Yes, we set up automatic integrations with shipping carriers such as Yurtiçi Kargo and Aras Kargo." },
        { q: "Do I add my own products to the store?", a: "We provide an easy-to-use admin panel, and can also help with bulk product imports if needed." },
      ],
    },
    de: {
      shortTitle: "E-Commerce-Entwicklung",
      cardDescription:
        "Schnelle, sichere E-Commerce-Websites mit Next.js, verkaufsbereit mit Zahlungs-, Versand- und Lagerintegrationen.",
      metaTitle: "E-Commerce-Entwicklung & Onlineshop erstellen",
      metaDescription:
        "E-Commerce-Website-Entwicklung für Kunden in der Türkei und international. Schnelle, sichere E-Commerce-Software mit Next.js, inklusive Zahlungs-, Versand- und Lagerintegration. Kostenloses Angebot von Veyron Soft.",
      keywords: [
        "E-Commerce-Entwicklung",
        "Onlineshop erstellen",
        "E-Commerce-Website",
        "Onlineshop-Software",
        "E-Commerce-Plattform",
        "Onlineshop einrichten",
      ],
      h1: "E-Commerce-Entwicklung & Onlineshop erstellen",
      intro:
        "Bei Veyron Soft entwickeln wir schnelle, sichere und skalierbare E-Commerce-Websites mit Next.js. Wir richten verkaufsbereite Onlineshops ein, komplett mit Zahlungssystemen, Versandintegrationen und Lagerverwaltung. Jede Anfrage findet ihre E-Commerce-Lösung.",
      highlights: [
        { title: "Zahlungsintegration", desc: "Wir integrieren sichere Zahlungsanbieter wie iyzico, PayTR und Stripe nahtlos." },
        { title: "Lager- & Versandverwaltung", desc: "Wir bauen Systeme, mit denen Sie Produkte, Lagerbestand und Versand über ein einziges Panel verwalten können." },
        { title: "Schnelle & sichere Infrastruktur", desc: "Schnell ladende E-Commerce-Websites mit Next.js, die hohen Traffic bewältigen." },
        { title: "SEO-freundliche Produktseiten", desc: "Technisches SEO und strukturierte Daten, damit Kunden Ihre Produkte bei Google finden." },
      ],
      process: [
        { step: "01", title: "Analyse", desc: "Wir definieren gemeinsam Ihr Produktsortiment sowie Zahlungs- und Versandanforderungen." },
        { step: "02", title: "Design", desc: "Wir gestalten eine konversionsorientierte Shop-Oberfläche passend zu Ihrer Marke." },
        { step: "03", title: "Entwicklung & Integration", desc: "Wir entwickeln und testen Zahlungs-, Versand- und Lagerintegrationen." },
        { step: "04", title: "Launch & Support", desc: "Wir starten Ihren Shop und bieten technischen Support nach dem Verkauf." },
      ],
      faq: [
        { q: "Wie lange dauert die Entwicklung einer E-Commerce-Website?", a: "Das hängt vom Umfang und den Integrationen ab; wir liefern in der Regel innerhalb von 4-8 Wochen." },
        { q: "Welche Zahlungssysteme integrieren Sie?", a: "Gängige türkische Anbieter wie iyzico und PayTR sowie internationale Systeme wie Stripe." },
        { q: "Übernehmen Sie Versandintegrationen?", a: "Ja, wir richten automatische Integrationen mit Versanddienstleistern wie Yurtiçi Kargo und Aras Kargo ein." },
        { q: "Füge ich meine Produkte selbst hinzu?", a: "Wir bieten ein benutzerfreundliches Admin-Panel und unterstützen bei Bedarf auch bei Massen-Produktimporten." },
      ],
    },
  },
  {
    slug: "mobil-uygulama-gelistirme",
    slugEn: "mobile-app-development",
    slugDe: "mobile-app-entwicklung",
    shortTitle: "iOS & Android Mobil Uygulama",
    cardDescription:
      "Swift, Kotlin ve React Native ile App Store ve Google Play'e hazır native mobil uygulamalar.",
    metaTitle: "Mobil Uygulama Yaptırma | iOS & Android",
    metaDescription:
      "Türkiye genelinde ve yurt dışında mobil uygulama yaptırma hizmeti. iOS ve Android için Swift, Kotlin ve React Native ile native uygulama geliştirme. App Store & Google Play yayını dahil — Veyron Soft.",
    keywords: [
      "mobil uygulama yaptırma",
      "mobil uygulama geliştirme",
      "ios uygulama geliştirme",
      "android uygulama geliştirme",
      "mobil uygulama firması",
      "uygulama yaptırma fiyatları",
    ],
    h1: "Mobil Uygulama Yaptırma — iOS & Android",
    intro:
      "Türkiye genelinde ve yurt dışında iOS ve Android için native mobil uygulama geliştiriyoruz. Swift, Kotlin ve React Native ile akıcı, hızlı ve kullanıcı dostu uygulamalar üretiyor; App Store ve Google Play yayın süreçlerini sizin için yönetiyoruz. Talepleriniz mobil uygulamalarımızla hayat bulsun.",
    highlights: [
      { title: "Native Performans", desc: "Swift ve Kotlin ile platformun tüm gücünü kullanan akıcı uygulamalar." },
      { title: "Tek Kod, İki Platform", desc: "Uygun projelerde React Native ile hem iOS hem Android için tek geliştirme." },
      { title: "Mağaza Yayını", desc: "App Store ve Google Play başvuru, yayın ve güncelleme süreçleri dahil." },
      { title: "Entegrasyon", desc: "Push bildirim, ödeme, harita, Firebase ve API entegrasyonları." },
    ],
    process: [
      { step: "01", title: "İstek & Kapsam", desc: "Ne istediğinizi, hedef kitleyi ve özellikleri planlıyoruz." },
      { step: "02", title: "UI/UX Tasarım", desc: "Kullanıcı akışları ve arayüz tasarımını oluşturuyoruz." },
      { step: "03", title: "Geliştirme & Test", desc: "Uygulamayı geliştirip gerçek cihazlarda test ediyoruz." },
      { step: "04", title: "Yayın & Bakım", desc: "Mağazalarda yayınlıyor, güncelleme ve bakım desteği veriyoruz." },
    ],
    faq: [
      { q: "Mobil uygulama yaptırmak ne kadar sürer?", a: "Basit uygulamalar 4-6 hafta, orta ölçekli projeler 2-4 ay arasında değişir. Kapsam netleştikçe net süre veririz." },
      { q: "Hem iOS hem Android için mi geliştiriyorsunuz?", a: "Evet. Projeye göre native (Swift/Kotlin) veya React Native ile her iki platforma da geliştirme yapıyoruz." },
      { q: "Uygulamayı App Store ve Google Play'e siz mi yüklüyorsunuz?", a: "Evet, mağaza hesabı kurulumundan yayına ve güncellemelere kadar tüm süreci yönetiyoruz." },
      { q: "Mobil uygulama yaptırma fiyatları nedir?", a: "Fiyat; özellik sayısı, platform ve entegrasyonlara göre belirlenir. Ücretsiz keşif görüşmesi için bize ulaşın." },
    ],
    color: "from-[#a78bfa] to-[#7c6fff]",
    en: {
      shortTitle: "iOS & Android Mobile App Development",
      cardDescription:
        "Native mobile apps ready for the App Store and Google Play, built with Swift, Kotlin and React Native.",
      metaTitle: "Mobile App Development | iOS & Android",
      metaDescription:
        "Mobile app development services across Turkey and internationally. Native iOS and Android apps built with Swift, Kotlin and React Native. App Store & Google Play publishing included — Veyron Soft.",
      keywords: [
        "mobile app development",
        "ios app development",
        "android app development",
        "mobile app company Turkey",
        "react native development",
        "app development cost",
      ],
      h1: "Mobile App Development — iOS & Android",
      intro:
        "We build native mobile apps for iOS and Android for clients across Turkey and internationally. Using Swift, Kotlin and React Native, we craft smooth, fast, user-friendly apps and manage the App Store and Google Play publishing process for you. Every request meets its mobile app.",
      highlights: [
        { title: "Native Performance", desc: "Smooth apps that use the full power of the platform, built with Swift and Kotlin." },
        { title: "One Codebase, Two Platforms", desc: "For suitable projects, a single React Native codebase covers both iOS and Android." },
        { title: "Store Publishing", desc: "Includes App Store and Google Play submission, release and update processes." },
        { title: "Integrations", desc: "Push notifications, payments, maps, Firebase and API integrations." },
      ],
      process: [
        { step: "01", title: "Requirements & Scope", desc: "We plan what you want, your target audience and the features." },
        { step: "02", title: "UI/UX Design", desc: "We design the user flows and interface." },
        { step: "03", title: "Development & Testing", desc: "We build the app and test it on real devices." },
        { step: "04", title: "Release & Maintenance", desc: "We publish to the stores and provide updates and maintenance." },
      ],
      faq: [
        { q: "How long does it take to build a mobile app?", a: "Simple apps take 4-6 weeks; medium-scale projects take 2-4 months. We give an exact timeline once the scope is clear." },
        { q: "Do you build for both iOS and Android?", a: "Yes. Depending on the project, we develop natively (Swift/Kotlin) or with React Native for both platforms." },
        { q: "Do you handle App Store and Google Play submission?", a: "Yes, we manage the entire process from store account setup to release and updates." },
        { q: "What does mobile app development cost?", a: "Pricing depends on feature count, platform and integrations. Contact us for a free discovery call." },
      ],
    },
    de: {
      shortTitle: "iOS- & Android-App-Entwicklung",
      cardDescription:
        "Native mobile Apps für den App Store und Google Play, entwickelt mit Swift, Kotlin und React Native.",
      metaTitle: "Mobile-App-Entwicklung | iOS & Android",
      metaDescription:
        "Mobile-App-Entwicklung für Kunden in der Türkei und international. Native iOS- und Android-Apps mit Swift, Kotlin und React Native. Inklusive App Store & Google Play Veröffentlichung — Veyron Soft.",
      keywords: [
        "Mobile-App-Entwicklung",
        "iOS-App entwickeln",
        "Android-App entwickeln",
        "App-Entwicklungsfirma Türkei",
        "React-Native-Entwicklung",
        "App-Entwicklungskosten",
      ],
      h1: "Mobile-App-Entwicklung — iOS & Android",
      intro:
        "Wir entwickeln native mobile Apps für iOS und Android für Kunden in der Türkei und international. Mit Swift, Kotlin und React Native erstellen wir flüssige, schnelle und nutzerfreundliche Apps und übernehmen für Sie den gesamten App Store- und Google Play-Veröffentlichungsprozess. Jede Anfrage findet ihre mobile App.",
      highlights: [
        { title: "Native Performance", desc: "Flüssige Apps, die mit Swift und Kotlin die volle Leistung der Plattform nutzen." },
        { title: "Eine Codebasis, zwei Plattformen", desc: "Für geeignete Projekte deckt eine einzige React-Native-Codebasis sowohl iOS als auch Android ab." },
        { title: "Store-Veröffentlichung", desc: "Inklusive App Store- und Google Play-Einreichung, Veröffentlichung und Update-Prozessen." },
        { title: "Integrationen", desc: "Push-Benachrichtigungen, Zahlungen, Karten, Firebase- und API-Integrationen." },
      ],
      process: [
        { step: "01", title: "Anforderungen & Umfang", desc: "Wir planen, was Sie wollen, Ihre Zielgruppe und die Funktionen." },
        { step: "02", title: "UI/UX-Design", desc: "Wir gestalten die Nutzerabläufe und die Oberfläche." },
        { step: "03", title: "Entwicklung & Test", desc: "Wir entwickeln die App und testen sie auf echten Geräten." },
        { step: "04", title: "Veröffentlichung & Wartung", desc: "Wir veröffentlichen in den Stores und bieten Updates und Wartung." },
      ],
      faq: [
        { q: "Wie lange dauert die Entwicklung einer mobilen App?", a: "Einfache Apps dauern 4-6 Wochen; mittelgroße Projekte 2-4 Monate. Sobald der Umfang klar ist, geben wir einen genauen Zeitplan an." },
        { q: "Entwickeln Sie für iOS und Android?", a: "Ja. Je nach Projekt entwickeln wir nativ (Swift/Kotlin) oder mit React Native für beide Plattformen." },
        { q: "Übernehmen Sie die App Store- und Google Play-Einreichung?", a: "Ja, wir übernehmen den gesamten Prozess von der Store-Konto-Einrichtung bis zur Veröffentlichung und den Updates." },
        { q: "Was kostet die Entwicklung einer mobilen App?", a: "Der Preis hängt von der Anzahl der Funktionen, der Plattform und den Integrationen ab. Kontaktieren Sie uns für ein kostenloses Erstgespräch." },
      ],
    },
  },
  {
    slug: "gomulu-yazilim",
    slugEn: "embedded-software",
    slugDe: "embedded-software",
    shortTitle: "Gömülü Sistem & FPGA Yazılımı",
    cardDescription:
      "FPGA tabanlı gömülü sistem tasarımı ve donanım-yazılım entegrasyon çözümleri.",
    metaTitle: "FPGA & Gömülü Sistem Yazılım Geliştirme",
    metaDescription:
      "2+ yıllık FPGA deneyimiyle VHDL/Verilog donanım-yazılım entegrasyonu. Prototipten üretime uçtan uca çözüm. Ücretsiz teklif alın.",
    keywords: [
      "gömülü sistem",
      "fpga geliştirme",
      "vhdl verilog",
      "gömülü yazılım",
      "donanım yazılımı",
    ],
    h1: "Gömülü Sistem & FPGA Yazılımı",
    intro:
      "FPGA tabanlı gömülü sistem tasarımı üzerine 2+ yıllık deneyimle, donanımınıza özel yazılım çözümleri geliştiriyorum. Talepleriniz gömülü sistem çözümlerimizle hayat bulsun.",
    highlights: [
      { title: "FPGA Tasarımı", desc: "VHDL/Verilog ile paralel işlem gerektiren, yüksek performanslı donanım çözümleri." },
      { title: "Donanım-Yazılım Entegrasyonu", desc: "Donanımınızla uyumlu, güvenilir gömülü yazılım geliştiriyorum." },
      { title: "Prototipten Çalışan Sisteme", desc: "Fikir aşamasından çalışan prototipe kadar süreci birlikte yönetiyoruz." },
      { title: "Doğrudan İletişim", desc: "Projenin her aşamasında doğrudan benimle iletişim kurar, düzenli güncelleme alırsınız." },
    ],
    process: [
      { step: "01", title: "Analiz", desc: "Donanımınızı ve gereksinimlerinizi inceleyip fizibilite çıkarıyoruz." },
      { step: "02", title: "Tasarım", desc: "Donanım-yazılım mimarisini birlikte belirliyoruz." },
      { step: "03", title: "Geliştirme & Test", desc: "Gömülü yazılımı geliştirip test ediyoruz." },
      { step: "04", title: "Devreye Alma", desc: "Kurulum, devreye alma ve teknik destek sağlıyorum." },
    ],
    faq: [
      { q: "Gömülü sistemlerde ne kadar deneyiminiz var?", a: "FPGA tabanlı gömülü sistem tasarımında 2+ yıllık deneyime sahibim, VHDL/Verilog ile donanım-yazılım entegrasyon projeleri geliştiriyorum." },
      { q: "Hangi teknolojilerle çalışıyorsunuz?", a: "Öncelikle FPGA (VHDL/Verilog) üzerine yoğunlaşıyorum, projenin ihtiyacına göre mikrodenetleyici tabanlı çözümleri de değerlendirebiliyoruz." },
      { q: "Mevcut donanımıma yazılım çözümü ekleyebilir misiniz?", a: "Evet. Mevcut donanımınızı inceleyip projenize uygun gömülü yazılım çözümü geliştirebilirim." },
      { q: "Bursa dışından da proje alıyor musunuz?", a: "Evet, Bursa merkezliyim ancak Türkiye genelinde ve yurt dışında uzaktan projelere de destek verebiliyorum." },
    ],
    color: "from-[#fb923c] to-[#ef4444]",
    en: {
      shortTitle: "Embedded Systems & FPGA Development",
      cardDescription:
        "FPGA-based embedded system design and hardware-software integration solutions.",
      metaTitle: "Embedded Systems & FPGA Development",
      metaDescription:
        "FPGA-based embedded systems development service. Hardware-software integration with VHDL/Verilog. Get a free quote from Veyron Soft.",
      keywords: [
        "embedded systems",
        "fpga development",
        "vhdl verilog",
        "embedded software",
        "hardware software",
      ],
      h1: "Embedded Systems & FPGA Development",
      intro:
        "With 2+ years of experience in FPGA-based embedded system design, I build software solutions tailored to your hardware. Every request meets its embedded systems solution.",
      highlights: [
        { title: "FPGA Design", desc: "High-performance, parallel-processing hardware solutions built with VHDL/Verilog." },
        { title: "Hardware-Software Integration", desc: "Reliable embedded software built to work seamlessly with your hardware." },
        { title: "Prototype to Working System", desc: "I manage the process together with you, from idea to working prototype." },
        { title: "Direct Communication", desc: "You work directly with me at every stage, with regular updates." },
      ],
      process: [
        { step: "01", title: "Analysis", desc: "We review your hardware and requirements and produce a feasibility study." },
        { step: "02", title: "Design", desc: "We define the hardware-software architecture together." },
        { step: "03", title: "Development & Testing", desc: "I develop the embedded software and test it." },
        { step: "04", title: "Commissioning", desc: "I provide installation, commissioning and technical support." },
      ],
      faq: [
        { q: "How much experience do you have with embedded systems?", a: "I have 2+ years of experience in FPGA-based embedded system design, building hardware-software integration projects with VHDL/Verilog." },
        { q: "Which technologies do you work with?", a: "I focus mainly on FPGA (VHDL/Verilog), and depending on the project we can also consider microcontroller-based solutions." },
        { q: "Can you add a software solution to my existing hardware?", a: "Yes. I can review your existing hardware and develop an embedded software solution suited to your project." },
        { q: "Do you take projects outside Bursa?", a: "Yes, I'm based in Bursa but support remote projects across Turkey and internationally." },
      ],
    },
    de: {
      shortTitle: "Embedded Systeme & FPGA-Entwicklung",
      cardDescription:
        "FPGA-basiertes Embedded-System-Design und Hardware-Software-Integrationslösungen.",
      metaTitle: "Embedded Systeme & FPGA-Entwicklung",
      metaDescription:
        "FPGA-basierte Embedded-Systeme-Entwicklung. Hardware-Software-Integration mit VHDL/Verilog. Kostenloses Angebot von Veyron Soft.",
      keywords: [
        "Embedded Systeme",
        "FPGA-Entwicklung",
        "VHDL Verilog",
        "Embedded Software",
        "Hardware Software",
      ],
      h1: "Embedded Systeme & FPGA-Entwicklung",
      intro:
        "Mit über 2 Jahren Erfahrung im FPGA-basierten Embedded-System-Design entwickle ich Softwarelösungen, die genau auf Ihre Hardware zugeschnitten sind. Jede Anfrage findet ihre Embedded-Lösung.",
      highlights: [
        { title: "FPGA-Design", desc: "Hochleistungslösungen mit paralleler Verarbeitung, entwickelt mit VHDL/Verilog." },
        { title: "Hardware-Software-Integration", desc: "Zuverlässige Embedded Software, die nahtlos mit Ihrer Hardware zusammenarbeitet." },
        { title: "Vom Prototyp zum funktionierenden System", desc: "Ich begleite den Prozess gemeinsam mit Ihnen, von der Idee bis zum funktionierenden Prototyp." },
        { title: "Direkte Kommunikation", desc: "Sie arbeiten in jeder Phase direkt mit mir zusammen und erhalten regelmäßige Updates." },
      ],
      process: [
        { step: "01", title: "Analyse", desc: "Wir prüfen Ihre Hardware und Anforderungen und erstellen eine Machbarkeitsstudie." },
        { step: "02", title: "Design", desc: "Wir definieren gemeinsam die Hardware-Software-Architektur." },
        { step: "03", title: "Entwicklung & Test", desc: "Ich entwickle die Embedded Software und teste sie." },
        { step: "04", title: "Inbetriebnahme", desc: "Ich übernehme Installation, Inbetriebnahme und technischen Support." },
      ],
      faq: [
        { q: "Wie viel Erfahrung haben Sie mit Embedded-Systemen?", a: "Ich habe über 2 Jahre Erfahrung im FPGA-basierten Embedded-System-Design und entwickle Hardware-Software-Integrationsprojekte mit VHDL/Verilog." },
        { q: "Mit welchen Technologien arbeiten Sie?", a: "Ich konzentriere mich hauptsächlich auf FPGA (VHDL/Verilog); je nach Projekt können wir auch mikrocontrollerbasierte Lösungen in Betracht ziehen." },
        { q: "Können Sie eine Softwarelösung zu meiner bestehenden Hardware hinzufügen?", a: "Ja. Ich kann Ihre bestehende Hardware prüfen und eine passende Embedded-Software-Lösung für Ihr Projekt entwickeln." },
        { q: "Nehmen Sie auch Projekte außerhalb von Bursa an?", a: "Ja, ich bin in Bursa ansässig, unterstütze aber auch Remote-Projekte in der gesamten Türkei und international." },
      ],
    },
  },
  {
    slug: "yapay-zeka-entegrasyonlari",
    slugEn: "ai-integration",
    slugDe: "ki-integration",
    shortTitle: "Yapay Zeka Entegrasyonları",
    cardDescription:
      "OpenAI ve Claude gibi yapay zeka modelleriyle chatbot, otomasyon ve RAG sistemleri entegrasyonu.",
    metaTitle: "Yapay Zeka Entegrasyonu Hizmeti",
    metaDescription:
      "İşletmenize özel yapay zeka entegrasyonu: chatbot geliştirme, iş süreci otomasyonu ve RAG sistemleri. OpenAI ve Claude API entegrasyonları. Veyron Soft'tan ücretsiz teklif alın.",
    keywords: [
      "yapay zeka entegrasyonu",
      "chatbot geliştirme",
      "openai entegrasyonu",
      "claude api",
      "rag sistemi",
      "iş süreci otomasyonu",
    ],
    h1: "Yapay Zeka Entegrasyonları",
    intro:
      "İşletmenizin süreçlerine OpenAI, Claude gibi güncel yapay zeka modellerini entegre ediyorum. Chatbot geliştirme, tekrarlayan iş süreçlerinin otomasyonu ve kendi verilerinizle çalışan RAG (Retrieval-Augmented Generation) sistemleri kuruyorum. Talepleriniz yapay zeka çözümlerimizle hayat bulsun.",
    highlights: [
      { title: "Chatbot Geliştirme", desc: "Web sitenize veya uygulamanıza entegre, müşterilerinizle doğal dilde konuşan chatbotlar." },
      { title: "İş Süreci Otomasyonu", desc: "Tekrarlayan görevleri yapay zeka destekli script ve entegrasyonlarla otomatikleştiriyorum." },
      { title: "RAG Sistemleri", desc: "Kendi doküman ve verilerinizle çalışan, doğru ve güncel cevaplar veren yapay zeka sistemleri." },
      { title: "API Entegrasyonu", desc: "OpenAI, Claude ve diğer modellerin API'lerini mevcut sistemlerinize sorunsuz bağlıyorum." },
    ],
    process: [
      { step: "01", title: "İhtiyaç Analizi", desc: "Hangi süreçte yapay zekanın fayda sağlayacağını birlikte belirliyoruz." },
      { step: "02", title: "Çözüm Tasarımı", desc: "Uygun model ve mimariyi (chatbot, RAG, otomasyon) seçiyoruz." },
      { step: "03", title: "Geliştirme & Test", desc: "Entegrasyonu geliştirip gerçek verilerle test ediyoruz." },
      { step: "04", title: "Devreye Alma & Destek", desc: "Sistemi yayına alıyor, ihtiyaç halinde güncelliyorum." },
    ],
    faq: [
      { q: "Hangi yapay zeka modelleriyle çalışıyorsunuz?", a: "Başta OpenAI (GPT) ve Anthropic Claude olmak üzere güncel büyük dil modelleriyle entegrasyon geliştiriyorum." },
      { q: "Kendi verilerimizle çalışan bir sistem kurabilir misiniz?", a: "Evet. RAG (Retrieval-Augmented Generation) mimarisiyle, sadece sizin doküman ve verilerinize dayanan, güncel ve doğru cevaplar veren sistemler geliştiriyorum." },
      { q: "Mevcut sitemize veya yazılımımıza entegrasyon yapabilir misiniz?", a: "Evet. Mevcut web sitesi, mobil uygulama veya iç sistemlerinize API üzerinden yapay zeka entegrasyonu sağlıyorum." },
      { q: "Yapay zeka entegrasyonu ne kadar sürer?", a: "Basit bir chatbot entegrasyonu birkaç haftada, RAG veya çok adımlı otomasyon sistemleri kapsamına göre daha uzun sürebilir. Net süre için ihtiyacınızı konuşalım." },
    ],
    color: "from-[#34d399] to-[#10b981]",
    en: {
      shortTitle: "AI Integrations",
      cardDescription:
        "Chatbot, automation and RAG system integrations with AI models like OpenAI and Claude.",
      metaTitle: "AI Integration Services",
      metaDescription:
        "Custom AI integration for your business: chatbot development, workflow automation and RAG systems. OpenAI and Claude API integrations. Get a free quote from Veyron Soft.",
      keywords: [
        "ai integration",
        "chatbot development",
        "openai integration",
        "claude api",
        "rag system",
        "workflow automation",
      ],
      h1: "AI Integrations",
      intro:
        "I integrate modern AI models like OpenAI and Claude into your business processes. I build chatbots, automate repetitive workflows, and set up RAG (Retrieval-Augmented Generation) systems that work with your own data. Every request meets its AI solution.",
      highlights: [
        { title: "Chatbot Development", desc: "Chatbots integrated into your website or app that talk naturally with your customers." },
        { title: "Workflow Automation", desc: "I automate repetitive tasks with AI-powered scripts and integrations." },
        { title: "RAG Systems", desc: "AI systems that answer accurately and up to date using your own documents and data." },
        { title: "API Integration", desc: "I connect OpenAI, Claude and other model APIs seamlessly to your existing systems." },
      ],
      process: [
        { step: "01", title: "Needs Analysis", desc: "We identify together where AI can add the most value." },
        { step: "02", title: "Solution Design", desc: "We choose the right model and architecture (chatbot, RAG, automation)." },
        { step: "03", title: "Development & Testing", desc: "We build the integration and test it with real data." },
        { step: "04", title: "Launch & Support", desc: "We deploy the system and update it as needed." },
      ],
      faq: [
        { q: "Which AI models do you work with?", a: "I build integrations mainly with OpenAI (GPT) and Anthropic Claude, along with other current large language models." },
        { q: "Can you build a system that works with our own data?", a: "Yes. Using a RAG (Retrieval-Augmented Generation) architecture, I build systems that answer accurately based solely on your own documents and data." },
        { q: "Can you integrate with our existing website or software?", a: "Yes. I connect AI capabilities to your existing website, mobile app or internal systems via API." },
        { q: "How long does an AI integration take?", a: "A simple chatbot integration can take a few weeks; RAG or multi-step automation systems take longer depending on scope. Let's discuss your specific needs for an exact timeline." },
      ],
    },
    de: {
      shortTitle: "KI-Integrationen",
      cardDescription:
        "Chatbot-, Automatisierungs- und RAG-System-Integrationen mit KI-Modellen wie OpenAI und Claude.",
      metaTitle: "KI-Integrationsdienstleistungen",
      metaDescription:
        "Maßgeschneiderte KI-Integration für Ihr Unternehmen: Chatbot-Entwicklung, Prozessautomatisierung und RAG-Systeme. OpenAI- und Claude-API-Integrationen. Kostenloses Angebot von Veyron Soft.",
      keywords: [
        "KI-Integration",
        "Chatbot-Entwicklung",
        "OpenAI-Integration",
        "Claude API",
        "RAG-System",
        "Prozessautomatisierung",
      ],
      h1: "KI-Integrationen",
      intro:
        "Ich integriere moderne KI-Modelle wie OpenAI und Claude in Ihre Geschäftsprozesse. Ich entwickle Chatbots, automatisiere wiederkehrende Arbeitsabläufe und baue RAG-Systeme (Retrieval-Augmented Generation), die mit Ihren eigenen Daten arbeiten. Jede Anfrage findet ihre KI-Lösung.",
      highlights: [
        { title: "Chatbot-Entwicklung", desc: "In Ihre Website oder App integrierte Chatbots, die natürlich mit Ihren Kunden kommunizieren." },
        { title: "Prozessautomatisierung", desc: "Ich automatisiere wiederkehrende Aufgaben mit KI-gestützten Skripten und Integrationen." },
        { title: "RAG-Systeme", desc: "KI-Systeme, die anhand Ihrer eigenen Dokumente und Daten präzise und aktuelle Antworten liefern." },
        { title: "API-Integration", desc: "Ich verbinde OpenAI-, Claude- und andere Modell-APIs nahtlos mit Ihren bestehenden Systemen." },
      ],
      process: [
        { step: "01", title: "Bedarfsanalyse", desc: "Wir bestimmen gemeinsam, wo KI den größten Mehrwert bietet." },
        { step: "02", title: "Lösungsdesign", desc: "Wir wählen das passende Modell und die Architektur (Chatbot, RAG, Automatisierung)." },
        { step: "03", title: "Entwicklung & Test", desc: "Wir entwickeln die Integration und testen sie mit echten Daten." },
        { step: "04", title: "Launch & Support", desc: "Wir bringen das System live und aktualisieren es bei Bedarf." },
      ],
      faq: [
        { q: "Mit welchen KI-Modellen arbeiten Sie?", a: "Ich entwickle Integrationen hauptsächlich mit OpenAI (GPT) und Anthropic Claude sowie weiteren aktuellen großen Sprachmodellen." },
        { q: "Können Sie ein System bauen, das mit unseren eigenen Daten arbeitet?", a: "Ja. Mit einer RAG-Architektur (Retrieval-Augmented Generation) entwickle ich Systeme, die ausschließlich auf Basis Ihrer eigenen Dokumente und Daten präzise antworten." },
        { q: "Können Sie in unsere bestehende Website oder Software integrieren?", a: "Ja. Ich verbinde KI-Funktionen per API mit Ihrer bestehenden Website, mobilen App oder internen Systemen." },
        { q: "Wie lange dauert eine KI-Integration?", a: "Eine einfache Chatbot-Integration kann wenige Wochen dauern; RAG- oder mehrstufige Automatisierungssysteme dauern je nach Umfang länger. Lassen Sie uns Ihren Bedarf besprechen, um einen genauen Zeitplan zu erhalten." },
      ],
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceByEnSlug(slugEn: string) {
  return services.find((s) => s.slugEn === slugEn);
}

export function getServiceByDeSlug(slugDe: string) {
  return services.find((s) => s.slugDe === slugDe);
}
