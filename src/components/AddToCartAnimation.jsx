/* eslint-disable no-unused-vars */
// src/components/AddToCartAnimation.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AddToCartAnimation({ productImg, cartPosition }) {
  const [fly, setFly] = useState(false);

  const handleFly = () => {
    setFly(true);
    setTimeout(() => setFly(false), 800); // reset after animation
  };

  return (
    <>
      <button
        onClick={handleFly}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
      >
        Add to Cart
      </button>

      <AnimatePresence>
        {fly && (
          <motion.img
            src={productImg}
            alt="product"
            className="w-16 h-16 rounded-full fixed top-1/2 left-1/2 z-50 pointer-events-none"
            initial={{ x: 0, y: 0, scale: 1 }}
            animate={{
              x: cartPosition.x - window.innerWidth / 2,
              y: cartPosition.y - window.innerHeight / 2,
              scale: 0.2,
              rotate: 360,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
