// //ini sebenarnya milik "app/keranjang/page.tsx" tapi karena Next.js tidak mengizinkan file page.tsx di dalam folder components, maka dipindahkan ke components/CartView.tsx
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { ProductCard } from "@/components/ProductCard";
// import { getProducts } from "@/lib/product-store";

// export const dynamic = "force-dynamic";

// export default async function KategoriPage({params,}: {params: Promise<{ category: string }>;})
// {
//           const { category: encodedCategory } = await params;
//           const category = decodeURIComponent(encodedCategory);
//           const products = await getProducts();
//           const filteredProducts = products.filter(
//                     (product) =>
//                     product.category.toLocaleLowerCase("id-ID") ===
//                     category.toLocaleLowerCase("id-ID")
//           );

//           if (filteredProducts.length === 0) {notFound();}

//           return (
//                     <main className="mx-auto max-w-6xl p-6">
//                               <Link
//                               href="/produk"
//                               className="text-blue-700 underline"
//                               >
//                                         Kembali ke katalog
//                               </Link>

//                               <h1 className="my-5 text-3xl font-bold">
//                                         Kategori: {category}
//                               </h1>

//                               <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//                                         {filteredProducts.map((product) => (
//                                                   <ProductCard
//                                                   key={product.id}
//                                                   product={product}
//                                                   />
//                                         ))}
//                               </div>
//                     </main>
//           );
// }

"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function CartView() {
  const {
    items,
    totalItems,
    subtotal,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);

  function handleCheckout() {
    clearCart();
    setCheckoutDone(true);
  }

  if (!isHydrated) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
        Memuat data keranjang dari localStorage...
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Keranjang Belanja
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Data keranjang disimpan pada localStorage browser Anda.
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="rounded-lg border border-red-300 px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            Kosongkan Keranjang
          </button>
        )}
      </div>

      {checkoutDone && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          Simulasi checkout berhasil. Isi keranjang telah dibersihkan dari
          localStorage.
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">
            Keranjang belanja Anda masih kosong.
          </p>
          <Link
            href="/produk"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
          >
            Mulai Belanja
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map((item) => (
              <article
                key={item.productId}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-base font-semibold text-slate-900">
                    {item.name}
                  </h2>
                  <p className="text-sm text-slate-600">
                    Rp {item.price.toLocaleString("id-ID")} / item
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Kurangi jumlah ${item.name}`}
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity - 1)
                    }
                    className="h-8 w-8 rounded-lg border border-slate-300 text-sm font-semibold hover:bg-slate-50"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Tambah jumlah ${item.name}`}
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity + 1)
                    }
                    className="h-8 w-8 rounded-lg border border-slate-300 text-sm font-semibold hover:bg-slate-50"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    className="ml-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold text-slate-900">
              Ringkasan Belanja
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Total Item</dt>
                <dd className="font-medium text-slate-900">{totalItems}</dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <dt>Subtotal</dt>
                <dd>Rp {subtotal.toLocaleString("id-ID")}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Simulasi Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
