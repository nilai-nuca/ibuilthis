// no sería necesario porque solo se usa en FeaturedProducts y ya está cacheado, lo cual cachea a sus componentes, incluido este.

"use cache"
import { db } from "@/db";
import { products } from "@/db/schema";
import { desc, eq } from "drizzle-orm";



export async function getFeaturedProducts() {
  
  const productsData = await db
    .select()
    .from (products)
    .where(eq(products.status,"approved"))
    .orderBy(desc(products.voteCount));
    

  console.log(productsData)

  return productsData;
}