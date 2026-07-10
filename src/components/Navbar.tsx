import { Link } from "react-router-dom";
import { useState } from "react";

import {
  FaLeaf,
  FaHome,
  FaShoppingCart,
  FaUser,
  FaCarrot,
  FaBars,
  FaTimes,
  FaBoxOpen,
} from "react-icons/fa";

import { GiMeat } from "react-icons/gi";
import { MdLocalDrink } from "react-icons/md";

import SearchBar from "./SearchBar";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Row */}
        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <FaLeaf className="text-3xl text-green-600" />

            <h1 className="text-2xl font-bold text-green-700">
              Apna Mart
            </h1>
          </Link>

          {/* Desktop Search */}
          <div className="hidden lg:block w-[420px]">
            <SearchBar />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 font-semibold">

            <Link
              to="/"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <FaHome />
              Home
            </Link>

            <Link
              to="/veg"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <FaCarrot />
              Veg
            </Link>

            <Link
              to="/nonveg"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <GiMeat />
              Non-Veg
            </Link>

            <Link
              to="/dairy"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <MdLocalDrink />
              Dairy
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <FaShoppingCart />
              Cart
            </Link>

            <Link
              to="/order"
              className="flex items-center gap-2 hover:text-green-600 transition"
            >
              <FaBoxOpen />
              Orders
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <FaUser />
              Register
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Search */}
        <div className="lg:hidden pb-4">
          <SearchBar />
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-4 pb-5 font-semibold">

            <Link to="/" onClick={() => setMenuOpen(false)}>
              🏠 Home
            </Link>

            <Link to="/veg" onClick={() => setMenuOpen(false)}>
              🥕 Veg
            </Link>

            <Link to="/nonveg" onClick={() => setMenuOpen(false)}>
              🍗 Non-Veg
            </Link>

            <Link to="/dairy" onClick={() => setMenuOpen(false)}>
              🥛 Dairy
            </Link>

            <Link to="/cart" onClick={() => setMenuOpen(false)}>
              🛒 Cart
            </Link>

            <Link to="/order" onClick={() => setMenuOpen(false)}>
              📦 Orders
            </Link>

            <Link to="/register" onClick={() => setMenuOpen(false)}>
              👤 Register
            </Link>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;