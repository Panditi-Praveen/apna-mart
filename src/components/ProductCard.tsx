import { useContext, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import type { Product } from "../interface/Product";
import { CartContext } from "../contextapi/cartContext";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useContext(CartContext);

  const [searchParams] = useSearchParams();

  const cardRef = useRef<HTMLDivElement>(null);

  const searchedProduct = searchParams.get("product");

  const isSelected =
    searchedProduct?.toLowerCase() === product.name.toLowerCase();

  useEffect(() => {
    if (isSelected) {
      setTimeout(() => {
        cardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 300);
    }
  }, [isSelected]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div
      ref={cardRef}
      className={`group relative bg-white border rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300
      ${
        isSelected
          ? "border-green-500 ring-2 ring-green-500 shadow-xl"
          : "border-gray-200 hover:border-green-300 hover:shadow-lg"
      }`}
    >
      {/* Delivery Badge */}
      <div className="absolute top-2 left-2 z-10 bg-gray-100 text-gray-700 text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-md">
        ⚡ 10 MINS
      </div>

      {/* Product Image */}
      <div className="relative bg-gray-50 overflow-hidden">
        <img
          src={product.imageurl}
          alt={product.name}
          className="w-full h-32 sm:h-40 md:h-44 object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">

        {/* Product Name */}
        <h2 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2">
          {product.name}
        </h2>

        {/* Product Description */}
        <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2 min-h-[32px]">
          {product.description}
        </p>

        {/* Price and Add Button */}
        <div className="flex justify-between items-end gap-2 mt-auto pt-4">

          <div>
            <p className="text-xs text-gray-500">
              Price
            </p>

            <span className="text-base sm:text-lg font-bold text-gray-900">
              ₹{product.price}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="border border-green-600 text-green-700 bg-green-50 hover:bg-green-600 hover:text-white font-bold px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm transition-all duration-300 active:scale-95"
          >
            ADD
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;