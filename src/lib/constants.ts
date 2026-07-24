export const GENDERS = {
  MEN: { label: "Homme", labelAr: "رجالي", icon: "♂" },
  WOMEN: { label: "Femme", labelAr: "نسائي", icon: "♀" },
  UNISEX: { label: "Unisexe", labelAr: "للجنسين", icon: "⚥" },
} as const;

export const CONCENTRATIONS = {
  PARFUM: { label: "Parfum", labelAr: "عطر", concentration: "20-40%" },
  EDP: { label: "Eau de Parfum", labelAr: "ماء عطر", concentration: "15-20%" },
  EDT: { label: "Eau de Toilette", labelAr: "ماء تواليت", concentration: "5-15%" },
  EDC: { label: "Eau de Cologne", labelAr: "ماء كولونيا", concentration: "2-5%" },
  EDF: { label: "Eau Fraîche", labelAr: "ماء منعش", concentration: "1-3%" },
  EXTRAIT: { label: "Extrait de Parfum", labelAr: "خلاصة العطر", concentration: "30-40%" },
  AFTER_SHAVE: { label: "After Shave", labelAr: "بعد الحلاقة", concentration: "1-3%" },
  BODY_SPRAY: { label: "Body Spray", labelAr: "بخاخ الجسم", concentration: "1-3%" },
} as const;

export const SEASONS = {
  SPRING: { label: "Printemps", labelAr: "ربيع", icon: "🌸" },
  SUMMER: { label: "Été", labelAr: "صيف", icon: "☀️" },
  AUTUMN: { label: "Automne", labelAr: "خريف", icon: "🍂" },
  WINTER: { label: "Hiver", labelAr: "شتاء", icon: "❄️" },
  ALL_SEASON: { label: "Toutes saisons", labelAr: "كل المواسم", icon: "🌤️" },
} as const;

export const OCCASIONS = {
  DAILY: { label: "Quotidien", labelAr: "يومي" },
  WORK: { label: "Travail", labelAr: "عمل" },
  EVENING: { label: "Soirée", labelAr: "سهرة" },
  SPECIAL: { label: "Occasion spéciale", labelAr: "مناسبة خاصة" },
  NIGHT_OUT: { label: "Sortie", labelAr: "خروجة" },
  DATE: { label: "Rendez-vous", labelAr: "موعد" },
  FORMAL: { label: "Formel", labelAr: "رسمي" },
  CASUAL: { label: "Décontracté", labelAr: "غير رسمي" },
} as const;

export const LONGEVITY = {
  POOR: { label: "Faible", labelAr: "ضعيف", duration: "< 2h", rating: 1 },
  MODERATE: { label: "Modérée", labelAr: "متوسط", duration: "2-4h", rating: 2 },
  LONG: { label: "Longue", labelAr: "طويل", duration: "4-8h", rating: 3 },
  VERY_LONG: { label: "Très longue", labelAr: "طويل جداً", duration: "8-12h", rating: 4 },
  ETERNAL: { label: "Éternelle", labelAr: "أبدي", duration: "> 12h", rating: 5 },
} as const;

export const PROJECTION = {
  INTIMATE: { label: "Intime", labelAr: "حميم", distance: "Peau", rating: 1 },
  MODERATE: { label: "Modérée", labelAr: "متوسط", distance: "30-60cm", rating: 2 },
  STRONG: { label: "Forte", labelAr: "قوي", distance: "1-2m", rating: 3 },
  HEAVY: { label: "Très forte", labelAr: "قوي جداً", distance: "2-3m", rating: 4 },
  MONSTER: { label: "Monstre", labelAr: "هائل", distance: "Remplit la pièce", rating: 5 },
} as const;

