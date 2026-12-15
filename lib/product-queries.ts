import { cache } from "react";
import { getProductById } from "@/lib/product-store";

export const getProductByIdOnce = cache(getProductById);