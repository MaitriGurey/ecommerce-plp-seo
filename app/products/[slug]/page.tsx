import products from "../../../data/products.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductStructuredData } from "@/components/StructuredData";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8 font-sans max-w-4xl">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-semibold transition-colors">
        ← Back to Products
      </Link>

      <ProductDetail product={product} />

      <ProductStructuredData product={product} />
    </main>
  );
}
