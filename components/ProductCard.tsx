"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/types/product";
import { ProductThumbnail } from "@/components/ProductThumbnail";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(product, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-2">
          <ProductThumbnail category={product.category} />
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {product.category}
          </span>
          <span className="text-sm font-bold text-slate-900">
            Rp {product.price.toLocaleString("id-ID")}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-semibold text-slate-900">
          {product.name}
        </h2>
        <p className="mt-2 line-clamp-3 text-sm text-slate-600">
          {product.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAddToCart}
          className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800"
        >
          {added ? "Ditambahkan" : "Tambah ke Keranjang"}
        </button>
        <Link
          href={`/produk/${product.id}`}
          className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}
