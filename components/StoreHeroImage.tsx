import Image from "next/image";

export function StoreHeroImage() {
          return (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-[16/9]">
                              <Image
                                        src="/images/store-hero.jpg"
                                        alt="Produk pilihan UMKM"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 1024px"
                                        className="object-cover"
                                        loading="eager"
                                        fetchPriority="high"
                              />
                    </div>
          );
}