export const FRAGRANCE_NOTES = [
  { id: "vanilla", name: "Vanille", nameAr: "فانيليا", color: "#F3E5AB", icon: "flower-2" },
  { id: "oud", name: "Oud", nameAr: "عود", color: "#5D3A1A", icon: "tree-pine" },
  { id: "rose", name: "Rose", nameAr: "ورد", color: "#FF69B4", icon: "flower" },
  { id: "amber", name: "Ambre", nameAr: "عنبر", color: "#FFBF00", icon: "sun" },
  { id: "woody", name: "Boisé", nameAr: "خشبي", color: "#8B4513", icon: "trees" },
  { id: "fresh", name: "Frais", nameAr: "منعش", color: "#87CEEB", icon: "wind" },
  { id: "marine", name: "Marin", nameAr: "بحري", color: "#1E90FF", icon: "waves" },
  { id: "leather", name: "Cuir", nameAr: "جلد", color: "#704214", icon: "layers" },
  { id: "citrus", name: "Agrumes", nameAr: "حمضيات", color: "#FFA500", icon: "lemon" },
  { id: "floral", name: "Floral", nameAr: "زهري", color: "#DA70D6", icon: "flower-2" },
  { id: "spicy", name: "Épicé", nameAr: "توابل", color: "#DC143C", icon: "flame" },
  { id: "musky", name: "Musqué", nameAr: "مسك", color: "#D3D3D3", icon: "cloud" },
  { id: "gourmand", name: "Gourmand", nameAr: "حلو", color: "#FFD700", icon: "cake" },
  { id: "fruity", name: "Fruité", nameAr: "فواكه", color: "#FF6347", icon: "apple" },
  { id: "green", name: "Vert", nameAr: "أخضر", color: "#228B22", icon: "leaf" },
  { id: "powdery", name: "Poudré", nameAr: "بودرة", color: "#FFF8DC", icon: "sparkles" },
] as const;

export const BRANDS = [
  { id: "dior", name: "Dior", slug: "dior", country: "France", isFeatured: true },
  { id: "chanel", name: "Chanel", slug: "chanel", country: "France", isFeatured: true },
  { id: "ysl", name: "Yves Saint Laurent", slug: "yves-saint-laurent", country: "France", isFeatured: true },
  { id: "armani", name: "Giorgio Armani", slug: "giorgio-armani", country: "Italy", isFeatured: true },
  { id: "tom-ford", name: "Tom Ford", slug: "tom-ford", country: "USA", isFeatured: true },
  { id: "lattafa", name: "Lattafa", slug: "lattafa", country: "UAE", isFeatured: true },
  { id: "mfk", name: "Maison Francis Kurkdjian", slug: "maison-francis-kurkdjian", country: "France", isFeatured: true },
  { id: "xerjoff", name: "Xerjoff", slug: "xerjoff", country: "Italy", isFeatured: true },
  { id: "creed", name: "Creed", slug: "creed", country: "France", isFeatured: true },
  { id: "montale", name: "Montale", slug: "montale", country: "France", isFeatured: true },
  { id: "initio", name: "Initio Parfums Privés", slug: "initio", country: "France", isFeatured: true },
  { id: "mancera", name: "Mancera", slug: "mancera", country: "France", isFeatured: true },
  { id: "afnan", name: "Afnan", slug: "afnan", country: "UAE", isFeatured: false },
  { id: "swiss-arabian", name: "Swiss Arabian", slug: "swiss-arabian", country: "UAE", isFeatured: true },
  { id: "jpg", name: "Jean Paul Gaultier", slug: "jean-paul-gaultier", country: "France", isFeatured: true },
  { id: "versace", name: "Versace", slug: "versace", country: "Italy", isFeatured: true },
  { id: "prada", name: "Prada", slug: "prada", country: "Italy", isFeatured: true },
  { id: "gucci", name: "Gucci", slug: "gucci", country: "Italy", isFeatured: true },
  { id: "valentino", name: "Valentino", slug: "valentino", country: "Italy", isFeatured: true },
  { id: "rabanne", name: "Paco Rabanne", slug: "paco-rabanne", country: "Spain", isFeatured: true },
  { id: "byredo", name: "Byredo", slug: "byredo", country: "Sweden", isFeatured: true },
  { id: "le-labo", name: "Le Labo", slug: "le-labo", country: "USA", isFeatured: true },
  { id: "diptyque", name: "Diptyque", slug: "diptyque", country: "France", isFeatured: true },
  { id: "maison-margiela", name: "Maison Margiela", slug: "maison-margiela", country: "France", isFeatured: true },
  { id: "nasomatto", name: "Nasomatto", slug: "nasomatto", country: "Netherlands", isFeatured: false },
  { id: "amouage", name: "Amouage", slug: "amouage", country: "Oman", isFeatured: true },
  { id: "clive-christian", name: "Clive Christian", slug: "clive-christian", country: "UK", isFeatured: false },
  { id: "roja", name: "Roja Parfums", slug: "roja-parfums", country: "UK", isFeatured: false },
  { id: "bond-no-9", name: "Bond No. 9", slug: "bond-no-9", country: "USA", isFeatured: false },
  { id: "kilian", name: "Kilian", slug: "kilian", country: "France", isFeatured: true },
] as const;

