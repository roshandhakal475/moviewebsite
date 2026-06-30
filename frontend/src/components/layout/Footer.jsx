import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-red-600">MovieFlix</h2>

            <p className="mt-4 text-gray-400">
              Watch unlimited movies and TV shows anytime, anywhere.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-xl mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-red-500 cursor-pointer transition">
                Home
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                Movies
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                TV Shows
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                Trending
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-xl mb-4">Categories</h3>

            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-red-500 cursor-pointer transition">
                Action
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                Comedy
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                Adventure
              </li>
              <li className="hover:text-red-500 cursor-pointer transition">
                Animation
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-xl mb-4">Follow Us</h3>

            <div className="flex gap-4">
              <FaFacebook
                className="hover:text-red-500 cursor-pointer transition"
                size={24}
              />
              <FaInstagram
                className="hover:text-red-500 cursor-pointer transition"
                size={24}
              />
              <FaTwitter
                className="hover:text-red-500 cursor-pointer transition"
                size={24}
              />
              <FaYoutube
                className="hover:text-red-500 cursor-pointer transition"
                size={24}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 MovieFlix. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
