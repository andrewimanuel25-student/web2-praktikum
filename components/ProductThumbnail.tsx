import Image from "next/image";

const CATEGORY_IMAGES: Record<string, string> = {
          makanan: "/images/products/makanan.jpg",
          minuman: "/images/products/minuman.jpg",
};
const DEFAULT_IMAGE = "/images/products/default.jpg";

export function ProductThumbnail({
          category,
}: {
          category: string;
}) {
          const src =
                    CATEGORY_IMAGES[category.trim().toLowerCase()] ??
                    DEFAULT_IMAGE;

          return (
                    <div className="relative mb-3 aspect-square overflow-hidden rounded-lg">
                              <Image
                                        src={src}
                                        alt=""
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover"
                              />
                    </div>
          );
}