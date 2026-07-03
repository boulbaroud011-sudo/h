import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/produits?categorie=${category.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden bg-[#efe8dd]"
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width: 768px) 50vw, 20vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="bg-white/90 px-3 py-1 font-serif-brand text-sm">
          {category.name}
        </span>
      </div>
    </Link>
  );
}
