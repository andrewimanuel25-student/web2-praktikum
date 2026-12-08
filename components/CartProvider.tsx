"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cartItemsSchema } from "@/lib/storage-schema";
import type { CartItem } from "@/types/cart";
import type { Product } from "@/types/product";

const CART_STORAGE_KEY = "umkm-cart-v1";
const MAX_QUANTITY = 99;

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isHydrated: boolean;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsedJson = JSON.parse(raw);
    const validated = cartItemsSchema.safeParse(parsedJson);
    if (!validated.success) {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }

    return validated.data;
  } catch {
    return [];
  }
}

function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  return Math.max(1, Math.min(MAX_QUANTITY, Math.floor(value)));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate dari localStorage hanya setelah mount di client
  useEffect(() => {
    setItems(readCartFromStorage());
    setIsHydrated(true);
  }, []);

  // Simpan perubahan keranjang setelah hidrasi selesai
  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan kegagalan quota storage agar aplikasi tetap berjalan
    }
  }, [items, isHydrated]);

  // Sinkronisasi keranjang antar-tab browser
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== CART_STORAGE_KEY) {
        return;
      }
      setItems(readCartFromStorage());
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addItem = useCallback((product: Product, quantity = 1) => {
    const safeIncrement = clampQuantity(quantity);

    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.productId === product.id);
      if (!existing) {
        return [
          ...prevItems,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            quantity: safeIncrement,
          },
        ];
      }

      return prevItems.map((item) =>
        item.productId === product.id
          ? {
              ...item,
              name: product.name,
              price: product.price,
              category: product.category,
              quantity: Math.min(MAX_QUANTITY, item.quantity + safeIncrement),
            }
          : item
      );
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }

    const nextQuantity = clampQuantity(quantity);
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: nextQuantity }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipanggil di dalam CartProvider.");
  }
  return context;
}
