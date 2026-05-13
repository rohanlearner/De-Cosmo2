"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star, ArrowLeft, Package, Minus, Plus, Loader2, ShoppingBag } from "lucide-react";
import { useSession } from "next-auth/react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice: number | null;
  sku: string;
  stock: number;
  images: string[];
  avgRating: number;
  isFeatured: boolean;
  category: { name: string; slug: string };
  reviews: Array<{
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    user: { name: string | null };
  }>;
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: session } = useSession();
  const router = useRouter();
  const { addItem, toggleCart } = useCartStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) router.push("/products");
        else setProduct(data);
      })
      .finally(() => setLoading(false));
  }, [slug, router]);

  const handleAddToCart = () => {
    if (!session) {
      router.push("/auth/login");
      return;
    }
    if (!product) return;

    setAdding(true);
    addItem({
      id: `${session.user.id}-${product.id}`,
      productId: product.id,
      quantity,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        salePrice: product.salePrice,
        images: product.images,
        slug: product.slug,
        stock: product.stock,
      },
    });
    toast.success("Added to cart");
    toggleCart();
    setTimeout(() => setAdding(false), 500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-rose-500" />
      </div>
    );
  }

  if (!product) return null;

  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-rose-500 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-rose-50 to-pink-50">
              {product.images[selectedImage] ? (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag size={80} className="text-rose-200" />
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-rose-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                  -{discount}% OFF
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      i === selectedImage ? "border-rose-500" : "border-transparent"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <Link
                href={`/products?category=${product.category.slug}`}
                className="text-sm text-rose-500 font-medium uppercase tracking-wider hover:underline"
              >
                {product.category.name}
              </Link>
              <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>

              {product.reviews.length > 0 && (
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={16}
                        className={
                          s <= Math.round(product.avgRating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-gray-200 fill-gray-200"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.avgRating.toFixed(1)} ({product.reviews.length} reviews)
                  </span>
                </div>
              )}
            </div>

            <div>
              {product.salePrice ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-rose-600">
                    {formatPrice(product.salePrice)}
                  </span>
                  <span className="text-xl text-gray-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-bold text-gray-900">{formatPrice(product.price)}</span>
              )}
              <p className="text-sm text-gray-500 mt-1">Professional pricing — B2P exclusive</p>
            </div>

            <div className="prose prose-sm text-gray-600 max-w-none">
              <p>{product.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <Package size={16} className="text-gray-400" />
              <span className="text-sm text-gray-500">SKU: {product.sku}</span>
              <span className="text-sm ml-4">
                {product.stock > 10 ? (
                  <span className="text-green-600 font-medium">In Stock</span>
                ) : product.stock > 0 ? (
                  <span className="text-amber-600 font-medium">Only {product.stock} left</span>
                ) : (
                  <span className="text-red-500 font-medium">Out of Stock</span>
                )}
              </span>
            </div>

            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-rose-50 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 text-center font-medium text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-rose-50 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {adding ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart size={18} />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="bg-gray-50 rounded-2xl p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        className={
                          s <= review.rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"
                        }
                      />
                    ))}
                  </div>
                  {review.comment && (
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-3 font-medium">
                    {review.user.name ?? "Verified Professional"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
