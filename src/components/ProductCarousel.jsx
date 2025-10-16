// src/components/ProductCarousel.jsx
import ProductCard from "./ProductCard";
import { products } from "../assets/products";

export default function ProductCarousel() {
  return (
    <div className="flex-shrink-0 w-64 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md transition-all">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
