import { useState } from "react";
import ProductCard from "./ProductCard";
import OrderSummary from "./OrderSummary";

const productsData = [
  { id: 1, name: "Product A", price: 29.99, img: "path/to/imgA.jpg", status: "available" },
  { id: 2, name: "Product B", price: 49.99, img: "path/to/imgB.jpg", status: "available" },
];

export default function ProductPage() {
  const [products] = useState(productsData);
  const [orderedItems, setOrderedItems] = useState([]);
  const [rejectedItems, setRejectedItems] = useState([]);

  const handleAddToCart = (product) => {
    setOrderedItems([...orderedItems, { ...product, status: "ordered" }]);
  };

  const handleReject = (product) => {
    setRejectedItems([...rejectedItems, { ...product, status: "rejected" }]);
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            onReject={handleReject}
          />
        ))}
      </div>

      <OrderSummary orderedItems={orderedItems} rejectedItems={rejectedItems} />
    </div>
  );
}
