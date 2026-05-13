"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";

export default function AdminProductActions({ productId }: { productId: string }) {
  return (
    <Link
      href={`/admin/products/${productId}/edit`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-rose-50 hover:text-rose-600 transition-colors"
    >
      <Pencil size={12} />
      Edit
    </Link>
  );
}
