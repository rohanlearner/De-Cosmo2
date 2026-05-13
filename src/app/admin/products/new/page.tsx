"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  price: z.string().min(1, "Price required"),
  salePrice: z.string().optional(),
  sku: z.string().min(2),
  stock: z.string().min(1, "Stock required"),
  categoryId: z.string().min(1, "Select a category"),
  images: z.string(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

interface Category {
  id: string;
  name: string;
}

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("/api/admin/products")
      .then(() => fetch("/api/products?limit=1"))
      .catch(() => {});

    prisma_fetch_categories();
  }, []);

  async function prisma_fetch_categories() {
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) setCategories(await res.json());
    } catch {
      // categories endpoint may not exist yet — handled gracefully
    }
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { isActive: true, isFeatured: false },
  });

  const onSubmit = async (data: FormData) => {
    const images = data.images
      .split("\n")
      .map((s: string) => s.trim())
      .filter(Boolean);

    const salePrice =
      data.salePrice && data.salePrice !== "" ? parseFloat(data.salePrice) : undefined;

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, salePrice, images }),
    });

    if (!res.ok) {
      toast.error("Failed to create product");
      return;
    }

    toast.success("Product created!");
    router.push("/admin/products");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all text-sm";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/admin/products" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">New Product</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit(onSubmit as Parameters<typeof handleSubmit>[0])} className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
            <h2 className="font-semibold text-gray-900">Basic Information</h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                <input {...register("name")} placeholder="Product name" className={inputClass} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">SKU</label>
                <input {...register("sku")} placeholder="DC-001" className={inputClass} />
                {errors.sku && <p className="text-red-500 text-xs mt-1">{errors.sku.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                <select {...register("categoryId")} className={inputClass}>
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {errors.categoryId && (
                  <p className="text-red-500 text-xs mt-1">{errors.categoryId.message}</p>
                )}
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  {...register("description")}
                  rows={4}
                  placeholder="Product description..."
                  className={`${inputClass} resize-none`}
                />
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
            <h2 className="font-semibold text-gray-900">Pricing & Inventory</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price ($)</label>
                <input {...register("price")} type="number" step="0.01" placeholder="0.00" className={inputClass} />
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Sale Price ($)</label>
                <input {...register("salePrice")} type="number" step="0.01" placeholder="Optional" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Stock</label>
                <input {...register("stock")} type="number" placeholder="0" className={inputClass} />
                {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
            <h2 className="font-semibold text-gray-900">Images</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Image URLs (one per line)
              </label>
              <textarea
                {...register("images")}
                rows={3}
                placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Settings</h2>
            <div className="flex gap-8">
              <label className="flex items-center gap-2 cursor-pointer">
                <input {...register("isActive")} type="checkbox" className="w-4 h-4 text-rose-500 rounded" />
                <span className="text-sm text-gray-700">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input {...register("isFeatured")} type="checkbox" className="w-4 h-4 text-rose-500 rounded" />
                <span className="text-sm text-gray-700">Featured</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : "Create Product"}
            </button>
            <Link
              href="/admin/products"
              className="px-6 py-3 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
