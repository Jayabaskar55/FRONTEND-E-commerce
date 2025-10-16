// src/components/FilterSort.jsx
import { useState, useEffect } from "react";

export default function FilterSort({ products, setFilteredProducts }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = ["All", "Smartphone", "Laptop", "Headphones", "Smartwatch", "Camera"];

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (category !== "All") {
      filtered = filtered.filter((p) => p.name.includes(category));
    }

    // Sort products
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (sort === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "name-desc") filtered.sort((a, b) => b.name.localeCompare(a.name));

    setFilteredProducts(filtered);
  }, [category, sort, products, setFilteredProducts]);

  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-6 px-4 md:px-10 space-y-4 md:space-y-0">
      {/* Filter */}
      <div className="flex items-center space-x-2">
        <label className="font-semibold text-blue-600 dark:text-orange-400 text-2xl">
          Category:
        </label>
        <select
          className="px-3 py-1 rounded border-2 border-purple-500 dark:border-pink-600 bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div className="flex items-center space-x-2">
        <label className="font-semibold text-blue-600 dark:text-orange-400 text-2xl">Sort By:</label>
        <select
          className="px-3 py-1 rounded border-2 border-purple-500 dark:border-pink-600 bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="name-asc">Name: A → Z</option>
          <option value="name-desc">Name: Z → A</option>
        </select>
      </div>
    </div>
  );
}
