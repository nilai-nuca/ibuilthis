"use client"
import { ProductType } from "@/app/types";
import AdminProductCard from "./admin-product-card";

export default function AdminProductList ({products}:{products:ProductType[]}) {
  return (
    <div className="space-y-4">
      {products.map((product)=>(
        <AdminProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}


