export default function ProductCard({ product, onAddToCart, onReject }) {
  return (
    <div className="bg-white dark:bg-blue-200 rounded-xl shadow-lg overflow-hidden p-4 flex flex-col items-center">
      <img
        src={product.img}
        alt={product.name}
        className="w-48 h-48 object-cover mb-4"
      />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{product.name}</h3>
      <p className="text-indigo-600 font-bold mb-4">${product.price}</p>

      <div className="flex space-x-2">
        <button
          onClick={() => onAddToCart(product)}
          className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-500"
        >
          Add
        </button>
        <button
          onClick={() => onReject(product)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
