import { Link } from "react-router-dom";
import { IoIosContact } from "react-icons/io";
import { TbShoppingBag } from "react-icons/tb";
import SearchBar from "./SearchBar";
import { HiBars3BottomRight, HiXMark } from "react-icons/hi2"; // Added close icon
import { CartDrawer } from "../Layout/CartDrawer";
import { useState } from "react";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // Added state for mobile menu

  return (
    <>
      <nav className="container mx-auto flex flex-wrap items-center justify-between py-4 px-4 md:px-6">
        {/* Logo */}
        <div className="shrink-0">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-gray-800 hover:text-red-600 transition-colors"
            aria-label="Go to homepage"
          >
            Rabbit
          </Link>
        </div>

        {/* Desktop Navigation — hidden on mobile */}
        <div className="hidden md:flex md:space-x-8 lg:space-x-10">
          <Link
            to="/"
            className="text-gray-700 hover:text-red-600 font-medium transition-colors"
          >
            MEN
          </Link>
          <Link
            to="/shop"
            className="text-gray-700 hover:text-red-600 font-medium transition-colors"
          >
            WOMEN
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-red-600 font-medium transition-colors"
          >
            TOP WEAR
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-red-600 font-medium transition-colors"
          >
            BOTTOM WEAR
          </Link>
        </div>

        {/* Desktop Actions: Icons + Search */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {/* Contact Icon */}
          <Link
            to="/contact"
            className="text-gray-700 hover:text-red-600 text-2xl transition-colors"
            aria-label="Contact Us"
          >
            <IoIosContact />
          </Link>

          {/* Cart Button with Badge */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative cursor-pointer text-gray-700 hover:text-red-600 text-2xl transition-colors focus:outline-none"
            aria-label="Open shopping cart"
          >
            <TbShoppingBag className="h-6 w-6" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              4
            </span>
          </button>

          {/* Search Bar — desktop only */}
          <div className="max-w-xs lg:max-w-md">
            <SearchBar />
          </div>
        </div>

        {/* Mobile Actions: Icons + Toggle */}
        <div className="flex md:hidden items-center space-x-4">
          {/* Contact Icon */}
          <Link
            to="/contact"
            className="text-gray-700 hover:text-red-600 text-2xl transition-colors"
            aria-label="Contact Us"
          >
            <IoIosContact />
          </Link>

          {/* Cart Button with Badge */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative cursor-pointer text-gray-700 hover:text-red-600 text-2xl transition-colors focus:outline-none"
            aria-label="Open shopping cart"
          >
            <TbShoppingBag className="h-6 w-6" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              4
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 hover:text-red-600 text-2xl p-1 focus:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <HiXMark className="h-6 w-6" />
            ) : (
              <HiBars3BottomRight className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu — Slides down under navbar */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
          <div className="space-y-4 mb-4">
            <Link
              to="/"
              className="block text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              MEN
            </Link>
            <Link
              to="/shop"
              className="block text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              WOMEN
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              TOP WEAR
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              BOTTOM WEAR
            </Link>
          </div>

          {/* Mobile Search Bar */}
          <div className="pt-2">
            <SearchBar />
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
    </>
  );
}
