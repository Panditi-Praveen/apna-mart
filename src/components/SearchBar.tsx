import { useState } from "react";
import { FaSearch, FaTimesCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { vegItems } from "../data/Veg";
import { nonVegItems } from "../data/NonVeg";
import { dairyItems } from "../data/Dairy";

function SearchBar() {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const allProducts = [
    ...vegItems.map((item) => ({ ...item, category: "veg" })),
    ...nonVegItems.map((item) => ({ ...item, category: "nonveg" })),
    ...dairyItems.map((item) => ({ ...item, category: "dairy" })),
  ];

  const filteredProducts = allProducts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const goToProduct = (product: (typeof allProducts)[0]) => {
    navigate(
      `/${product.category}?product=${encodeURIComponent(product.name)}`
    );

    setSearch("");
  };

  return (
    <div className="relative w-full max-w-xl">

      {/* Search Input */}
      <div className="relative">

        {/* Search Icon */}
        <FaSearch
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search Milk, Chicken, Paneer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && filteredProducts.length > 0) {
              goToProduct(filteredProducts[0]);
            }
          }}
          className="w-full h-12 rounded-xl border border-gray-300 pl-11 pr-11 outline-none transition duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-300"
        />

        {/* Clear Button */}
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
          >
            <FaTimesCircle />
          </button>
        )}

      </div>

      {/* Suggestions */}
      {search.trim() !== "" && (
        <div
          className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-2xl z-50"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={`${item.category}-${item.id}`}
                onClick={() => goToProduct(item)}
                className="flex items-center justify-between gap-3 p-3 cursor-pointer hover:bg-green-50 transition-all duration-300"
              >
                <img
                  src={item.imageurl}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover border"
                />

                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {item.name}
                  </p>

                  <p className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full inline-block capitalize mt-1">
                    {item.category}
                  </p>
                </div>

                <span className="font-bold text-green-700 text-lg">
                  ₹{item.price}
                </span>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">
              No Product Found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;