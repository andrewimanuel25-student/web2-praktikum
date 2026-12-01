"use server";

import { revalidatePath } from "next/cache";
import { createProduct, deleteProduct, updateProduct, } from "@/lib/product-store";
import { productSchema } from "@/lib/product-schema";

import { requireAdmin } from "@/lib/auth-guard";

// export type ProductActionState = {
//           success: boolean; 
//           message: string;
//           errors?: Record<string, string[]>;
// };

export type ProductActionState = {
          status: "idle" | "success" | "error";
          message: string;
          fieldErrors?: {
                    name?: string;
                    description?: string;
                    price?: string;
                    category?: string;
          };
};

function parseFormData(formData: FormData) {
          const rawPrice = Number (formData.get("price"));

          return productSchema.safeParse({
                    name: formData.get("name"),
                    description: formData.get("description"),
                    price: Number.isNaN(rawPrice) ? -1 : rawPrice,
                    category:formData.get("category"),
          });
}

export async function createProductAction(
          _previousState: ProductActionState,
          formData: FormData,
): Promise<ProductActionState> {
          await requireAdmin();
          const parsed = parseFormData(formData);

          if (!parsed.success) {
                    const flattened = parsed.error.flatten().fieldErrors;
                    return {
                              status: "error",
                              message: "Periksa kembali data produk.",
                              fieldErrors: {
                                        name: flattened.name?.[0],
                                        description: flattened.description?.[0],
                                        price: flattened.price?.[0],
                                        category: flattened.category?.[0],
                              },
                    };
          }
          
          try {
                    await createProduct(parsed.data);
                    revalidatePath("/products");
                    return {
                              status: "success",
                              message: "Produk berhasil ditambahkan.",
                    };
          } catch (error) {
                    console.error("Gagal menambahkan produk:", error);
                    return {
                              status: "error",
                              message: "Produk gagal ditambahkan. Periksa data dan koneksi database.",
                    };
          }
}

export async function updateProductAction(
          id: string,
          _previousState: ProductActionState,
          formData: FormData,
): Promise<ProductActionState> {
          await requireAdmin();
          
          if (!id.trim()) {
                    return {
                              status: "error",
                              message: "ID produk tidak valid.",
                    };
          }
          
          const parsed = parseFormData(formData);
          
          if (!parsed.success) {
                    const flattened = parsed.error.flatten().fieldErrors;
                    return {
                              status: "error",
                              message: "Periksa kembali data produk.",
                              fieldErrors: {
                                        name: flattened.name?.[0],
                                        description: flattened.description?.[0],
                                        price: flattened.price?.[0],
                                        category: flattened.category?.[0],
                              },
                    };
          }
          
          try {
                    const product = await updateProduct(id, parsed.data);
                    if (!product) {
                              return {
                                        status: "error",
                                        message: "Produk tidak ditemukan.",
                              };
                    }
                    
                    revalidatePath("/products");
                    revalidatePath(`/products/${id}`);
                    return {
                              status: "success",
                              message: "Produk berhasil diperbarui.",
                    };
          } catch (error) {
                    console.error("Gagal memperbarui produk:", error);
                    return {
                              status: "error",
                              message: "Produk gagal diperbarui.",
                    };
          }
}

export async function deleteProductAction(
          id: string,
): Promise<ProductActionState> {
          await requireAdmin();
          if (!id.trim()) {
                    return {
                              status: "error",
                              message: "ID produk tidak valid.",
                    };
          }
          
          try {
                    const deleted = await deleteProduct(id);
                    if (!deleted) {
                              return {
                                        status: "error",
                                        message: "Produk tidak ditemukan.",
                              };
                    }
                    revalidatePath("/products");
                    return {
                              status: "success",
                              message: "Produk berhasil dihapus.",
                    };
          } catch (error) {
                    console.error("Gagal menghapus produk:", error);
                    return {
                              status: "error",
                              message: "Produk gagal dihapus.",
                    };
          }
}