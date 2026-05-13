import { Suspense } from "react";
import ProductCard from "@/components/product/ProductCard";
import { prisma } from "@/lib/prisma";
import { Search } from "lucide-react";
import Link from "next/link";

async function getProducts(category?: string, search?: string) {
  const where = {
    isActive: true,
    ...(category && { category: { slug: category } }),
    ...(search && {
      OR: [
        { name: { contains: search } },
        { description: { contains: search } },
      ],
    }),
  };

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true, reviews: { select: { rating: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany(),
  ]);

  return {
    products: products.map((p) => ({
      ...p,
      images: JSON.parse(p.images) as string[],
      avgRating:
        p.reviews.length
          ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
          : 0,
      reviewCount: p.reviews.length,
    })),
    categories,
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;
  const { products, categories } = await getProducts(category, search);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Professional Products</h1>
          <p className="text-gray-500 mt-1">
            {products.length} products for licensed beauty professionals
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            {/* Search */}
            <form method="GET" className="mb-6">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  name="search"
                  defaultValue={search}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm bg-white"
                />
              </div>
            </form>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-rose-50 p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/products"
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      !category
                        ? "bg-rose-50 text-rose-600 font-medium"
                        : "text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                    }`}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                        category === cat.slug
                          ? "bg-rose-50 text-rose-600 font-medium"
                          : "text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No products found</p>
                <Link href="/products" className="text-rose-500 text-sm mt-2 inline-block hover:underline">
                  Clear filters
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
