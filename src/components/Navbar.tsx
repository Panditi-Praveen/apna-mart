import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar";
import { CartContext } from "../contextapi/cartContext";

import {
  FaLeaf,
  FaHome,
  FaShoppingCart,
  FaUser,
  FaCarrot,
  FaBoxOpen,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { GiMeat } from "react-icons/gi";
import { MdLocalDrink } from "react-icons/md";

function Navbar() {
  const { cart } = useContext(CartContext);

  const location = useLocation();

  // ================= CART COUNT =================

  const totalCartItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // ================= ACTIVE LINK =================

  const isActive = (path: string) =>
    location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">

      {/* ================= MAIN NAVBAR ================= */}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between gap-2 sm:gap-4 py-3">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
          >

            <FaLeaf className="text-2xl sm:text-3xl text-green-600" />

            <div>

              <h1 className="text-lg sm:text-2xl font-extrabold text-green-700 leading-none whitespace-nowrap">
                Apna Mart
              </h1>

              <div className="hidden md:flex items-center gap-1 text-xs text-gray-500 mt-1">

                <FaMapMarkerAlt className="text-green-600" />

                <span>
                  Delivery in 10 minutes
                </span>

              </div>

            </div>

          </Link>

          {/* ================= DESKTOP SEARCH ================= */}

          <div className="hidden md:block flex-1 max-w-xl lg:max-w-2xl">
            <SearchBar />
          </div>

          {/* ================= RIGHT ACTIONS ================= */}

          <div className="flex items-center gap-1 sm:gap-3 lg:gap-5">

            {/* Orders */}

            <Link
              to="/order"
              className={`flex items-center justify-center gap-2 w-10 h-10 lg:w-auto lg:h-auto lg:px-2 rounded-lg transition ${
                isActive("/order")
                  ? "text-green-700 bg-green-50"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
              aria-label="Orders"
            >

              <FaBoxOpen className="text-lg" />

              <span className="hidden lg:inline font-medium">
                Orders
              </span>

            </Link>

            {/* Account */}

            <Link
              to="/register"
              className={`flex items-center justify-center gap-2 w-10 h-10 lg:w-auto lg:h-auto lg:px-2 rounded-lg transition ${
                isActive("/register")
                  ? "text-green-700 bg-green-50"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
              aria-label="Account"
            >

              <FaUser className="text-lg" />

              <span className="hidden lg:inline font-medium">
                Account
              </span>

            </Link>

            {/* ================= CART ================= */}

            <Link
              to="/cart"
              className="relative flex items-center justify-center sm:justify-start gap-2 bg-green-600 hover:bg-green-700 text-white w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-xl font-semibold transition"
              aria-label={`My Cart with ${totalCartItems} items`}
            >

              <div className="relative">

                <FaShoppingCart className="text-lg" />

                {totalCartItems > 0 && (

                  <span className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full font-bold">
                    {totalCartItems > 99
                      ? "99+"
                      : totalCartItems}
                  </span>

                )}

              </div>

              <span className="hidden sm:inline whitespace-nowrap">
                {totalCartItems > 0
                  ? `My Cart · ${totalCartItems}`
                  : "My Cart"}
              </span>

            </Link>

          </div>

        </div>

        {/* ================= MOBILE SEARCH ================= */}

        <div className="md:hidden pb-3">
          <SearchBar />
        </div>

        {/* ================= CATEGORY NAVIGATION ================= */}

        <div className="border-t border-gray-100">

          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto py-2 sm:py-3 text-sm font-semibold whitespace-nowrap">

            {/* Home */}

            <Link
              to="/"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                isActive("/")
                  ? "bg-green-50 text-green-700"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
            >

              <FaHome />

              Home

            </Link>

            {/* Vegetables */}

            <Link
              to="/veg"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                isActive("/veg")
                  ? "bg-green-50 text-green-700"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
            >

              <FaCarrot />

              Vegetables

            </Link>

            {/* Non Veg */}

            <Link
              to="/nonveg"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                isActive("/nonveg")
                  ? "bg-green-50 text-green-700"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
            >

              <GiMeat />

              Non-Veg

            </Link>

            {/* Dairy */}

            <Link
              to="/dairy"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                isActive("/dairy")
                  ? "bg-green-50 text-green-700"
                  : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
              }`}
            >

              <MdLocalDrink />

              Dairy

            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;