import Image from "next/image";
import { Product } from "@/types/product";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  return (
    <article className="text-center">
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={300}
        className="object-cover rounded-lg mb-6 mx-auto shadow-lg"
        priority
      />
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-2xl font-bold text-blue-600 mb-4">₹{product.price}</p>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
        {product.description}
      </p>
    </article>
  );
}
