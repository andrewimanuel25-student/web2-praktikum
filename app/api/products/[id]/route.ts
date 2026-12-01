import { NextResponse } from "next/server";
import { requireApiAdmin } from "@/lib/api-auth";
// import { updateProduct, deleteProduct } from "@/lib/products";
import { productSchema } from "@/lib/product-schema";
import { requireSameOrigin } from "@/lib/request-security";
import {
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/product-store";

type RouteContext = {
          params: Promise<{ id: string }>;
};

const updateProductSchema = productSchema.partial();

export async function GET(_request: Request, { params }: RouteContext) {
          const { id } = await params;
          const product = await getProductById(id);

          if (!product) {
                    return NextResponse.json(
                              { error: "Produk tidak ditemukan." },
                              { status: 404 }
                    );
          }

          return NextResponse.json({ data: product });
}

export async function PATCH(
          request: Request,
          context: { params: Promise<{ id: string }> }
) {
          const originError = requireSameOrigin(request);
          if (originError) {
                    return originError;
          }

          const authResult = await requireApiAdmin();
          if (!authResult.ok) {
                    return authResult.response;
          }

          const { id } = await context.params;

          let body: unknown;
          try {
                    body = await request.json();
          } catch {
                    return NextResponse.json(
                              { error: "Body harus berupa JSON yang valid" },
                              { status: 400 }
                    );
          }

          const parsed = updateProductSchema.safeParse(body);
          if (!parsed.success) {
                    return NextResponse.json(
                              { error: parsed.error.flatten().fieldErrors },
                              { status: 400 }
                    );
          }

          const updated = await updateProduct(id, parsed.data);
                    if (!updated) {
                    return NextResponse.json(
                              { error: "Produk tidak ditemukan" },
                              { status: 404 }
                    );
          }

          return NextResponse.json(updated);
}

export async function DELETE(
          request: Request,
          context: { params: Promise<{ id: string }> }
) {
          const originError = requireSameOrigin(request);
          if (originError) {
                    return originError;
          }

          const authResult = await requireApiAdmin();
          if (!authResult.ok) {
                    return authResult.response;
          }

          const { id } = await context.params;
          const deleted = await deleteProduct(id);

          if (!deleted) {
                    return NextResponse.json(
                    { error: "Produk tidak ditemukan" },
                    { status: 404 }
                    );
          }

          return NextResponse.json({
                    message: "Produk berhasil dihapus.",
          });
}
