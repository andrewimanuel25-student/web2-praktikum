"use client";

import { useCart } from "@/components/CartProvider";
import type { Product } from "@/types/product";

export function AddToCartButton({
          product,
}: {
          product: Product;
}) {
          const { addItem, hydrated } = useCart();
          
          return (
                    <button
                              type="button"
                              disabled={!hydrated}
                              onClick={() => addItem(product)}
                              className="rounded-lg border border-blue-700 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-50"
                    >
                              Tambah ke Keranjang
                    </button>
          );
}