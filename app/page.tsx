import products from "../data/products.json";
import { PriceFilter } from "@/components/PriceFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { NoResults } from "@/components/NoResults";
import { CollectionPageStructuredData } from "@/components/StructuredData";

type SearchParams = {
  minPrice?: string;
  maxPrice?: string;
};

export default function Home({ searchParams }: { searchParams: SearchParams }) {
  const minPrice = parseInt(searchParams.minPrice || "0") || 0;
  const maxPrice = parseInt(searchParams.maxPrice || "Infinity") || Infinity;

  const filteredProducts = products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );

  return (
    <main className="page">
      <h1 className="text-3xl font-bold text-center mb-8">
        Vitamins & Supplements
      </h1>

      <PriceFilter minPrice={minPrice} maxPrice={maxPrice} />

      {filteredProducts.length === 0 ? (
        <NoResults />
      ) : (
        <ProductGrid products={filteredProducts} />
      )}

      <CollectionPageStructuredData products={filteredProducts} />
    </main>
  );
}
