import Link from "next/link";
import { getCategories, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  const filtered = categorie ? products.filter((p) => p.category === categorie) : products;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <h1 className="font-serif-brand text-3xl">Nos produits</h1>
      <p className="mt-2 text-foreground/60">
        {filtered.length} produit{filtered.length > 1 ? "s" : ""}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/produits"
          className={`border px-4 py-1.5 text-sm ${
            !categorie ? "border-[#1c1c1a] bg-[#1c1c1a] text-white" : "border-line"
          }`}
        >
          Tous
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/produits?categorie=${c.slug}`}
            className={`border px-4 py-1.5 text-sm ${
              categorie === c.slug ? "border-[#1c1c1a] bg-[#1c1c1a] text-white" : "border-line"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-foreground/50">Aucun produit dans cette categorie.</p>
      )}
    </div>
  );
}
