import { useMemo, useState } from "react";
import {
  FaSearch,
  FaTimesCircle,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { vegItems } from "../data/Veg";
import { nonVegItems } from "../data/NonVeg";
import { dairyItems } from "../data/Dairy";

function SearchBar() {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // ================= ALL PRODUCTS =================

  const allProducts = useMemo(
    () => [
      ...vegItems.map((item) => ({
        ...item,
        category: "veg",
        categoryName: "Vegetables",
      })),

      ...nonVegItems.map((item) => ({
        ...item,
        category: "nonveg",
        categoryName: "Non Veg",
      })),

      ...dairyItems.map((item) => ({
        ...item,
        category: "dairy",
        categoryName: "Dairy",
      })),
    ],
    []
  );

  // ================= SEARCH RESULTS =================

  const filteredProducts = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) {
      return [];
    }

    return allProducts
      .filter((item) =>
        item.name.toLowerCase().includes(searchText)
      )
      .slice(0, 6);
  }, [search, allProducts]);

  // ================= GO TO PRODUCT =================

  const goToProduct = (
    product: (typeof allProducts)[0]
  ) => {
    navigate(
      `/${product.category}?product=${encodeURIComponent(
        product.name
      )}`
    );

    setSearch("");
  };

  // ================= ENTER KEY =================

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      e.key === "Enter" &&
      filteredProducts.length > 0
    ) {
      goToProduct(filteredProducts[0]);
    }

    if (e.key === "Escape") {
      setSearch("");
    }
  };

  return (
    <div className="relative w-full">

      {/* ================= SEARCH INPUT ================= */}

      <div className="relative">

        <FaSearch
          className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
        />

        <input
          type="text"
          placeholder="Search for milk, vegetables, chicken..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          onKeyDown={handleKeyDown}
          className="w-full h-12 sm:h-13 rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-11 text-sm sm:text-base outline-none transition focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-100"
        />

        {/* Clear Search */}

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
            aria-label="Clear search"
          >
            <FaTimesCircle />
          </button>
        )}

      </div>

      {/* ================= SEARCH SUGGESTIONS ================= */}

      {search.trim() !== "" && (

        <div className="absolute left-0 right-0 top-full mt-2 max-h-[420px] overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl z-[100]">

          {/* Search Header */}

          <div className="px-4 py-3 border-b border-gray-100">

            <p className="text-xs font-semibold text-gray-500">
              SEARCH RESULTS
            </p>

          </div>

          {filteredProducts.length > 0 ? (

            <div>

              {filteredProducts.map((item) => (

                <button
                  type="button"
                  key={`${item.category}-${item.id}`}
                  onClick={() =>
                    goToProduct(item)
                  }
                  className="w-full flex items-center gap-3 p-3 text-left hover:bg-green-50 transition border-b border-gray-50 last:border-b-0"
                >

                  {/* Product Image */}

                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-50 rounded-lg overflow-hidden shrink-0">

                    <img
                      src={item.imageurl}
                      alt={item.name}
                      className="w-full h-full object-contain p-1"
                    />

                  </div>

                  {/* Product Details */}

                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-sm text-gray-900 truncate">
                      {item.name}
                    </p>

                    <div className="flex items-center gap-2 mt-1">

                      <span className="text-xs text-gray-500">
                        {item.categoryName}
                      </span>

                      <span className="text-gray-300">
                        •
                      </span>

                      <span className="text-xs font-semibold text-gray-700">
                        ₹{item.price}
                      </span>

                    </div>

                  </div>

                  {/* Arrow */}

                  <FaArrowRight className="text-gray-300 shrink-0" />

                </button>

              ))}

            </div>

          ) : (

            /* ================= NO RESULTS ================= */

            <div className="px-6 py-8 text-center">

              <div className="text-4xl mb-3">
                🔍
              </div>

              <p className="font-semibold text-gray-800">
                No products found
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Try searching for another product.
              </p>

            </div>

          )}

        </div>

      )}

    </div>
  );
}

export default SearchBar;