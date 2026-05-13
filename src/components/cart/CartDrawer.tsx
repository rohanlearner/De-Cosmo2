"use client";

import { useCartStore } from "@/store/cartStore";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total } = useCartStore();

  const handleRemove = async (productId: string) => {
    removeItem(productId);
    try {
      await fetch(`/api/cart?productId=${productId}`, { method: "DELETE" });
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    updateQuantity(productId, quantity);
    try {
      if (quantity <= 0) {
        await fetch(`/api/cart?productId=${productId}`, { method: "DELETE" });
      } else {
        await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, quantity }),
        });
      }
    } catch {
      toast.error("Failed to update cart");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={toggleCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-rose-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-rose-500" />
            <h2 className="text-lg font-semibold text-gray-900">Your Cart</h2>
            <span className="text-sm text-gray-500">({items.length} items)</span>
          </div>
          <button onClick={toggleCart} className="p-2 hover:bg-rose-50 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-gray-200 mb-4" />
              <p className="text-gray-500 font-medium">Your cart is empty</p>
              <p className="text-sm text-gray-400 mt-1">Add professional products to get started</p>
              <button
                onClick={toggleCart}
                className="mt-6 px-6 py-2 bg-rose-500 text-white rounded-full text-sm font-medium hover:bg-rose-600 transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4 p-3 bg-rose-50/50 rounded-xl">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center">
                        <ShoppingBag size={24} className="text-rose-300" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-sm text-rose-500 font-semibold mt-0.5">
                      {formatPrice(item.product.salePrice ?? item.product.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-rose-400 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-rose-400 transition-colors"
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => handleRemove(item.productId)}
                        className="ml-auto text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-rose-100 px-6 py-4 space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">{formatPrice(total())}</span>
            </div>
            <p className="text-xs text-gray-400">Tax and shipping calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={toggleCart}
              className="block w-full text-center py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={toggleCart}
              className="block w-full text-center py-2 text-sm text-gray-500 hover:text-rose-500 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
