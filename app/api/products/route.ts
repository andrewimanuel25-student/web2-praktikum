import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getProducts, addProductToStore } from "@/lib/products";
import { productSchema } from "@/lib/product-schema";
import { requireApiAdmin } from "@/lib/api-auth";
import { requireSameOrigin } from "@/lib/request-security";
import { createProduct } from "@/lib/product-store";


// export async function GET() {
//   const products = await getProducts();
//   return NextResponse.json(products);
// }

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";

  const products = await getProducts();

  return NextResponse.json({
    data: products,
    meta: {
      total: products.length,
      query,
    },
  });
}

export async function POST(request: Request) {
  // 1. Cek CSRF / Same-Origin (Modul 9)
          const originError = requireSameOrigin(request);
          if (originError) {
                    return originError;
          }

          // 2. Cek Session & Role Admin (Modul 7)
          const authResult = await requireApiAdmin();
          if (!authResult.ok) {
                    return authResult.response;
          }

          try {
                    // 3. Parse JSON body dengan aman (Modul 9)
                    const body = await request.json();

                    // 4. Validasi menggunakan productSchema dari Modul 5 (Modul 9)
                    const validatedData = productSchema.parse(body);

                    const created = await createProduct({
                              name: validatedData.name,
                              description: validatedData.description,
                              price: validatedData.price,
                              category: validatedData.category,
                    });

                    return NextResponse.json({ data: created }, { status: 201 });
          } catch (error) {
                    if (error instanceof SyntaxError) {
                              return NextResponse.json(
                                        { error: "Format JSON pada request body tidak valid." },
                                        { status: 400 }
                              );
                    }

                    if (error instanceof ZodError) {
                              return NextResponse.json(
                              {
                                        error: "Data produk tidak valid.",
                                        issues: error.issues.map((issue) => ({
                                        field: issue.path.join("."),
                                        message: issue.message,
                                        })),
                              },
                              { status: 400 }
                              );
                    }

                    return NextResponse.json(
                              { error: "Terjadi kesalahan pada server." },
                              { status: 500 }
                    );
          }
}


// export async function POST(request: Request) {
//   // Baru ada pengecekan session & role admin
//   const authResult = await requireApiAdmin();
//   if (!authResult.ok) {
//     return authResult.response;
//   }

//   const body = await request.json();

//   // Validasi masih manual (belum pakai productSchema dari Modul 5)
//   const name = typeof body?.name === "string" ? body.name.trim() : "";
//   const description =
//     typeof body?.description === "string" ? body.description.trim() : "";
//   const category =
//     typeof body?.category === "string" ? body.category.trim() : "Umum";
//   const price = Number(body?.price);

//   if (!name || Number.isNaN(price) || price <= 0) {
//     return NextResponse.json(
//       { error: "Nama produk dan harga valid wajib diisi." },
//       { status: 400 }
//     );
//   }

//   const created = await createProduct({
//     name,
//     description: description || "Produk UMKM",
//     price,
//     category: category || "Umum",
//   });

//   return NextResponse.json({ data: created }, { status: 201 });
// }

// export async function POST(request: Request) {
//           const denied = await requireApiAdmin();
//           if (denied) {
//                     return denied;
//           }
          
//           let body: unknown;
//           try {
//                     body = await request.json();
//           } catch {
//                     return NextResponse.json(
//                               { error: "Body harus berupa JSON yang valid" },
//                               { status: 400 }
//                     );
//           }

//           const parsed = productSchema.safeParse(body);
//           if (!parsed.success) {
//                     return NextResponse.json(
//                               { error: parsed.error.flatten().fieldErrors },
//                               { status: 400 }
//                     );
//           }

//           const newProduct = await addProductToStore(parsed.data.name, parsed.data.price);
//           return NextResponse.json(newProduct, { status: 201 });
// }
