import { useEffect } from "react";
import { vegItems } from "../data/Veg";
import ProductCard from "../components/ProductCard";

function Veg() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant" as ScrollBehavior,
  });
}, []);
  return (
    <div className="bg-green-50 min-h-screen p-8">
      <h1 className="text-5xl font-bold text-green-700 mb-10">
        🥕 Vegetables
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {vegItems.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Veg;