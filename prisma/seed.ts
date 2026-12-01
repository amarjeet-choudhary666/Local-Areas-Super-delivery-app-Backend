import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/config/database";
import { env } from "../src/config/env";

const imageUrl = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=720&q=82`;

const categories = [
  { name: "Fresh food", slug: "fresh-food", description: "Fresh produce and everyday essentials", imageUrl: imageUrl("photo-1576045057995-568f588f82fb"), displayOrder: 1 },
  { name: "Dairy", slug: "dairy", description: "Milk, cheese, eggs, and dairy products", imageUrl: imageUrl("photo-1563636619-e9143da7973b"), displayOrder: 2 },
  { name: "Bakery", slug: "bakery", description: "Fresh breads and bakery items", imageUrl: imageUrl("photo-1509440159596-0249088772ff"), displayOrder: 3 },
  { name: "Household", slug: "household", description: "Home and cleaning essentials", imageUrl: imageUrl("photo-1585421514284-efb74c2b69ba"), displayOrder: 4 },
  { name: "Beverages", slug: "beverages", description: "Drinks for every day", imageUrl: imageUrl("photo-1559056199-641a0ac8b55e"), displayOrder: 5 },
];

const products = [
  ["Himalayan Apples", "himalayan-apples", "fresh-food", 18000, 21000, "1 kg"],
  ["Green Apples", "green-apples", "fresh-food", 22000, null, "1 kg"],
  ["Bananas", "bananas", "fresh-food", 6000, null, "6 pcs"],
  ["Oranges", "oranges", "fresh-food", 9000, 11000, "1 kg"],
  ["Potatoes", "potatoes", "fresh-food", 4000, null, "1 kg"],
  ["Tomatoes", "tomatoes", "fresh-food", 5500, null, "1 kg"],
  ["Fresh Spinach", "fresh-spinach", "fresh-food", 3500, null, "1 bunch"],
  ["Carrots", "carrots", "fresh-food", 5000, null, "500 g"],
  ["Farm Fresh Eggs", "farm-fresh-eggs", "dairy", 9600, null, "Pack of 6"],
  ["Whole Milk", "whole-milk", "dairy", 6800, null, "1 L"],
  ["Paneer", "paneer", "dairy", 12500, 14000, "200 g"],
  ["Butter", "butter", "dairy", 6200, null, "100 g"],
  ["Cheddar Cheese", "cheddar-cheese", "dairy", 14500, null, "200 g"],
  ["Plain Yogurt", "plain-yogurt", "dairy", 5500, null, "400 g"],
  ["Whole Wheat Bread", "whole-wheat-bread", "bakery", 5800, null, "400 g"],
  ["Multigrain Bread", "multigrain-bread", "bakery", 7200, null, "400 g"],
  ["Butter Croissants", "butter-croissants", "bakery", 8500, null, "Pack of 2"],
  ["Chocolate Muffins", "chocolate-muffins", "bakery", 9000, 10500, "Pack of 2"],
  ["Burger Buns", "burger-buns", "bakery", 4500, null, "Pack of 4"],
  ["Dishwashing Liquid", "dishwashing-liquid", "household", 11500, null, "500 ml"],
  ["Laundry Detergent", "laundry-detergent", "household", 24500, 28000, "1 kg"],
  ["Multipurpose Cleaner", "multipurpose-cleaner", "household", 13500, null, "500 ml"],
  ["Paper Towels", "paper-towels", "household", 16000, null, "Pack of 2"],
  ["Garbage Bags", "garbage-bags", "household", 8500, null, "Pack of 30"],
  ["Bottled Water", "bottled-water", "beverages", 2500, null, "1 L"],
  ["Apple Juice", "apple-juice", "beverages", 9500, null, "1 L"],
  ["Orange Juice", "orange-juice", "beverages", 9900, 11500, "1 L"],
  ["Green Tea", "green-tea", "beverages", 14500, null, "Pack of 25"],
  ["Ground Coffee", "ground-coffee", "beverages", 22000, null, "250 g"],
  ["Lemon Soda", "lemon-soda", "beverages", 4500, null, "750 ml"],
  ["Red Lentils", "red-lentils", "fresh-food", 9800, null, "1 kg"],
  ["Basmati Rice", "basmati-rice", "fresh-food", 18500, 21000, "1 kg"],
] as const;

type ProductSlug = (typeof products)[number][1];
const productImages: Record<ProductSlug, string> = {
  "himalayan-apples": imageUrl("photo-1560806887-1e4cd0b6cbd6"),
  "green-apples": imageUrl("photo-1568702846914-96b305d2aaeb"),
  bananas: imageUrl("photo-1571771894821-ce9b6c11b08e"),
  oranges: imageUrl("photo-1547514701-42782101795e"),
  potatoes: imageUrl("photo-1518977676601-b53f82aba655"),
  tomatoes: imageUrl("photo-1546094096-0df4bcaaa337"),
  "fresh-spinach": imageUrl("photo-1576045057995-568f588f82fb"),
  carrots: imageUrl("photo-1598170845058-32b9d6a5da37"),
  "farm-fresh-eggs": imageUrl("photo-1518569656558-1f25e69d93d7"),
  "whole-milk": imageUrl("photo-1563636619-e9143da7973b"),
  paneer: imageUrl("photo-1486297678162-eb2a19b0a32d"),
  butter: imageUrl("photo-1589985270826-4b7bb135bc9d"),
  "cheddar-cheese": imageUrl("photo-1486297678162-eb2a19b0a32d"),
  "plain-yogurt": imageUrl("photo-1488477181946-6428a0291777"),
  "whole-wheat-bread": imageUrl("photo-1509440159596-0249088772ff"),
  "multigrain-bread": imageUrl("photo-1598373182133-52452f7691ef"),
  "butter-croissants": imageUrl("photo-1555507036-ab1f4038808a"),
  "chocolate-muffins": imageUrl("photo-1607958996333-41aef7caefaa"),
  "burger-buns": imageUrl("photo-1632552544552-3ca612a328ac"),
  "dishwashing-liquid": imageUrl("photo-1585421514284-efb74c2b69ba"),
  "laundry-detergent": imageUrl("photo-1583947215259-38e31be8751f"),
  "multipurpose-cleaner": imageUrl("photo-1585421514284-efb74c2b69ba"),
  "paper-towels": imageUrl("photo-1583947215259-38e31be8751f"),
  "garbage-bags": imageUrl("photo-1611830696076-462acd8aa9e9"),
  "bottled-water": imageUrl("photo-1560023907-5f339617ea30"),
  "apple-juice": imageUrl("photo-1600271886742-f049cd451bba"),
  "orange-juice": imageUrl("photo-1547514701-42782101795e"),
  "green-tea": imageUrl("photo-1556679343-c7306c1976bc"),
  "ground-coffee": imageUrl("photo-1559056199-641a0ac8b55e"),
  "lemon-soda": imageUrl("photo-1544145945-f90425340c7e"),
  "red-lentils": imageUrl("photo-1515543237350-b3eea1ec8082"),
  "basmati-rice": imageUrl("photo-1586201375761-83865001e31c"),
};

async function seedCatalog() {
  const categoryBySlug = new Map<string, string>();
  for (const category of categories) {
    const saved = await prisma.category.upsert({
      where: { slug: category.slug },
      create: category,
      update: category,
    });
    categoryBySlug.set(saved.slug, saved.id);
  }

  for (const [name, slug, categorySlug, pricePaise, originalPricePaise, unit] of products) {
    const categoryId = categoryBySlug.get(categorySlug);
    if (!categoryId) throw new Error(`Missing seeded category '${categorySlug}'`);
    const productImageUrl = productImages[slug];
    const product = await prisma.product.upsert({
      where: { slug },
      create: {
        name, slug, categoryId, pricePaise, originalPricePaise,
        description: `${name}, selected for Super Delivery customers in Leh.`,
        unit, isAvailable: true, isFeatured: ["himalayan-apples", "farm-fresh-eggs", "whole-wheat-bread"].includes(slug),
        imageUrl: productImageUrl,
      },
      update: {
        name, categoryId, pricePaise, originalPricePaise,
        description: `${name}, selected for Super Delivery customers in Leh.`,
        unit, isAvailable: true, imageUrl: productImageUrl,
      },
    });
    await prisma.inventory.upsert({
      where: { productId: product.id },
      create: { productId: product.id, quantity: 30, reservedQuantity: 0, lowStockThreshold: 5 },
      update: {},
    });
  }
}

async function seedDemoUsers() {
  if (env.NODE_ENV === "production" || !env.DEMO_MODE) return;
  const passwordHash = await bcrypt.hash("SuperDelivery123!", 12);
  const accounts = [
    { name: "Demo Customer", email: "customer@superdelivery.demo", phone: "+919400000001", role: "CUSTOMER" as const },
    { name: "Demo Admin", email: "admin@superdelivery.demo", phone: "+919400000002", role: "ADMIN" as const },
    ...Array.from({ length: 5 }, (_, index) => ({
      name: `Demo Rider ${index + 1}`,
      email: index === 0 ? "rider@superdelivery.demo" : `rider${index + 1}@superdelivery.demo`,
      phone: `+91940000000${index + 3}`,
      role: "RIDER" as const,
    })),
  ];

  for (const account of accounts) {
    const user = await prisma.user.upsert({
      where: { email: account.email },
      create: { ...account, passwordHash, isVerified: true },
      update: { ...account, passwordHash, isActive: true, isVerified: true },
    });
    if (account.role === "CUSTOMER") {
      await prisma.cart.upsert({ where: { userId: user.id }, create: { userId: user.id }, update: {} });
      if (!(await prisma.address.findFirst({ where: { userId: user.id } }))) {
        await prisma.address.create({
          data: {
            userId: user.id, label: "Home", fullAddress: "Main Market Road, Leh",
            city: "Leh", state: "Ladakh", postalCode: "194101",
            latitude: 34.1526, longitude: 77.5771, isDefault: true,
          },
        });
      }
    }
    if (account.role === "RIDER") {
      await prisma.riderProfile.upsert({
        where: { userId: user.id },
        create: { userId: user.id, vehicleType: "Motorcycle", vehicleNumber: `LA-${1000 + accounts.indexOf(account)}`, isApproved: true },
        update: { isApproved: true },
      });
    }
  }
}

async function main() {
  const catalogOnly = process.argv.includes("--catalog-only");
  await seedCatalog();
  if (!catalogOnly) await seedDemoUsers();
  console.info(
    `Seeded ${products.length} products and ${categories.length} categories${catalogOnly ? " (catalog only)" : ""}.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
