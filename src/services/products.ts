import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { products } from "@/data/products";
import type { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  if (!db) return products;

  const snapshot = await getDocs(collection(db, "products"));
  if (snapshot.empty) return products;
  return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }) as Product);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((product) => product.slug === slug);
}
