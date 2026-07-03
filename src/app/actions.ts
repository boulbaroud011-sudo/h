"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { readStore, writeStore } from "@/lib/db";
import { checkPassword, createAdminSession, destroyAdminSession, isAdmin } from "@/lib/auth";
import { saveUploadedImage } from "@/lib/upload";
import type { Availability } from "@/lib/types";

async function requireAdmin() {
  if (!(await isAdmin())) {
    throw new Error("Non autorise.");
  }
}

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") || "");
  const ok = await checkPassword(password);
  if (!ok) {
    return { error: "Mot de passe incorrect." };
  }
  await createAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect("/");
}

export async function replaceProductImage(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const index = Number(formData.get("index"));
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) return;

  const url = await saveUploadedImage(file, slug);
  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) throw new Error("Produit introuvable.");

  if (index >= 0 && index < product.images.length) {
    product.images[index] = url;
  } else {
    product.images.push(url);
  }

  await writeStore(store);
  revalidatePath(`/produits/${slug}`);
  revalidatePath("/produits");
  revalidatePath("/");
}

export async function removeProductImage(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const index = Number(formData.get("index"));

  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) throw new Error("Produit introuvable.");
  if (product.images.length <= 1) throw new Error("Il faut garder au moins une image.");

  product.images.splice(index, 1);
  await writeStore(store);
  revalidatePath(`/produits/${slug}`);
}

export async function updateProductInfo(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) throw new Error("Produit introuvable.");

  product.name = String(formData.get("name") || product.name);
  product.reference = String(formData.get("reference") || product.reference);
  product.price = Number(formData.get("price") ?? product.price);
  product.description = String(formData.get("description") || product.description);
  product.availability = String(formData.get("availability") || product.availability) as Availability;
  product.category = String(formData.get("category") || product.category);

  await writeStore(store);
  revalidatePath(`/produits/${slug}`);
  revalidatePath("/produits");
  revalidatePath("/");
  redirect(`/admin/produits/${slug}`);
}

export async function addReview(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const author = String(formData.get("author") || "").trim();
  const rating = Math.min(5, Math.max(1, Number(formData.get("rating") || 5)));
  const comment = String(formData.get("comment") || "").trim();
  const file = formData.get("photo") as File | null;

  if (!author || !comment) throw new Error("Nom et commentaire requis.");

  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) throw new Error("Produit introuvable.");

  let photo = product.images[0];
  if (file && file.size > 0) {
    photo = await saveUploadedImage(file, `${slug}-avis`);
  }

  product.reviews.push({
    id: `r-${Date.now()}`,
    author,
    rating,
    comment,
    photo,
    date: new Date().toISOString().slice(0, 10),
  });

  await writeStore(store);
  revalidatePath(`/produits/${slug}`);
  redirect(`/admin/produits/${slug}`);
}

export async function removeReview(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const reviewId = String(formData.get("reviewId"));

  const store = await readStore();
  const product = store.products.find((p) => p.slug === slug);
  if (!product) throw new Error("Produit introuvable.");

  product.reviews = product.reviews.filter((r) => r.id !== reviewId);
  await writeStore(store);
  revalidatePath(`/produits/${slug}`);
  redirect(`/admin/produits/${slug}`);
}

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createProduct(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  if (!name) throw new Error("Le nom du produit est requis.");

  const store = await readStore();
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let n = 2;
  while (store.products.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${n++}`;
  }

  const file = formData.get("photo") as File | null;
  const image = file && file.size > 0 ? await saveUploadedImage(file, slug) : "/products/miroir-soleil-laiton-1.svg";

  store.products.push({
    id: `p-${Date.now()}`,
    slug,
    name,
    reference: String(formData.get("reference") || "").trim() || `TCM-${Date.now()}`,
    category: String(formData.get("category") || store.categories[0]?.slug || ""),
    price: Number(formData.get("price") || 0),
    description: String(formData.get("description") || "").trim(),
    availability: (String(formData.get("availability") || "En stock") as Availability),
    images: [image],
    reviews: [],
  });

  await writeStore(store);
  revalidatePath("/produits");
  revalidatePath("/");
  redirect(`/admin/produits/${slug}`);
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  const store = await readStore();
  store.products = store.products.filter((p) => p.slug !== slug);
  await writeStore(store);
  revalidatePath("/produits");
  revalidatePath("/");
  redirect("/admin");
}
