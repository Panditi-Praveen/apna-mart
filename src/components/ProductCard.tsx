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

  return (
    <div
      ref={cardRef}
      className={`rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-500
      ${
        isSelected
          ? "bg-green-50 ring-4 ring-green-500 shadow-2xl scale-105"
          : "bg-white shadow-lg hover:shadow-2xl"
      }`}
    >
      {/* Product Image */}
      <img
        src={product.imageurl}
        alt={product.name}
        className="w-full h-36 sm:h-44 md:h-48 lg:h-52 object-cover"
      />

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          {product.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-auto pt-4">
          <span className="text-2xl font-bold text-green-700">
            ₹{product.price}
          </span>

          <button
            onClick={() => {
              addToCart(product);
              toast.success(`${product.name} Added Successfully`);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition duration-300 text-sm sm:text-base"
          >
            Add Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;