// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import CartIcon from "./CartIcon";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md sticky top-0 z-50 dark:bg-gray-800">
      <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">E-Shop</h1>
      <div className="flex items-center space-x-4">
        <Link
          to="/login"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
        >
          Login
        </Link>
        <CartIcon />
      </div>
    </nav>
  );
}
