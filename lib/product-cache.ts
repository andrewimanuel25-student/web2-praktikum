// import { storedProductListSchema } from "@/lib/storage-schema"; //ada error di sini, karena tidak ada exported member bernama storedProductListSchema di storage-schema.ts. Mungkin maksudnya adalah productListSchema.
// import type { Product } from "@/types/product";

// const CACHE_KEY = "umkm-products-cache-v1";
// const INVALIDATION_KEY = "umkm-products-invalidation-v1";
// const CACHE_TTL = 60 * 1000;
// type ProductCache = {
//           products: Product[]; savedAt: number;
// };

// export function readProductCache(): Product[] | null {
//           if (typeof window === "undefined") {
//                     return null;
//           }
//           try {
//                     const raw = sessionStorage.getItem(CACHE_KEY);
//                     if (!raw) {
//                               return null;
//                     }
//                     const cache = JSON.parse(raw) as Partial<ProductCache>;
//                     const parsed = storedProductListSchema.safeParse( cache.products );
                    
//                     if (
//                               !parsed.success || typeof cache.savedAt !== "number" || Date.now() - cache.savedAt > CACHE_TTL
//                     ) {
//                               sessionStorage.removeItem(CACHE_KEY);
//                               return null;
//                     }
                    
//                     return parsed.data;
//           } catch {
//                     try {
//                               sessionStorage.removeItem(CACHE_KEY);
//                     } catch {
//                               // Cache hanya optimasi.
//                     } return null;
//           }
// }

// export function writeProductCache(products: Product[]): void {
//           if (typeof window === "undefined") { return; }
          
//           try {
//                     const cache: ProductCache = {
//                               products,
//                               savedAt: Date.now(),
//                     };
                    
//                     sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
//           } catch {
//                     // Aplikasi tetap dapat menggunakan API.
//           }
// }

// export function clearProductCacheForCurrentTab(): void {
//           if (typeof window === "undefined") { return; }
          
//           try {
//                     sessionStorage.removeItem(CACHE_KEY);
//           } catch {
//                     // Kegagalan menghapus cache tidak menghentikan aplikasi.
//           }
// }

// export function invalidateProductCache(): void {
//           if (typeof window === "undefined") { return; }
          
//           clearProductCacheForCurrentTab();
          
//           try {
//                     localStorage.setItem(
//                               INVALIDATION_KEY,
//                               `${Date.now()}-${Math.random()}`
//                     );
//           } catch {
//                     // TTL dan pengambilan ulang API tetap menjadi pemulihan.
//           }
// }

// export function getProductInvalidationKey(): string {
//           return INVALIDATION_KEY;
// }

import { productCachePayloadSchema } from "@/lib/storage-schema";
import type { Product } from "@/types/product";

const PRODUCTS_CACHE_KEY = "umkm-products-cache-v1";
const PRODUCTS_INVALIDATION_KEY = "umkm-products-invalidation-v1";
const PRODUCTS_CACHE_TTL_MS = 60_000;

export function readProductCache(): Product[] | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(PRODUCTS_CACHE_KEY);
    if (!raw) {
      return null;
    }

    const parsedJson = JSON.parse(raw);
    const validated = productCachePayloadSchema.safeParse(parsedJson);
    if (!validated.success) {
      window.sessionStorage.removeItem(PRODUCTS_CACHE_KEY);
      return null;
    }

    const isExpired =
      Date.now() - validated.data.cachedAt > PRODUCTS_CACHE_TTL_MS;
    if (isExpired) {
      window.sessionStorage.removeItem(PRODUCTS_CACHE_KEY);
      return null;
    }

    return validated.data.products;
  } catch {
    return null;
  }
}

export function writeProductCache(products: Product[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const payload = {
      cachedAt: Date.now(),
      products,
    };
    window.sessionStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan error quota sessionStorage agar katalog tetap bekerja
  }
}

export function clearProductCache(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(PRODUCTS_CACHE_KEY);
  } catch {
    // Abaikan kegagalan storage
  }
}

export function invalidateProductCacheAcrossTabs(): void {
  clearProductCache();

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      PRODUCTS_INVALIDATION_KEY,
      String(Date.now())
    );
  } catch {
    // Abaikan kegagalan localStorage
  }
}

export function readInvalidationTimestamp(): number | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(PRODUCTS_INVALIDATION_KEY);
    if (!raw) {
      return null;
    }
    const timestamp = Number(raw);
    return Number.isFinite(timestamp) ? timestamp : null;
  } catch {
    return null;
  }
}
