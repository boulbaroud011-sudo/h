import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produits/${product.slug}`}
      className="group flex flex-col overflow-hidden border border-line bg-white/60 transition hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#efe8dd]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.availability !== "En stock" && (
          <span className="absolute left-2 top-2 bg-[#1c1c1a] px-2 py-1 text-[10px] uppercase tracking-wide text-white">
            {product.availability}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs uppercase tracking-wide text-foreground/50">
          {product.category.replace("-", " ")}
        </span>
        <h3 className="font-serif-brand text-lg leading-snug">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-medium">{product.price} DH</span>
          <span className="text-xs text-foreground/50">
            {product.reviews.length} avis
          </span>
        </div>
      </div>
    </Link>
  );
}
