import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding D Cosmo database...");

  // Admin user
  const adminPassword = await bcrypt.hash("admin123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@dcosmo.com" },
    update: {},
    create: {
      email: "admin@dcosmo.com",
      name: "D Cosmo Admin",
      password: adminPassword,
      role: "ADMIN",
      isVerified: true,
    },
  });

  // Demo professional
  const proPassword = await bcrypt.hash("pro123456", 12);
  await prisma.user.upsert({
    where: { email: "pro@dcosmo.com" },
    update: {},
    create: {
      email: "pro@dcosmo.com",
      name: "Sarah Johnson",
      password: proPassword,
      role: "PROFESSIONAL",
      businessName: "Glow Studio",
      licenseNumber: "CA-2024-EST-1234",
      isVerified: true,
    },
  });

  // Categories
  const categories = [
    { name: "Skincare", slug: "skincare", description: "Professional skincare formulations" },
    { name: "Haircare", slug: "haircare", description: "Professional hair treatments and styling" },
    { name: "Makeup", slug: "makeup", description: "Professional makeup products" },
    { name: "Nail Care", slug: "nail-care", description: "Professional nail products" },
    { name: "Tools & Accessories", slug: "tools", description: "Professional beauty tools" },
    { name: "Body Care", slug: "body-care", description: "Professional body treatments" },
  ];

  const createdCategories: Record<string, string> = {};
  for (const cat of categories) {
    const c = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    createdCategories[cat.slug] = c.id;
  }

  // Products
  const products = [
    {
      name: "Pro Hydra Serum 30ml",
      slug: "pro-hydra-serum-30ml",
      description:
        "Professional-strength hyaluronic acid serum with 3 molecular weights for deep hydration. Formulated exclusively for licensed estheticians.",
      price: 68.0,
      salePrice: 54.4,
      sku: "DC-SK-001",
      stock: 150,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["skincare"],
    },
    {
      name: "Vitamin C Brightening Complex",
      slug: "vitamin-c-brightening-complex",
      description:
        "20% stabilized Vitamin C with ferulic acid and vitamin E. Reduces hyperpigmentation and boosts radiance for professional treatments.",
      price: 89.0,
      sku: "DC-SK-002",
      stock: 80,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["skincare"],
    },
    {
      name: "Peptide Renewal Cream 50g",
      slug: "peptide-renewal-cream-50g",
      description:
        "Multi-peptide anti-aging cream with retinyl palmitate and niacinamide. Targets fine lines and loss of firmness.",
      price: 112.0,
      salePrice: 89.6,
      sku: "DC-SK-003",
      stock: 60,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["skincare"],
    },
    {
      name: "Keratin Bond Treatment 250ml",
      slug: "keratin-bond-treatment-250ml",
      description:
        "Professional keratin treatment that repairs and strengthens damaged hair bonds. Salon-exclusive formula.",
      price: 145.0,
      sku: "DC-HC-001",
      stock: 45,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["haircare"],
    },
    {
      name: "Scalp Detox Serum 100ml",
      slug: "scalp-detox-serum-100ml",
      description:
        "Professional scalp treatment with salicylic acid and zinc to address dandruff, excess oil, and scalp sensitivity.",
      price: 78.0,
      salePrice: 62.4,
      sku: "DC-HC-002",
      stock: 90,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=800&q=80",
      ]),
      isFeatured: false,
      categoryId: createdCategories["haircare"],
    },
    {
      name: "Full Coverage Pro Foundation",
      slug: "full-coverage-pro-foundation",
      description:
        "24-hour wear professional foundation with buildable coverage. Available in 40 inclusive shades. Sweat and humidity resistant.",
      price: 55.0,
      sku: "DC-MU-001",
      stock: 200,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1631214524020-3c69b4b3c504?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["makeup"],
    },
    {
      name: "HD Setting Powder 30g",
      slug: "hd-setting-powder-30g",
      description:
        "Ultra-fine translucent setting powder that blurs imperfections and locks makeup in place for photo-ready finish.",
      price: 42.0,
      salePrice: 33.6,
      sku: "DC-MU-002",
      stock: 175,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      ]),
      isFeatured: false,
      categoryId: createdCategories["makeup"],
    },
    {
      name: "Pro Gel Nail System Kit",
      slug: "pro-gel-nail-system-kit",
      description:
        "Complete professional gel nail system with base coat, color gels, and top coat. UV/LED compatible.",
      price: 185.0,
      sku: "DC-NC-001",
      stock: 35,
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
      ]),
      isFeatured: true,
      categoryId: createdCategories["nail-care"],
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log("✅ Seed complete!");
  console.log("  Admin: admin@dcosmo.com / admin123456");
  console.log("  Pro:   pro@dcosmo.com  / pro123456");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
