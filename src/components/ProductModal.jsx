/* eslint-disable no-unused-vars */
// src/components/ProductModal.jsx
import { motion } from "framer-motion";

export default function ProductModal({ product, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl p-6 w-96 relative"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-900">
          ✕
        </button>
        <img src={product.img} alt={product.name} className="w-full h-64 object-cover rounded-lg"/>
        <h2 className="text-2xl font-bold mt-4 text-gray-900 dark:text-white">{product.name}</h2>
        <p className="text-indigo-600 font-bold mt-2">${product.price}</p>
        <p className="mt-2 text-gray-700 dark:text-gray-300">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        </p>
        <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
          Add to Cart
        </button>
      </motion.div>
    </motion.div>
  );
}
