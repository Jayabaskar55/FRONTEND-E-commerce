// src/components/CartIcon.jsx
import { FaShoppingCart } from "react-icons/fa";

export default function CartIcon() {
  return (
    <div className="relative cursor-pointer">
      <FaShoppingCart size={28} className="text-gray-700" />
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        3
      </span>
    </div>
  );
}
