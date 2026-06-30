import React from "react";
import { FaBars, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-red-600 cursor-pointer">
          MovieFlix
        </h1>

        {/* Navigation */}
        <nav className="text-white hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-red-500 transition">
            Home
          </Link>
          <Link to="/movies" className="hover:text-red-500 transition">
            Movies
          </Link>
          <Link to="#" className="hover:text-red-500 transition">
            TV Shows
          </Link>
          <Link to="#" className="hover:text-red-500 transition">
            Trending
          </Link>
          <Link to="#" className="hover:text-red-500 transition">
            My List
          </Link>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-5">
          <FaSearch className="cursor-pointer hover:text-red-500" size={20} />

          <Link
            to="/signin"
            className="hidden md:block bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold transition"
          >
            Sign In
          </Link>

          <FaBars className="md:hidden cursor-pointer" size={24} />
        </div>
      </div>
    </header>
  );
};

export default Header;
