import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Store, Product } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "store.json");

export async function readStore(): Promise<Store> {
  const raw = await readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as Store;
}

export async function writeStore(store: Store): Promise<void> {
  await writeFile(DB_PATH, JSON.stringify(store, null, 2) + "\n", "utf-8");
}

export async function getCategories() {
  const store = await readStore();
  return store.categories;
}

export async function getProducts() {
  const store = await readStore();
  return store.products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const store = await readStore();
  return store.products.find((p) => p.slug === slug);
}

export async function getCategoryBySlug(slug: string) {
  const store = await readStore();
  return store.categories.find((c) => c.slug === slug);
}
