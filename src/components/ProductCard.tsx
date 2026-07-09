import { useContext } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import type { Product } from "../interface/Product";
import { CartContext } from "../contextapi/cartContext";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">

      {/* Product Image */}
      <img
        src={product.imageurl}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      {/* Product Details */}
      <div className="p-5">

        <h2 className="text-2xl font-bold text-gray-800">
          {product.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-5">

          <span className="text-2xl font-bold text-green-700">
            ₹{product.price}
          </span>

          <button
            onClick={() => {
              addToCart(product);
              toast.success(`${product.name} Added Successfully`);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl transition duration-300"
          >
            Add Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;