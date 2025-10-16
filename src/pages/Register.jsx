/* eslint-disable no-unused-vars */
// src/pages/Register.jsx
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    toast.success("Account Created 🎉");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-pink-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
      <motion.div
        className="w-full max-w-md bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-pink-600 dark:text-pink-400">
          Create Account
        </h2>
        <form className="space-y-5" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-pink-500 outline-none dark:bg-gray-700 dark:text-white"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-pink-500 outline-none dark:bg-gray-700 dark:text-white"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-pink-500 outline-none dark:bg-gray-700 dark:text-white"
          />
          <motion.button
            type="submit"
            className="w-full py-3 rounded-lg bg-pink-600 text-white font-semibold hover:bg-pink-500 transition"
            whileTap={{ scale: 0.95 }}
          >
            Register
          </motion.button>
        </form>
        <p className="mt-5 text-center text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
