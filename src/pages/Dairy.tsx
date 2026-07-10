import { useEffect } from "react";
import { dairyItems } from "../data/Dairy";
import ProductCard from "../components/ProductCard";

function Dairy() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant" as ScrollBehavior,
  });
}, []);
  return (
    <div className="bg-blue-50 min-h-screen p-8">
      <h1 className="text-5xl font-bold text-blue-700 mb-10">
        🥛 Dairy Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {dairyItems.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Dairy;