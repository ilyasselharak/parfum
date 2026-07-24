import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Clean existing data
  await prisma.productNote.deleteMany();
  await prisma.productCollection.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.note.deleteMany();
  await prisma.category.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.media.deleteMany();

  // Create admin user
  const adminHash = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.create({
    data: {
      email: "admin@maison-parfum-maroc.com",
      passwordHash: adminHash,
      name: "Admin Maison Parfum",
      role: "ADMIN",
      newsletterSubscribed: false,
    },
  });
  console.log("Admin user created:", admin.email);

  // Create brands
  const brands = await Promise.all([
    prisma.brand.create({ data: { slug: "dior", name: "Dior", nameAr: "ديور", country: "France", isFeatured: true, sortOrder: 1 } }),
    prisma.brand.create({ data: { slug: "chanel", name: "Chanel", nameAr: "شانيل", country: "France", isFeatured: true, sortOrder: 2 } }),
    prisma.brand.create({ data: { slug: "tom-ford", name: "Tom Ford", nameAr: "توم فورد", country: "USA", isFeatured: true, sortOrder: 3 } }),
    prisma.brand.create({ data: { slug: "lattafa", name: "Lattafa", nameAr: "لطافة", country: "UAE", isFeatured: true, sortOrder: 4 } }),
    prisma.brand.create({ data: { slug: "maison-francis-kurkdjian", name: "Maison Francis Kurkdjian", nameAr: "ميزون فرانسيس كوركجيان", country: "France", isFeatured: true, sortOrder: 5 } }),
    prisma.brand.create({ data: { slug: "xerjoff", name: "Xerjoff", nameAr: "زيرجوف", country: "Italy", isFeatured: true, sortOrder: 6 } }),
    prisma.brand.create({ data: { slug: "creed", name: "Creed", nameAr: "كريد", country: "France", isFeatured: true, sortOrder: 7 } }),
    prisma.brand.create({ data: { slug: "montale", name: "Montale", nameAr: "مونتال", country: "France", isFeatured: true, sortOrder: 8 } }),
    prisma.brand.create({ data: { slug: "initio", name: "Initio", nameAr: "إينيتيو", country: "France", isFeatured: true, sortOrder: 9 } }),
    prisma.brand.create({ data: { slug: "mancera", name: "Mancera", nameAr: "مانسيرا", country: "France", isFeatured: true, sortOrder: 10 } }),
  ]);
  console.log(`${brands.length} brands created`);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { slug: "parfums-homme", name: "Parfums Homme", nameAr: "عطور رجالية", sortOrder: 1 } }),
    prisma.category.create({ data: { slug: "parfums-femme", name: "Parfums Femme", nameAr: "عطور نسائية", sortOrder: 2 } }),
    prisma.category.create({ data: { slug: "parfums-unisexe", name: "Parfums Unisexe", nameAr: "عطور للجنسين", sortOrder: 3 } }),
    prisma.category.create({ data: { slug: "parfums-arabes", name: "Parfums Arabes", nameAr: "عطور عربية", sortOrder: 4 } }),
    prisma.category.create({ data: { slug: "parfums-niche", name: "Parfums de Niche", nameAr: "عطور نيش", sortOrder: 5 } }),
  ]);
  console.log(`${categories.length} categories created`);

  // Create collections
  const collections = await Promise.all([
    prisma.collection.create({ data: { slug: "pour-lui", name: "Pour Lui", nameAr: "له", sortOrder: 1, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "pour-elle", name: "Pour Elle", nameAr: "لها", sortOrder: 2, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "unisexe", name: "Unisexe", nameAr: "للجنسين", sortOrder: 3, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "parfums-de-niche", name: "Parfums de Niche", nameAr: "عطور نيش", sortOrder: 4, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "luxe", name: "Luxe", nameAr: "فاخرة", sortOrder: 5, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "parfums-arabes", name: "Parfums Arabes", nameAr: "عطور عربية", sortOrder: 6, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "nouveautes", name: "Nouveautés", nameAr: "جديد", sortOrder: 7, isFeatured: true } }),
    prisma.collection.create({ data: { slug: "meilleures-ventes", name: "Meilleures Ventes", nameAr: "الأكثر مبيعاً", sortOrder: 8, isFeatured: true } }),
  ]);
  console.log(`${collections.length} collections created`);

  // Create notes
  const notes = await Promise.all([
    prisma.note.create({ data: { slug: "lavender", name: "Lavande", nameAr: "خزامى", color: "#9B8EC4", icon: "flower", sortOrder: 1 } }),
    prisma.note.create({ data: { slug: "spices", name: "Épices", nameAr: "توابل", color: "#DC143C", icon: "flame", sortOrder: 2 } }),
    prisma.note.create({ data: { slug: "amber", name: "Ambre", nameAr: "عنبر", color: "#FFBF00", icon: "sun", sortOrder: 3 } }),
    prisma.note.create({ data: { slug: "oud", name: "Oud", nameAr: "عود", color: "#5D3A1A", icon: "tree-pine", sortOrder: 4 } }),
    prisma.note.create({ data: { slug: "vanilla", name: "Vanille", nameAr: "فانيليا", color: "#F3E5AB", icon: "flower-2", sortOrder: 5 } }),
    prisma.note.create({ data: { slug: "rose", name: "Rose", nameAr: "ورد", color: "#FF69B4", icon: "flower", sortOrder: 6 } }),
    prisma.note.create({ data: { slug: "citrus", name: "Agrumes", nameAr: "حمضيات", color: "#FFA500", icon: "lemon", sortOrder: 7 } }),
    prisma.note.create({ data: { slug: "musk", name: "Musc", nameAr: "مسك", color: "#D3D3D3", icon: "cloud", sortOrder: 8 } }),
    prisma.note.create({ data: { slug: "woody", name: "Boisé", nameAr: "خشبي", color: "#8B4513", icon: "trees", sortOrder: 9 } }),
    prisma.note.create({ data: { slug: "floral", name: "Floral", nameAr: "زهري", color: "#DA70D6", icon: "flower-2", sortOrder: 10 } }),
  ]);
  console.log(`${notes.length} notes created`);

  // Sample products
  const products = [
    {
      slug: "dior-sauvage-elixir",
      name: "Dior Sauvage Elixir",
      nameAr: "ديور سوفاج إكسير",
      subtitle: "Eau de Parfum Intense",
      description: "Une fragrance puissante et envoûtante, alliant la fraîcheur de la lavande avec des notes profondes de bois et d'épices.",
      shortDescription: "Parfum intense pour homme",
      brandId: brands[0].id,
      gender: "MEN",
      concentration: "EDP",
      basePrice: 1450,
      compareAtPrice: 1650,
      quantity: 25,
      isBestseller: true,
      isFeatured: true,
      season: "WINTER",
      occasion: "EVENING",
      longevity: "VERY_LONG",
      projection: "HEAVY",
      averageRating: 4.8,
      reviewCount: 234,
      totalSold: 1890,
      variants: [
        { name: "60ml", nameAr: "60 مل", price: 1450, isDefault: true, quantity: 15, sortOrder: 1 },
        { name: "100ml", nameAr: "100 مل", price: 1950, quantity: 10, sortOrder: 2 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=1067&fit=crop", alt: "Dior Sauvage Elixir", position: 0, isPrimary: true },
        { url: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=1067&fit=crop", alt: "Dior Sauvage Elixir 2", position: 1 },
      ],
      categoryIds: [categories[0].id],
      collectionIds: [collections[0].id],
      noteIds: [
        { noteId: notes[0].id, type: "TOP" },
        { noteId: notes[1].id, type: "MIDDLE" },
        { noteId: notes[2].id, type: "BASE" },
      ],
    },
    {
      slug: "chanel-coco-mademoiselle",
      name: "Chanel Coco Mademoiselle",
      nameAr: "شانيل كوكو مادموزيل",
      subtitle: "Eau de Parfum",
      description: "Un parfum oriental frais, moderne et audacieux.",
      shortDescription: "Parfum oriental frais pour femme",
      brandId: brands[1].id,
      gender: "WOMEN",
      concentration: "EDP",
      basePrice: 1850,
      compareAtPrice: 2100,
      quantity: 28,
      isBestseller: true,
      isFeatured: true,
      season: "ALL_SEASON",
      occasion: "WORK",
      longevity: "LONG",
      projection: "MODERATE",
      averageRating: 4.7,
      reviewCount: 312,
      totalSold: 2340,
      variants: [
        { name: "50ml", nameAr: "50 مل", price: 1850, isDefault: true, quantity: 20, sortOrder: 1 },
        { name: "100ml", nameAr: "100 مل", price: 2450, quantity: 8, sortOrder: 2 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=800&h=1067&fit=crop", alt: "Chanel Coco Mademoiselle", position: 0, isPrimary: true },
      ],
      categoryIds: [categories[1].id],
      collectionIds: [collections[1].id],
      noteIds: [
        { noteId: notes[6].id, type: "TOP" },
        { noteId: notes[9].id, type: "MIDDLE" },
        { noteId: notes[8].id, type: "BASE" },
      ],
    },
    {
      slug: "tom-ford-oud-wood",
      name: "Tom Ford Oud Wood",
      nameAr: "توم فورد عود وود",
      subtitle: "Eau de Parfum",
      description: "Une fragrance rare et exotique qui mélange le bois d'oud avec des notes de rose, d'ambre et de vanille.",
      brandId: brands[2].id,
      gender: "UNISEX",
      concentration: "EDP",
      basePrice: 2100,
      compareAtPrice: 2400,
      quantity: 8,
      isFeatured: true,
      isLimited: true,
      season: "WINTER",
      occasion: "EVENING",
      longevity: "ETERNAL",
      projection: "STRONG",
      averageRating: 4.9,
      reviewCount: 156,
      totalSold: 890,
      variants: [
        { name: "50ml", nameAr: "50 مل", price: 2100, isDefault: true, quantity: 5, sortOrder: 1 },
        { name: "100ml", nameAr: "100 مل", price: 2800, quantity: 3, sortOrder: 2 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&h=1067&fit=crop", alt: "Tom Ford Oud Wood", position: 0, isPrimary: true },
      ],
      categoryIds: [categories[2].id],
      collectionIds: [collections[2].id, collections[3].id],
      noteIds: [
        { noteId: notes[8].id, type: "TOP" },
        { noteId: notes[1].id, type: "MIDDLE" },
        { noteId: notes[3].id, type: "BASE" },
      ],
    },
    {
      slug: "lattafa-khamrah",
      name: "Lattafa Khamrah",
      nameAr: "لطافة خمرة",
      subtitle: "Eau de Parfum",
      description: "Un parfum oriental gourmand qui combine des notes de fruits secs, de cannelle et de bois précieux.",
      brandId: brands[3].id,
      gender: "UNISEX",
      concentration: "EDP",
      basePrice: 350,
      quantity: 50,
      isBestseller: true,
      isNew: true,
      isFeatured: true,
      season: "WINTER",
      occasion: "SPECIAL",
      longevity: "VERY_LONG",
      projection: "STRONG",
      averageRating: 4.6,
      reviewCount: 567,
      totalSold: 4560,
      variants: [
        { name: "100ml", nameAr: "100 مل", price: 350, isDefault: true, quantity: 50, sortOrder: 1 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=1067&fit=crop", alt: "Lattafa Khamrah", position: 0, isPrimary: true },
      ],
      categoryIds: [categories[3].id],
      collectionIds: [collections[5].id, collections[6].id],
      noteIds: [
        { noteId: notes[1].id, type: "TOP" },
        { noteId: notes[8].id, type: "MIDDLE" },
        { noteId: notes[3].id, type: "BASE" },
      ],
    },
    {
      slug: "creed-aventus",
      name: "Creed Aventus",
      nameAr: "كريد أفنتوس",
      subtitle: "Eau de Parfum",
      description: "Le parfum du succès. Notes fruitées et boisées inspirées par la vie dramatique d'un empereur historique.",
      brandId: brands[6].id,
      gender: "MEN",
      concentration: "EDP",
      basePrice: 2400,
      compareAtPrice: 2700,
      quantity: 13,
      isBestseller: true,
      isFeatured: true,
      season: "ALL_SEASON",
      occasion: "WORK",
      longevity: "VERY_LONG",
      projection: "STRONG",
      averageRating: 4.8,
      reviewCount: 423,
      totalSold: 3120,
      variants: [
        { name: "50ml", nameAr: "50 مل", price: 2400, isDefault: true, quantity: 8, sortOrder: 1 },
        { name: "100ml", nameAr: "100 مل", price: 3200, quantity: 5, sortOrder: 2 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=800&h=1067&fit=crop", alt: "Creed Aventus", position: 0, isPrimary: true },
      ],
      categoryIds: [categories[0].id],
      collectionIds: [collections[0].id, collections[4].id],
      noteIds: [
        { noteId: notes[6].id, type: "TOP" },
        { noteId: notes[8].id, type: "MIDDLE" },
        { noteId: notes[3].id, type: "BASE" },
      ],
    },
    {
      slug: "montale-arabians-tonka",
      name: "Montale Arabians Tonka",
      nameAr: "مونتال أرابيانز تونكا",
      subtitle: "Eau de Parfum",
      description: "Un parfum oriental riche et sensuel qui mélange la fève de tonka, le oud et les notes florales.",
      brandId: brands[7].id,
      gender: "UNISEX",
      concentration: "EDP",
      basePrice: 1200,
      quantity: 15,
      isFeatured: true,
      season: "AUTUMN",
      occasion: "EVENING",
      longevity: "VERY_LONG",
      projection: "HEAVY",
      averageRating: 4.6,
      reviewCount: 198,
      totalSold: 1560,
      variants: [
        { name: "100ml", nameAr: "100 مل", price: 1200, isDefault: true, quantity: 15, sortOrder: 1 },
      ],
      images: [
        { url: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&h=1067&fit=crop", alt: "Montale Arabians Tonka", position: 0, isPrimary: true },
      ],
      categoryIds: [categories[3].id],
      collectionIds: [collections[5].id],
      noteIds: [
        { noteId: notes[4].id, type: "TOP" },
        { noteId: notes[5].id, type: "MIDDLE" },
        { noteId: notes[3].id, type: "BASE" },
      ],
    },
  ];

  for (const product of products) {
    const { categoryIds, collectionIds, noteIds, variants, images, ...productData } = product;

    const created = await prisma.product.create({
      data: {
        ...productData,
        publishedAt: new Date(),
        categories: {
          create: categoryIds.map((catId) => ({
            category: { connect: { id: catId } },
          })),
        },
        collections: {
          create: collectionIds.map((colId) => ({
            collection: { connect: { id: colId } },
          })),
        },
        variants: {
          createMany: { data: variants },
        },
        images: {
          createMany: { data: images },
        },
        notes: {
          create: noteIds.map((note) => ({
            note: { connect: { id: note.noteId } },
            type: note.type,
          })),
        },
      },
    });

    console.log(`Product created: ${created.name}`);
  }

  // Create a coupon
  await prisma.coupon.create({
    data: {
      code: "MPM10",
      name: "10% de réduction",
      description: "10% de réduction sur votre première commande",
      type: "PERCENTAGE",
      value: 10,
      minOrderAmount: 300,
      maxDiscount: 200,
      maxUses: 100,
      status: "ACTIVE",
    },
  });

  console.log("Coupon created: MPM10");
  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
