"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import {
  clearProductCache,
  readInvalidationTimestamp,
  readProductCache,
  writeProductCache,
} from "@/lib/product-cache";
import { CATEGORIES, type Product } from "@/types/product";

export function ProductCatalogClient({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [query, setQuery] = useState("");
  const [sourceInfo, setSourceInfo] = useState("Data server awal");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isFetchingRef = useRef(false);

  const syncProducts = useCallback(async (forceRefresh = false) => {
    if (isFetchingRef.current) {
      return;
    }

    if (!forceRefresh) {
      const cached = readProductCache();
      if (cached) {
        setProducts(cached);
        setSourceInfo("Memakai cache sessionStorage (TTL 60 detik)");
        setErrorMessage("");
        return;
      }
    }

    isFetchingRef.current = true;
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/products", {
        cache: "no-store",
      });
      const result = await response.json();

      if (!response.ok || !Array.isArray(result.data)) {
        throw new Error(result.message || "Gagal memuat data produk.");
      }

      setProducts(result.data);
      writeProductCache(result.data);
      setSourceInfo(
        forceRefresh
          ? "Diperbarui dari /api/products (cache invalidated)"
          : "Dimuat dari /api/products dan disimpan ke sessionStorage"
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memuat katalog."
      );
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const cached = readProductCache();
    if (cached) {
      setProducts(cached);
      setSourceInfo("Memakai cache sessionStorage (TTL 60 detik)");
      return;
    }

    writeProductCache(initialProducts);
    setSourceInfo("Data server disimpan ke cache sessionStorage");
  }, [initialProducts]);

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== "umkm-products-invalidation-v1") {
        return;
      }

      clearProductCache();
      void syncProducts(true);
    }

    function handleFocus() {
      const invalidatedAt = readInvalidationTimestamp();
      if (invalidatedAt && !readProductCache()) {
        void syncProducts(true);
      }
    }

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", handleFocus);
    };
  }, [syncProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchCategory =
        selectedCategory === "Semua" || product.category === selectedCategory;
      const matchQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchCategory && matchQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["Semua", ...CATEGORIES].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  selectedCategory === category
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk atau deskripsi..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => void syncProducts(true)}
              disabled={loading}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              {loading ? "Memuat..." : "Muat Ulang"}
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">Status data: {sourceInfo}</p>
        {errorMessage && (
          <p className="mt-2 text-xs font-medium text-red-600">{errorMessage}</p>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          Tidak ada produk yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
