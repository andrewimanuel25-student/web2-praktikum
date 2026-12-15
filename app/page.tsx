import Link from "next/link";
import { StoreHeroImage } from "@/components/StoreHeroImage";

export default function HomePage() {
          return (
                    <main className="mx-auto max-w-5xl p-6">
                              <h1 className="text-4xl font-bold">
                                        UMKM Digital Store
                              </h1>

                              <StoreHeroImage />

                              <p className="my-4">
                                        Temukan produk makanan, minuman, dan produk lokal
                                        dari pelaku UMKM.
                              </p>

                              <Link
                                        href="/produk"
                                        className="inline-block rounded bg-blue-700 px-4 py-2 text-white"
                              >
                                        Jelajahi produk
                              </Link>
                    </main>
          );
}