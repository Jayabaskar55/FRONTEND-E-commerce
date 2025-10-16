// src/pages/Home.jsx
import { useState } from "react";
import Navbar from "../components/Navbar";
import FilterSort from "../components/FilterSort";
import ProductCard from "../components/ProductCard"; // import the card component
import { products } from "../assets/products";

export default function Home() {
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Example functions for buttons
  const handleAddToCart = (product) => {
    console.log("Added:", product);
  };
  const handleReject = (product) => {
    console.log("Rejected:", product);
  };

  return (
    <div className="min-h-screen bg-black transition-colors duration-700">
      <Navbar />

      {/* Hero / Title */}
      <section className="py-16 text-center">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
          My Products
        </h1>
        <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
          Welcome to my website ✨
        </p>
      </section>

      {/* Filter & Sort */}
      <div className="mb-8 px-4 md:px-10">
        <FilterSort products={products} setFilteredProducts={setFilteredProducts} />
      </div>

      {/* Product Grid */}
      <section className="py-8 px-4 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onReject={handleReject}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
