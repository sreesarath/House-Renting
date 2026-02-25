import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Top */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-semibold text-white tracking-wide">
            RentHouse
          </h1>

          <p className="text-sm text-gray-400">
            Find your perfect stay anywhere in the world.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center flex-wrap gap-8 mt-6 text-sm">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>

          <Link to="/houses" className="hover:text-white transition">
            Houses
          </Link>

          <Link to="/favorites" className="hover:text-white transition">
            Favorites
          </Link>

          <Link to="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} RentHouse. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;