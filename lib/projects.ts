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
      tags: ["Android", "iOS", "ERP Entegrasyonu", "Capacitor"],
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
      tags: ["Android", "iOS", "ERP Integration", "Capacitor"],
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
      tags: ["Android", "iOS", "ERP-Integration", "Capacitor"],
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
      title: "Uçak Bakım Firması İçin Web Tabanlı ERP Sistemi",
      client: "Bir uçak bakım firması",
      tags: ["Web Uygulaması", "ERP", "Python / Flask", "Mobil Uyumlu"],
      challenge:
        "İş emirleri, uçuşa elverişlilik, stok ve faturalama gibi süreçlerin tek bir web tabanlı sistemde yönetilmesi gerekiyordu.",
      solution:
        "Bir ekip projesi olarak geliştirilen ERP sisteminde yer aldık. Sunucu kurulumundan VPS üzerinde yayına almaya kadar canlıya geçişin tamamını üstlendik; menü yapısını ve giriş sayfasını yeniden tasarladık, arayüzü mobil uyumlu hale getirdik.",
      result:
        "Sistem canlıya alındı; mobil uyumlu arayüzü sayesinde farklı cihazlardan kullanılabiliyor.",
    },
    en: {
      title: "Web-Based ERP System for an Aircraft Maintenance Company",
      client: "An aircraft maintenance company",
      tags: ["Web Application", "ERP", "Python / Flask", "Mobile-Friendly"],
      challenge:
        "Processes such as work orders, airworthiness, inventory and invoicing had to be managed in a single web-based system.",
      solution:
        "We were part of the team behind the ERP system. We handled the entire go-live, from server setup to deployment on a VPS, redesigned the navigation and login page, and made the layout responsive.",
      result:
        "The system went live, and its responsive layout makes it usable on different devices.",
    },
    de: {
      title: "Webbasiertes ERP-System für ein Flugzeugwartungsunternehmen",
      client: "Ein Flugzeugwartungsunternehmen",
      tags: ["Webanwendung", "ERP", "Python / Flask", "Mobilfreundlich"],
      challenge:
        "Prozesse wie Arbeitsaufträge, Lufttüchtigkeit, Lagerhaltung und Rechnungsstellung sollten in einem einzigen webbasierten System verwaltet werden.",
      solution:
        "Wir waren Teil des Teams hinter dem ERP-System. Wir haben den gesamten Go-live übernommen, von der Servereinrichtung bis zur Bereitstellung auf einem VPS, die Navigation und die Login-Seite neu gestaltet und das Layout responsiv gemacht.",
      result:
        "Das System ist live gegangen und lässt sich dank des responsiven Layouts auf verschiedenen Geräten nutzen.",
    },
  },
  {
    slug: "goruntu-isleme-insan-haklari",
    color: "from-[#fb923c] to-[#ef4444]",
    tr: {
      title: "İnsan Hakları Amaçlı Görüntüden Yazı Tespiti ve Çeviri Projesi",
      client: "Kâr amacı gütmeyen bir insan hakları girişimi",
      tags: ["OpenCV", "Görüntü İşleme", "OCR"],
      challenge:
        "Kriz bölgelerinde çekilen gerçek fotoğraflardaki pankart ve yazılı materyaller standart olmayan yazı tipleriyle yazıldığı için, bu içeriklerin otomatik olarak okunup çevrilmesi zordu.",
      solution:
        "OpenCV kullanarak, gerçek fotoğraflardaki standart olmayan yazı tiplerini tespit edebilen bir görüntü işleme sistemi geliştirdik; tespit edilen Arapça metinler otomatik olarak çevrilerek insan hakları çalışmalarına destek sağlandı.",
      result:
        "Proje, kriz bölgelerindeki görsel içeriklerin hızlıca analiz edilip anlamlandırılmasına yardımcı oldu ve insan hakları savunuculuğu çalışmalarına teknik katkı sağladı.",
    },
    en: {
      title: "Text Detection & Translation from Images for a Human Rights Project",
      client: "A non-profit human rights initiative",
      tags: ["OpenCV", "Image Processing", "OCR"],
      challenge:
        "Banners and written material photographed in crisis regions used non-standard fonts, making it difficult to automatically read and translate the content.",
      solution:
        "Using OpenCV, we built an image-processing system that could detect non-standard fonts in real photographs; the detected Arabic text was then automatically translated to support human rights research.",
      result:
        "The project helped analyze and make sense of visual material from crisis regions quickly, providing technical support to human rights advocacy work.",
    },
    de: {
      title: "Texterkennung & Übersetzung aus Bildern für ein Menschenrechtsprojekt",
      client: "Eine gemeinnützige Menschenrechtsinitiative",
      tags: ["OpenCV", "Bildverarbeitung", "OCR"],
      challenge:
        "Banner und schriftliches Material, die in Krisenregionen fotografiert wurden, verwendeten nicht standardmäßige Schriftarten, was das automatische Lesen und Übersetzen der Inhalte erschwerte.",
      solution:
        "Mit OpenCV haben wir ein Bildverarbeitungssystem entwickelt, das nicht standardmäßige Schriftarten in echten Fotografien erkennen kann; die erkannten arabischen Texte wurden automatisch übersetzt, um die Menschenrechtsarbeit zu unterstützen.",
      result:
        "Das Projekt half dabei, visuelles Material aus Krisenregionen schnell zu analysieren und einzuordnen, und leistete einen technischen Beitrag zur Menschenrechtsarbeit.",
    },
  },
];
