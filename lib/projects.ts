type ProjectContent = {
  title: string;
  client: string;
  tags: string[];
  challenge: string;
  solution: string;
  result: string;
};

export type Project = {
  slug: string;
  color: string;
  tr: ProjectContent;
  en: ProjectContent;
  de: ProjectContent;
};

export const projects: Project[] = [
  {
    slug: "perakende-el-terminali",
    color: "from-[#38bdf8] to-[#0ea5e9]",
    tr: {
      title: "Perakende Sektöründe Fiyat & Stok Sorgulama Uygulaması",
      client: "Bir perakende zinciri",
      tags: ["Android", "iOS", "ERP Entegrasyonu", "React Native"],
      challenge:
        "Mağaza personeli, ürün fiyat ve stok bilgisine ulaşmak için ayrı el terminali cihazlarına ya da merkezi sisteme bağımlıydı; bu da süreçleri yavaşlatıyor ve fazladan personel ihtiyacı doğuruyordu.",
      solution:
        "ERP sistemindeki fiyat ve stok verilerini gerçek zamanlı olarak Android ve iOS uyumlu el terminali ve akıllı telefon uygulamalarına entegre ettik. Personel, mağaza içinde herhangi bir cihazdan anında ürün bilgisine ulaşabiliyor.",
      result:
        "Süreçler belirgin şekilde hızlandı; manuel kontrol ihtiyacı ve buna bağlı personel ihtiyacı önemli ölçüde azaldı.",
    },
    en: {
      title: "Retail Price & Stock Lookup Application",
      client: "A retail chain",
      tags: ["Android", "iOS", "ERP Integration", "React Native"],
      challenge:
        "Store staff depended on separate handheld terminals or the central system to check product prices and stock, slowing down store operations and requiring extra staff.",
      solution:
        "We integrated the pricing and stock data from the ERP system in real time into Android and iOS handheld terminal and smartphone apps, letting staff look up product information instantly from any device on the shop floor.",
      result:
        "Store processes sped up significantly, and the need for manual checks — and the extra staff that required — dropped considerably.",
    },
    de: {
      title: "Preis- & Bestandsabfrage-App für den Einzelhandel",
      client: "Eine Einzelhandelskette",
      tags: ["Android", "iOS", "ERP-Integration", "React Native"],
      challenge:
        "Das Verkaufspersonal war auf separate Handheld-Terminals oder das zentrale System angewiesen, um Produktpreise und Bestände zu prüfen, was die Filialabläufe verlangsamte und zusätzliches Personal erforderte.",
      solution:
        "Wir haben die Preis- und Bestandsdaten aus dem ERP-System in Echtzeit in Android- und iOS-kompatible Handheld-Terminal- und Smartphone-Apps integriert, sodass das Personal Produktinformationen sofort von jedem Gerät in der Filiale abrufen kann.",
      result:
        "Die Filialabläufe wurden deutlich beschleunigt, und der Bedarf an manuellen Kontrollen — sowie das dafür nötige zusätzliche Personal — sank erheblich.",
    },
  },
  {
    slug: "kurumsal-erp-sistemi",
    color: "from-[#a78bfa] to-[#7c6fff]",
    tr: {
      title: "100-200 Çalışanlı Bir Firma İçin Uçtan Uca ERP Sistemi",
      client: "Orta ölçekli bir üretim/ticaret firması",
      tags: ["Web Uygulaması", "ERP", "Mobil Uyumlu"],
      challenge:
        "Firma; stok, muhasebe, üretim ve müşteri ilişkileri gibi kritik süreçlerini dağınık, birbirinden kopuk yöntemlerle yönetiyordu.",
      solution:
        "Web tabanlı ve mobil uyumlu, firmanın ihtiyaç duyduğu hemen her süreci (stok, muhasebe, üretim, CRM ve daha fazlası) tek çatı altında toplayan uçtan uca bir ERP sistemi geliştirdik.",
      result:
        "Web tabanlı ve mobil uyumlu yapısı sayesinde kullanımı çok kolaylaştı; ekip herhangi bir cihazdan, herhangi bir yerden sisteme erişebildi.",
    },
    en: {
      title: "End-to-End ERP System for a 100-200 Employee Company",
      client: "A mid-sized manufacturing/trading company",
      tags: ["Web Application", "ERP", "Mobile-Friendly"],
      challenge:
        "The company managed critical processes like inventory, accounting, production and customer relations through scattered, disconnected methods.",
      solution:
        "We built an end-to-end, web-based and mobile-friendly ERP system that brought together nearly every process the company needed — inventory, accounting, production, CRM and more — under one roof.",
      result:
        "Thanks to its web-based, mobile-friendly design, the system was easy to use, letting the team access it from any device, from anywhere.",
    },
    de: {
      title: "Durchgängiges ERP-System für ein Unternehmen mit 100-200 Mitarbeitern",
      client: "Ein mittelständisches Produktions-/Handelsunternehmen",
      tags: ["Webanwendung", "ERP", "Mobilfreundlich"],
      challenge:
        "Das Unternehmen verwaltete kritische Prozesse wie Lagerhaltung, Buchhaltung, Produktion und Kundenbeziehungen über verstreute, nicht verbundene Methoden.",
      solution:
        "Wir haben ein durchgängiges, webbasiertes und mobilfreundliches ERP-System entwickelt, das nahezu alle vom Unternehmen benötigten Prozesse — Lagerhaltung, Buchhaltung, Produktion, CRM und mehr — unter einem Dach vereint.",
      result:
        "Dank der webbasierten, mobilfreundlichen Gestaltung war das System einfach zu bedienen, und das Team konnte von jedem Gerät und von überall darauf zugreifen.",
    },
  },
  {
    slug: "goruntu-isleme-insan-haklari",
    color: "from-[#fb923c] to-[#ef4444]",
    tr: {
      title: "İnsan Hakları Amaçlı Görüntüden Yazı Tespiti ve Çeviri Projesi",
      client: "Kâr amacı gütmeyen bir insan hakları girişimi",
      tags: ["Python", "OpenCV", "Görüntü İşleme", "OCR"],
      challenge:
        "Kriz bölgelerinde çekilen gerçek fotoğraflardaki pankart ve yazılı materyaller standart olmayan yazı tipleriyle yazıldığı için, bu içeriklerin otomatik olarak okunup çevrilmesi zordu.",
      solution:
        "Python ve OpenCV kullanarak, gerçek fotoğraflardaki standart olmayan yazı tiplerini tespit edebilen bir görüntü işleme sistemi geliştirdik; tespit edilen Arapça metinler otomatik olarak çevrilerek insan hakları çalışmalarına destek sağlandı.",
      result:
        "Proje, kriz bölgelerindeki görsel içeriklerin hızlıca analiz edilip anlamlandırılmasına yardımcı oldu ve insan hakları savunuculuğu çalışmalarına teknik katkı sağladı.",
    },
    en: {
      title: "Text Detection & Translation from Images for a Human Rights Project",
      client: "A non-profit human rights initiative",
      tags: ["Python", "OpenCV", "Image Processing", "OCR"],
      challenge:
        "Banners and written material photographed in crisis regions used non-standard fonts, making it difficult to automatically read and translate the content.",
      solution:
        "Using Python and OpenCV, we built an image-processing system that could detect non-standard fonts in real photographs; the detected Arabic text was then automatically translated to support human rights research.",
      result:
        "The project helped analyze and make sense of visual material from crisis regions quickly, providing technical support to human rights advocacy work.",
    },
    de: {
      title: "Texterkennung & Übersetzung aus Bildern für ein Menschenrechtsprojekt",
      client: "Eine gemeinnützige Menschenrechtsinitiative",
      tags: ["Python", "OpenCV", "Bildverarbeitung", "OCR"],
      challenge:
        "Banner und schriftliches Material, die in Krisenregionen fotografiert wurden, verwendeten nicht standardmäßige Schriftarten, was das automatische Lesen und Übersetzen der Inhalte erschwerte.",
      solution:
        "Mit Python und OpenCV haben wir ein Bildverarbeitungssystem entwickelt, das nicht standardmäßige Schriftarten in echten Fotografien erkennen kann; die erkannten arabischen Texte wurden automatisch übersetzt, um die Menschenrechtsarbeit zu unterstützen.",
      result:
        "Das Projekt half dabei, visuelles Material aus Krisenregionen schnell zu analysieren und einzuordnen, und leistete einen technischen Beitrag zur Menschenrechtsarbeit.",
    },
  },
];
