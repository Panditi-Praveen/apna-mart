import { useEffect } from "react";
import { nonVegItems } from "../data/NonVeg";
import ProductCard from "../components/ProductCard";

function NonVeg() {
  // Scroll to top when Non-Veg page opens
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant" as ScrollBehavior,
    });
  }, []);

  return (
    <div className="min-h-screen bg-red-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">

        {/* ================= PAGE HEADER ================= */}

        <div className="mb-6 sm:mb-8 lg:mb-10">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-red-700">
            🍗 Non-Vegetarian
          </h1>

          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Fresh chicken, fish and other non-vegetarian products delivered
            directly to your doorstep.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {nonVegItems.length} products available
          </p>

        </div>

        {/* ================= PRODUCT GRID ================= */}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">

          {nonVegItems.map((item) => (

            <ProductCard
              key={item.id}
              product={item}
            />

          ))}

        </div>

      </div>

    </div>
  );
}

export default NonVeg;