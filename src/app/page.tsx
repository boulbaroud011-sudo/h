import Image from "next/image";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/db";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const featured = products.slice(0, 4);

  return (
    <div>
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#efe8dd] text-center">
        <div className="relative z-10 flex flex-col items-center gap-6 px-4">
          <Image src="/logo.svg" alt="TCM deco" width={180} height={106} priority />
          <h1 className="max-w-xl font-serif-brand text-3xl leading-tight sm:text-5xl">
            L&apos;art de sublimer votre interieur
          </h1>
          <p className="max-w-md text-foreground/70">
            Miroirs, luminaires, vases et meubles d&apos;appoint selectionnes pour une deco
            elegante et intemporelle.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/produits"
              className="bg-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide text-white transition hover:bg-[#1c1c1a]/85"
            >
              Voir les produits
            </Link>
            <a
              href={buildWhatsAppLink("Bonjour TCM deco, je decouvre votre boutique.")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide transition hover:bg-[#1c1c1a] hover:text-white"
            >
              Nous ecrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-serif-brand text-2xl sm:text-3xl">Nos collections</h2>
          <Link href="/produits" className="text-sm underline underline-offset-4">
            Tout voir
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="bg-[#f3efe6] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-serif-brand text-2xl sm:text-3xl">Produits phares</h2>
            <Link href="/produits" className="text-sm underline underline-offset-4">
              Tout voir
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-8">
        <h2 className="font-serif-brand text-2xl sm:text-3xl">A propos de TCM deco</h2>
        <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
          TCM deco est une marque marocaine de decoration d&apos;interieur. Nous selectionnons
          chaque piece avec soin pour offrir des objets et meubles au design intemporel, livres
          directement chez vous avec une attention particuliere portee a la qualite et a
          l&apos;emballage.
        </p>
      </section>
    </div>
  );
}
