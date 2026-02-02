import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="w-full mb-3 h-48 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover rounded-md"
          loading="lazy"
        />
      </div>
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <p className="text-xl font-bold text-blue-600 mb-2">₹{product.price}</p>
      <p
        className="text-gray-600 text-sm mb-4 overflow-hidden"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical"
        }}>
        {product.description}
      </p>
      <Link
        href={`/products/${product.slug}`}
        className="inline-block px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
        View Details
      </Link>
    </article>
  );
}