export const COLLECTIONS = [
  { id: "for-him", name: "Pour Lui", nameAr: "له", slug: "pour-lui", description: "Parfums masculins sélectionnés", image: "/images/collections/for-him.jpg" },
  { id: "for-her", name: "Pour Elle", nameAr: "لها", slug: "pour-elle", description: "Parfums féminins exquis", image: "/images/collections/for-her.jpg" },
  { id: "unisex", name: "Unisexe", nameAr: "للجنسين", slug: "unisexe", description: "Parfums pour tous", image: "/images/collections/unisex.jpg" },
  { id: "niche", name: "Parfums de Niche", nameAr: "عطور نيش", slug: "parfums-de-niche", description: "Créations exclusives", image: "/images/collections/niche.jpg" },
  { id: "luxury", name: "Luxe", nameAr: "فاخرة", slug: "luxe", description: "Le meilleur de la parfumerie", image: "/images/collections/luxury.jpg" },
  { id: "arabic", name: "Parfums Arabes", nameAr: "عطور عربية", slug: "parfums-arabes", description: "Traditions orientales", image: "/images/collections/arabic.jpg" },
  { id: "new", name: "Nouveautés", nameAr: "جديد", slug: "nouveautes", description: "Les dernières arrivées", image: "/images/collections/new.jpg" },
  { id: "bestseller", name: "Meilleures Ventes", nameAr: "الأكثر مبيعاً", slug: "meilleures-ventes", description: "Les plus populaires", image: "/images/collections/bestseller.jpg" },
] as const;

export const PAYMENT_METHODS = {
  CMI_CARD: { label: "Carte Bancaire (CMI)", labelAr: "بطاقة بنكية (CMI)", icon: "credit-card" },
  CASH_ON_DELIVERY: { label: "Paiement à la Livraison", labelAr: "الدفع عند الاستلام", icon: "banknote" },
  PAYPAL: { label: "PayPal", labelAr: "باي بال", icon: "wallet" },
  BANK_TRANSFER: { label: "Virement Bancaire", labelAr: "تحويل بنكي", icon: "landmark" },
  WALLET: { label: "Portefeuille Électronique", labelAr: "محفظة إلكترونية", icon: "smartphone" },
} as const;

export const SHIPPING_METHODS = {
  STANDARD: { label: "Livraison Standard", labelAr: "توصيل عادي", price: 30, minDays: 2, maxDays: 5 },
  EXPRESS: { label: "Livraison Express", labelAr: "توصيل سريع", price: 60, minDays: 1, maxDays: 2 },
  SAME_DAY: { label: "Livraison Same-Day", labelAr: "توصيل اليوم", price: 100, minDays: 0, maxDays: 0 },
  FREE: { label: "Livraison Gratuite", labelAr: "توصيل مجاني", price: 0, minDays: 3, maxDays: 7 },
} as const;

export const ORDER_STATUSES = {
  PENDING: { label: "En attente", labelAr: "قيد الانتظار", color: "#D4AF37", icon: "clock" },
  PROCESSING: { label: "En traitement", labelAr: "قيد المعالجة", color: "#5B8FA8", icon: "package" },
  SHIPPED: { label: "Expédié", labelAr: "تم الشحن", color: "#2D6A4F", icon: "truck" },
  DELIVERED: { label: "Livré", labelAr: "تم التوصيل", color: "#2D6A4F", icon: "check-circle" },
  CANCELLED: { label: "Annulé", labelAr: "ملغي", color: "#C0392B", icon: "x-circle" },
  REFUNDED: { label: "Remboursé", labelAr: "مسترد", color: "#8B4513", icon: "rotate-ccw" },
  RETURNED: { label: "Retourné", labelAr: "مرتجع", color: "#C0392B", icon: "arrow-left" },
} as const;

