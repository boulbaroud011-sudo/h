import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategories, getProductBySlug } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import Gallery from "@/components/Gallery";
import ReviewCard from "@/components/ReviewCard";
import StarRating from "@/components/StarRating";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, categories, admin] = await Promise.all([
    getProductBySlug(slug),
    getCategories(),
    isAdmin(),
  ]);

  if (!product) notFound();

  const categoryName = categories.find((c) => c.slug === product.category)?.name ?? product.category;
  const orderLink = buildWhatsAppLink(buildOrderMessage(product.name, product.reference, product.price));
  const avgRating =
    product.reviews.length > 0
      ? Math.round((product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length) * 10) / 10
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      <nav className="mb-6 text-xs text-foreground/50">
        <Link href="/">Accueil</Link> / <Link href="/produits">Produits</Link> / {product.name}
      </nav>

      {admin && (
        <div className="mb-6 flex items-center justify-between border border-dashed border-line bg-[#f3efe6] px-4 py-2 text-xs">
          <span>Vous consultez ce produit en mode administrateur.</span>
          <Link href={`/admin/produits/${product.slug}`} className="underline underline-offset-2">
            Modifier ce produit
          </Link>
        </div>
      )}

      <div className="grid gap-10 md:grid-cols-2">
        <Gallery slug={product.slug} images={product.images} name={product.name} admin={admin} />

        <div className="flex flex-col gap-6">
          <div>
            <span className="text-xs uppercase tracking-wide text-foreground/50">{categoryName}</span>
            <h1 className="font-serif-brand text-3xl">{product.name}</h1>
            {product.reviews.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={Math.round(avgRating)} />
                <span className="text-sm text-foreground/60">
                  {avgRating} ({product.reviews.length} avis)
                </span>
              </div>
            )}
          </div>

          <p className="text-2xl font-medium">{product.price} DH</p>

          <p className="text-foreground/70 leading-relaxed">{product.description}</p>

          <table className="w-full border border-line text-sm">
            <tbody>
              <tr className="border-b border-line">
                <td className="w-1/3 bg-[#f3efe6] px-4 py-2 font-medium">Nom</td>
                <td className="px-4 py-2">{product.name}</td>
              </tr>
              <tr className="border-b border-line">
                <td className="bg-[#f3efe6] px-4 py-2 font-medium">Reference</td>
                <td className="px-4 py-2">{product.reference}</td>
              </tr>
              <tr className="border-b border-line">
                <td className="bg-[#f3efe6] px-4 py-2 font-medium">Categorie</td>
                <td className="px-4 py-2">{categoryName}</td>
              </tr>
              <tr>
                <td className="bg-[#f3efe6] px-4 py-2 font-medium">Disponibilite</td>
                <td className="px-4 py-2">{product.availability}</td>
              </tr>
            </tbody>
          </table>

          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#1a9d4b] px-6 py-4 text-center text-sm font-medium uppercase tracking-wide text-white transition hover:bg-[#158a41]"
          >
            Commander via WhatsApp
          </a>
        </div>
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif-brand text-2xl">Avis de nos clients</h2>
          {admin && (
            <Link href={`/admin/produits/${product.slug}#avis`} className="text-sm underline underline-offset-4">
              Ajouter un avis
            </Link>
          )}
        </div>

        {product.reviews.length === 0 ? (
          <p className="text-foreground/50">Pas encore d&apos;avis pour ce produit.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {product.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
