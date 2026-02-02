import { Product } from "@/types/product";

interface CollectionPageStructuredDataProps {
  products: Product[];
}

export function CollectionPageStructuredData({
  products
}: CollectionPageStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vitamins & Supplements",
    description:
      "Discover our wide range of high-quality vitamins and supplements for optimal health and wellness.",
    url:
      typeof window !== "undefined"
        ? window.location.href
        : "https://example.com",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "Product",
        position: index + 1,
        name: product.name,
        description: product.description,
        image: product.image,
        offers: {
          "@type": "Offer",
          price: product.price.toString(),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          condition: "https://schema.org/NewCondition"
        }
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
}

interface ProductStructuredDataProps {
  product: Product;
}

export function ProductStructuredData({ product }: ProductStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      "@type": "Offer",
      price: product.price.toString(),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      condition: "https://schema.org/NewCondition"
    },
    brand: {
      "@type": "Brand",
      name: "Health Store"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
}
