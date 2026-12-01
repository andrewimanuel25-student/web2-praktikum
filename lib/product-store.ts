import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type Product = {
          id: string;
          name: string;
          description: string;
          price: number;
          category: string;
};

export type ProductInput = {
          name: string;
          description: string;
          price: number;
          category: string;
};

// Fungsi pembantu untuk mengubah format output database agar sesuai dengan komponen UI React
function toProduct(product: {
          id: string;
          name: string;
          description: string;
          price: Prisma.Decimal;
          category: { name: string };
}): Product {
          return {
                    id: product.id,
                    name: product.name,
                    description: product.description,
                    price: product.price.toNumber(),
                    category: product.category.name,
          };
}

// 1. Mengambil semua data produk
export async function getProducts(): Promise<Product[]> {
          const products = await prisma.product.findMany({
                    include: { category: true },
                    orderBy: { createdAt: "desc" },
          });
          return products.map(toProduct);
}

// 2. Mengambil data satu produk berdasarkan ID
export async function getProductById(id: string): Promise<Product | null> {
          const product = await prisma.product.findUnique({
                    where: { id },
                    include: { category: true },
          });
          return product ? toProduct(product) : null;
}

// 3. Menambahkan produk baru (dengan otomatis membuat/mencari kategori lewat upsert)
export async function createProduct(data: ProductInput): Promise<Product> {
          const categoryName = data.category.trim();
          const category = await prisma.category.upsert({
                    where: { name: categoryName },
                    update: {},
                    create: { name: categoryName },
          });
          const product = await prisma.product.create({
                    data: {
                              name: data.name.trim(),
                              description: data.description.trim(),
                              price: new Prisma.Decimal(data.price),
                              categoryId: category.id,
                    },
                    include: { category: true },
          });

          return toProduct(product);
}

// 4. Memperbarui data produk
export async function updateProduct(
          id: string,
          input: Partial<ProductInput>
): Promise<Product | null> {
          const existing = await prisma.product.findUnique({
                    where: { id },
          });

          if (!existing) {
                    return null;
          }

          const categoryName = input.category?.trim();
          const category = await prisma.category.upsert({
                    where: { name: categoryName },
                    update: {},
                    create: { name: categoryName },
          });
          const product = await prisma.product.update({
                    where: { id },
                    data: {
                              name: input.name?.trim() || existing.name,
                              description: input.description?.trim() || existing.description,
                              price: new Prisma.Decimal(input.price ?? existing.price),
                              categoryId: category.id,
                    },
                    include: { category: true },
          });

          return toProduct(product);
}
// export async function updateProduct(
//   id: string,
//   input: Partial<ProductInput>
// ): Promise<Product | null> {
//   const numericId = Number(id);
//   if (Number.isNaN(numericId)) {
//     return null;
//   }

//   const existing = await prisma.product.findUnique({
//     where: { id: numericId },
//   });

//   if (!existing) {
//     return null;
//   }

//   let categoryId = existing.categoryId;
//   if (input.category && input.category.trim()) {
//     categoryId = await resolveCategoryId(input.category);
//   }

//   const updated = await prisma.product.update({
//     where: { id: numericId },
//     data: {
//       name: input.name !== undefined ? input.name.trim() : existing.name,
//       description:
//         input.description !== undefined
//           ? input.description.trim()
//           : existing.description,
//       price: input.price !== undefined ? input.price : existing.price,
//       categoryId,
//     },
//     include: {
//       category: true,
//     },
//   });

//   return mapRecordToProduct(updated);
// }


// 5. Menghapus produk
export async function deleteProduct(id: string): Promise<boolean> {
          const result = await prisma.product.deleteMany({
                    where: { id },
          });
          return result.count > 0;
}
