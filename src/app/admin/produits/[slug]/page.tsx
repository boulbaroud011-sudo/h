import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { getCategories, getProductBySlug } from "@/lib/db";
import Gallery from "@/components/Gallery";
import StarRating from "@/components/StarRating";
import { addReview, deleteProduct, removeReview, updateProductInfo } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function AdminProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { slug } = await params;
  const [product, categories] = await Promise.all([getProductBySlug(slug), getCategories()]);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <nav className="mb-6 text-xs text-foreground/50">
        <Link href="/admin">Tableau de bord</Link> / {product.name}
      </nav>

      <h1 className="font-serif-brand text-3xl">{product.name}</h1>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-medium">Photos</h2>
        <Gallery slug={product.slug} images={product.images} name={product.name} admin />
        <p className="mt-2 text-xs text-foreground/50">
          Cliquez sur une miniature puis sur &quot;Changer la photo&quot; pour la remplacer, ou sur
          &quot;+&quot; pour en ajouter une nouvelle.
        </p>
      </section>

      <section className="mt-10 border-t border-line pt-8">
        <h2 className="mb-4 text-lg font-medium">Informations produit</h2>
        <form action={updateProductInfo} className="grid gap-4">
          <input type="hidden" name="slug" value={product.slug} />
          <label className="flex flex-col gap-1 text-sm">
            Nom
            <input name="name" defaultValue={product.name} required className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Reference
            <input name="reference" defaultValue={product.reference} className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Categorie
            <select name="category" defaultValue={product.category} className="border border-line bg-white px-3 py-2">
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Prix (DH)
            <input name="price" type="number" min="0" step="1" defaultValue={product.price} className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Disponibilite
            <select name="availability" defaultValue={product.availability} className="border border-line bg-white px-3 py-2">
              <option>En stock</option>
              <option>Sur commande</option>
              <option>Rupture de stock</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Description
            <textarea name="description" defaultValue={product.description} rows={4} className="border border-line bg-white px-3 py-2" />
          </label>
          <button type="submit" className="w-fit bg-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide text-white">
            Enregistrer
          </button>
        </form>
      </section>

      <section id="avis" className="mt-10 border-t border-line pt-8">
        <h2 className="mb-4 text-lg font-medium">Avis clients</h2>

        <div className="flex flex-col gap-3">
          {product.reviews.map((review) => (
            <div key={review.id} className="flex items-center gap-4 border border-line bg-white/60 p-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{review.author}</span>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-sm text-foreground/70">{review.comment}</p>
              </div>
              <form action={removeReview}>
                <input type="hidden" name="slug" value={product.slug} />
                <input type="hidden" name="reviewId" value={review.id} />
                <button type="submit" className="text-xs text-red-600 underline underline-offset-2">
                  Supprimer
                </button>
              </form>
            </div>
          ))}
          {product.reviews.length === 0 && (
            <p className="text-sm text-foreground/50">Aucun avis pour le moment.</p>
          )}
        </div>

        <form action={addReview} className="mt-6 grid max-w-xl gap-4">
          <input type="hidden" name="slug" value={product.slug} />
          <p className="text-sm font-medium">Ajouter un avis client</p>
          <label className="flex flex-col gap-1 text-sm">
            Nom du client
            <input name="author" required className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Note
            <select name="rating" defaultValue="5" className="border border-line bg-white px-3 py-2">
              <option value="5">5 etoiles</option>
              <option value="4">4 etoiles</option>
              <option value="3">3 etoiles</option>
              <option value="2">2 etoiles</option>
              <option value="1">1 etoile</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Commentaire
            <textarea name="comment" required rows={3} className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Photo envoyee par le client
            <input name="photo" type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="border border-line bg-white px-3 py-2" />
          </label>
          <button type="submit" className="w-fit bg-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide text-white">
            Ajouter l&apos;avis
          </button>
        </form>
      </section>

      <section className="mt-10 border-t border-line pt-8">
        <h2 className="mb-4 text-lg font-medium text-red-700">Zone sensible</h2>
        <form action={deleteProduct}>
          <input type="hidden" name="slug" value={product.slug} />
          <button type="submit" className="border border-red-600 px-4 py-2 text-sm text-red-700 hover:bg-red-50">
            Supprimer ce produit
          </button>
        </form>
      </section>
    </div>
  );
}
