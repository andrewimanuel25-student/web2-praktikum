import { z } from "zod";
import { CATEGORIES } from "@/types/product";

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  price: z.number().int().nonnegative(),
  category: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

export const cartItemsSchema = z.array(cartItemSchema);

export const storedProductSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().int().nonnegative(),
  category: z.enum(CATEGORIES),
});

export const productCachePayloadSchema = z.object({
  cachedAt: z.number().int().positive(),
  products: z.array(storedProductSchema),
});

export const storedProductListSchema = z.array(storedProductSchema);
