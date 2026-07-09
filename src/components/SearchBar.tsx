import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { vegItems } from "../data/Veg";
import { nonVegItems } from "../data/NonVeg";
import { dairyItems } from "../data/Dairy";

function SearchBar() {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const allProducts = [
    ...vegItems,
    ...nonVegItems,
    ...dairyItems,
  ];

  const filteredProducts = allProducts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  console.log("Search:", search);

console.log(
  filteredProducts.map((p) => p.name)
);

  return (
    <div className="relative">

      <input
        type="text"
        placeholder="Search groceries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-96 border rounded-lg px-4 py-2"
      />

      {search && (
        <div className="absolute w-full bg-white shadow-lg rounded-lg mt-2 z-50 max-h-80 overflow-y-auto">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  if (vegItems.some((v) => v.id === item.id))
                    navigate("/veg");

                  else if (nonVegItems.some((n) => n.id === item.id))
                    navigate("/nonveg");

                  else
                    navigate("/dairy");

                  setSearch("");
                }}
                className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer"
              >
                <img
                  src={item.imageurl}
                  alt={item.name}
                  className="w-12 h-12 rounded object-cover"
                />

                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-green-600">₹{item.price}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="p-4">No Product Found</p>
          )}
          

        </div>
      )}

    </div>
  );
}

export default SearchBar;