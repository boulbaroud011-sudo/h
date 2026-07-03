import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { isAdmin } from "@/lib/auth";
import { getCategories, getProducts } from "@/lib/db";
import { createProduct } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  if (!(await isAdmin())) redirect("/admin/login");

  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
      <h1 className="font-serif-brand text-3xl">Tableau de bord</h1>
      <p className="mt-2 text-sm text-foreground/60">
        Gerez vos produits : photos, informations et avis clients.
      </p>

      <div className="mt-10 flex flex-col gap-3">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/admin/produits/${product.slug}`}
            className="flex items-center gap-4 border border-line bg-white/60 p-3 hover:shadow-sm"
          >
            <div className="relative h-16 w-16 flex-none overflow-hidden bg-[#efe8dd]">
              <Image src={product.images[0]} alt={product.name} fill sizes="64px" className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="font-medium">{product.name}</div>
              <div className="text-xs text-foreground/50">
                {product.reference} · {product.price} DH · {product.reviews.length} avis
              </div>
            </div>
            <span className="text-sm underline underline-offset-2">Modifier</span>
          </Link>
        ))}
      </div>

      <div className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif-brand text-2xl">Ajouter un produit</h2>
        <form action={createProduct} className="mt-6 grid max-w-xl gap-4">
          <label className="flex flex-col gap-1 text-sm">
            Nom du produit
            <input name="name" required className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Reference
            <input name="reference" className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Categorie
            <select name="category" className="border border-line bg-white px-3 py-2">
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Prix (DH)
            <input name="price" type="number" min="0" step="1" className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Disponibilite
            <select name="availability" className="border border-line bg-white px-3 py-2">
              <option>En stock</option>
              <option>Sur commande</option>
              <option>Rupture de stock</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Description
            <textarea name="description" rows={3} className="border border-line bg-white px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Photo principale
            <input name="photo" type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="border border-line bg-white px-3 py-2" />
          </label>
          <button type="submit" className="bg-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide text-white">
            Creer le produit
          </button>
        </form>
      </div>
    </div>
  );
}
