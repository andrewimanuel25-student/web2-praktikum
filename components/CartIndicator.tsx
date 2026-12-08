"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export function CartIndicator() {
          const { totalItems, hydrated } = useCart();
          
          return (
                    <Link
                              href="/cart" aria-label="Buka keranjang belanja"
                              className="text-sm font-medium text-slate-600 hover:text-blue-700"
                    >
                              Keranjang ({hydrated ? totalItems : "..."})
                    </Link>
          );
}