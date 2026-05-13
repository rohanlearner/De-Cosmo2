"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/store/cartStore";

export default function CartSync() {
  const { status } = useSession();
  const setItems = useCartStore((s) => s.setItems);
  const clearCart = useCartStore((s) => s.clearCart);
  const prevStatus = useRef<string>("");

  useEffect(() => {
    if (status === prevStatus.current) return;
    prevStatus.current = status;

    if (status === "authenticated") {
      fetch("/api/cart")
        .then((r) => r.json())
        .then((items) => {
          if (Array.isArray(items)) setItems(items);
        })
        .catch(() => {});
    } else if (status === "unauthenticated") {
      clearCart();
    }
  }, [status, setItems, clearCart]);

  return null;
}