export const PAYMENT_STATUSES = {
  PENDING: { label: "En attente", labelAr: "قيد الانتظار", color: "#D4AF37" },
  PAID: { label: "Payé", labelAr: "مدفوع", color: "#2D6A4F" },
  FAILED: { label: "Échoué", labelAr: "فشل", color: "#C0392B" },
  REFUNDED: { label: "Remboursé", labelAr: "مسترد", color: "#8B4513" },
  PARTIALLY_REFUNDED: { label: "Partiellement remboursé", labelAr: "مسترد جزئياً", color: "#8B4513" },
} as const;

export const CURRENCY_SYMBOLS = {
  MAD: "MAD",
  USD: "$",
  EUR: "€",
  GBP: "£",
} as const;

export const SITE_CONFIG = {
  name: "nmirapureparfume",
  tagline: "L'Art du Parfum au Maroc",
  taglineAr: "فن العطر في المغرب",
  description: "Découvrez la plus belle sélection de parfums originaux au Maroc. Dior, Chanel, Tom Ford, Lattafa et plus de 100 marques de luxe.",
  descriptionAr: "اكتشف أجمل تشكيلة من العطور الأصلية في المغرب. ديور، شانيل، توم فورد، لطافة وأكثر من 100 علامة تجارية فاخرة.",
  url: "https://nmirapureparfume.com",
  logo: "/images/logo.png",
  email: "contact@maison-parfum-maroc.com",
  phones: ["+212 649-675513", "+212 613-281322"],
  address: "Ouezzane, Maroc",
  social: {
    instagram: "https://instagram.com/maisonparfummaroc",
    facebook: "https://facebook.com/maisonparfummaroc",
    tiktok: "https://tiktok.com/@maisonparfummaroc",
    youtube: "https://youtube.com/maisonparfummaroc",
  },
  hours: {
    monday: "9:00 - 21:00",
    tuesday: "9:00 - 21:00",
    wednesday: "9:00 - 21:00",
    thursday: "9:00 - 21:00",
    friday: "9:00 - 21:00",
    saturday: "10:00 - 20:00",
    sunday: "Fermé",
  },
} as const;

export const NAVIGATION = {
  main: [
    { label: "Accueil", labelAr: "الرئيسية", href: "/" },
    { label: "Collections", labelAr: "تشكيلات", href: "/collections", children: COLLECTIONS.map(c => ({
      label: c.name,
      labelAr: c.nameAr,
      href: `/collections/${c.slug}`,
    })) },
    { label: "Marques", labelAr: "علامات تجارية", href: "/marques" },
    { label: "À propos", labelAr: "من نحن", href: "/a-propos" },
    { label: "Contact", labelAr: "اتصل بنا", href: "/contact" },
  ],
  footer: {
    shop: [
      { label: "Nouveautés", labelAr: "جديد", href: "/collections/nouveautes" },
      { label: "Meilleures ventes", labelAr: "الأكثر مبيعاً", href: "/collections/meilleures-ventes" },
      { label: "Parfums de niche", labelAr: "عطور نيش", href: "/collections/parfums-de-niche" },
    ],
    company: [
      { label: "À propos", labelAr: "من نحن", href: "/a-propos" },
      { label: "Contact", labelAr: "اتصل بنا", href: "/contact" },
      { label: "Livraison", labelAr: "التوصيل", href: "/livraison" },
      { label: "Conditions", labelAr: "الشروط", href: "/conditions" },
    ],
    legal: [
      { label: "Conditions d'utilisation", labelAr: "شروط الاستخدام", href: "/conditions" },
      { label: "Confidentialité", labelAr: "الخصوصية", href: "/confidentialite" },
    ],
  },
} as const;
