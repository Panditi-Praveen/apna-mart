import { useEffect } from "react";
import { vegItems } from "../data/Veg";
import ProductCard from "../components/ProductCard";

function Veg() {
  // Scroll to top when Vegetables page opens
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant" as ScrollBehavior,
    });
  }, []);

  return (
    <div className="min-h-screen bg-green-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">

        {/* ================= PAGE HEADER ================= */}

        <div className="mb-6 sm:mb-8 lg:mb-10">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-700">
            🥕 Vegetables
          </h1>

          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Fresh vegetables picked for quality and delivered directly to your
            doorstep.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {vegItems.length} products available
          </p>

        </div>

        {/* ================= PRODUCT GRID ================= */}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">

          {vegItems.map((item) => (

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

export default Veg;