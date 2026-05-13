import Link from "next/link";
import { ArrowRight, Shield, Star, Truck, Award, Sparkles, ChevronRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { prisma } from "@/lib/prisma";

async function getFeaturedProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      include: { category: true, reviews: { select: { rating: true } } },
      take: 8,
    });
    return products.map((p) => ({
      ...p,
      images: JSON.parse(p.images) as string[],
      avgRating:
        p.reviews.length
          ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
          : 0,
      reviewCount: p.reviews.length,
    }));
  } catch {
    return [];
  }
}

async function getCategories() {
  try {
    return await prisma.category.findMany({ take: 6 });
  } catch {
    return [];
  }
}

const CATEGORY_GRADIENTS = [
  "from-rose-400 to-pink-600",
  "from-purple-400 to-violet-600",
  "from-amber-400 to-orange-500",
  "from-teal-400 to-cyan-600",
  "from-blue-400 to-indigo-600",
  "from-green-400 to-emerald-600",
];

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-rose-50 via-pink-50 to-white overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-0 w-80 h-80 bg-pink-200/40 rounded-full blur-3xl" />
        <div className="absolute top-40 left-1/3 w-64 h-64 bg-amber-100/30 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-6">
                <Sparkles size={14} />
                Exclusively for Beauty Professionals
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Elevate Your{" "}
                <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                  Professional
                </span>{" "}
                Craft
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
                D Cosmo is the premier B2P platform connecting licensed beauty professionals with
                world-class cosmetic formulations. Professional pricing, exclusive products,
                verified access.
              </p>
              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  href="/auth/register"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-rose-200"
                >
                  Apply as Professional
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-rose-200 text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-colors"
                >
                  Browse Products
                  <ChevronRight size={18} />
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-12">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">5K+</p>
                  <p className="text-sm text-gray-500">Professionals</p>
                </div>
                <div className="w-px h-12 bg-rose-100" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">500+</p>
                  <p className="text-sm text-gray-500">Products</p>
                </div>
                <div className="w-px h-12 bg-rose-100" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">98%</p>
                  <p className="text-sm text-gray-500">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="hidden lg:block relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-pink-300 rounded-3xl rotate-6 opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-200 rounded-3xl rotate-3 opacity-50" />
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden aspect-square flex items-center justify-center">
                  <div className="text-center p-12">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-rose-400 to-pink-600 rounded-full flex items-center justify-center mb-6 shadow-xl">
                      <span className="text-5xl font-bold text-white">D</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">D Cosmo</p>
                    <p className="text-rose-500 font-medium mt-1">Professional Beauty Platform</p>
                    <div className="flex justify-center gap-1 mt-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={20} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Trusted by 5,000+ professionals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-y border-rose-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Verified Professionals", desc: "Licensed-only access" },
              { icon: Star, title: "Premium Quality", desc: "Professional-grade formulas" },
              { icon: Truck, title: "Fast Shipping", desc: "2-3 business days" },
              { icon: Award, title: "Certified Products", desc: "Dermatologist tested" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-rose-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
              <p className="text-gray-500 mt-3">Professional-grade products across all beauty categories</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group relative overflow-hidden rounded-2xl aspect-square flex items-center justify-center text-center p-4 hover:scale-105 transition-transform duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${CATEGORY_GRADIENTS[i % CATEGORY_GRADIENTS.length]} opacity-90`} />
                  <div className="relative z-10">
                    <p className="text-white font-bold text-sm">{cat.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
                <p className="text-gray-500 mt-2">Handpicked by our professional team</p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-rose-500 font-medium hover:gap-2 transition-all"
              >
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* B2P CTA */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-rose-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-rose-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/20 border border-rose-500/30 text-rose-300 rounded-full text-sm font-medium mb-6">
            <Shield size={14} />
            B2P Platform — Professionals Only
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Access Professional-Grade Products?
          </h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            Join thousands of licensed beauty professionals who trust D Cosmo for their premium
            product needs. Verify your license and unlock exclusive pricing, bulk orders, and priority support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-full hover:opacity-90 transition-opacity shadow-2xl shadow-rose-500/30"
            >
              Apply Now — It&apos;s Free
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              Already a Member? Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What Professionals Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Licensed Esthetician",
                text: "D Cosmo has transformed my practice. The products are genuinely professional-grade and my clients notice the difference immediately.",
                rating: 5,
              },
              {
                name: "Marcus Chen",
                role: "Hair Salon Owner",
                text: "The B2P pricing model saves me thousands every year. Plus the quality is unmatched. I won't go back to retail supply chains.",
                rating: 5,
              },
              {
                name: "Elena Rodriguez",
                role: "Makeup Artist",
                text: "Fast shipping, amazing product range, and exceptional customer support. D Cosmo is my go-to for all professional supplies.",
                rating: 5,
              },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-rose-100">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
