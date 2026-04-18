"use client";
import { ClockIcon, SearchIcon, TrendingUpIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/product-card";
import { ProductType } from "@/app/types";
import { useEffect, useMemo, useState } from "react";

export default function ProductExplorer({
  products,
}: {
  products: ProductType[];
}) {
  const [sortBy, setSortBy] = useState<"trending" | "recent" | "newest">(
    "trending",
  );
  const [searchQuery, setSearchQuery] = useState("");
  // const [filteredProducts, setFilteredProducts] = useState<ProductType[]>(products);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (searchQuery.length > 0) {
      filtered = filtered.filter((product) =>
        product.name
          .toLocaleLowerCase()
          .includes(searchQuery.toLocaleLowerCase()),
      );
    }

    switch (sortBy) {
      case "trending":
        return filtered.sort((a, b) => b.voteCount - a.voteCount);
      case "recent":
        return filtered.sort(
          (a, b) =>
            new Date(b.createAt || "").getTime() -
            new Date(a.createAt || "").getTime(),
        );
      case "newest":
        return filtered.sort(
          (a, b) =>
            new Date(b.createAt || "").getTime() -
            new Date(a.createAt || "").getTime(),
        );
      default:
        return filtered;
    }
  }, [searchQuery, products, sortBy]);

  /*  Para evitar re-rendizados por useEffect + useState mejor usar useMemo
useEffect(() => {
  if (searchQuery.length > 0) {
    const filteredProductsResult = products.filter((product) =>
    product.name
    .toLocaleLowerCase()
    .includes(searchQuery.toLocaleLowerCase()),
  );
  setFilteredProducts(filteredProductsResult);
  }else{
    setFilteredProducts(products);
}
}, [searchQuery,products]);
*/

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8 ">
        <div className="flex-1 relative ">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
          <Input
            type="text"
            placeholder="Search products . . ."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={sortBy === "trending" ? "default" : "outline"}
            onClick={() => setSortBy("trending")}
          >
            <TrendingUpIcon className="size-4" />
            Trending
          </Button>
          <Button
            variant={sortBy === "recent" ? "default" : "outline"}
            onClick={() => setSortBy("recent")}
          >
            <ClockIcon className="size-4" />
            Recent
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredProducts.length} products
        </p>
      </div>
      <div className="grid-wrapper">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
