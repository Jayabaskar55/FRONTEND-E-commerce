// src/components/OrderSummary.jsx

export default function OrderSummary({ orderedItems, rejectedItems }) {
  return (
    <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-inner">
      <h2 className="text-2xl font-bold mb-4">Order Status</h2>

      {/* Ordered Items Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-green-700 dark:text-green-300 mb-2">
          Ordered ({orderedItems.length})
        </h3>
        {orderedItems.length > 0 ? (
          <ul className="space-y-2">
            {orderedItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center space-x-4 p-2 rounded-md bg-green-100 dark:bg-green-900 border-l-4 border-green-500"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-green-800 dark:text-green-200">{item.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No items ordered yet.</p>
        )}
      </div>

      {/* Rejected Items Section */}
      <div>
        <h3 className="text-xl font-semibold text-red-700 dark:text-red-300 mb-2">
          Rejected ({rejectedItems.length})
        </h3>
        {rejectedItems.length > 0 ? (
          <ul className="space-y-2">
            {rejectedItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center space-x-4 p-2 rounded-md bg-red-100 dark:bg-red-900 border-l-4 border-red-500"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-red-800 dark:text-red-200">{item.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No items rejected yet.</p>
        )}
      </div>
    </div>
  );
}
