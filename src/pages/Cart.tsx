import { useContext, useState } from "react";

import { CartContext } from "../contextapi/cartContext";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const [coupon, setCoupon] = useState("");
const [discount, setDiscount] = useState(0);

  const deliveryCharge = subtotal >= 499 || subtotal === 0 ? 0 : 35;
  const gst = subtotal * 0.05;
  const savings = subtotal >= 500 ? subtotal * 0.1 : 0;
  const grandTotal =
  subtotal + deliveryCharge + gst - savings - discount;

  

const applyCoupon = () => {
  if (coupon.toUpperCase() === "SAVE50") {
    setDiscount(50);
    alert("Coupon Applied! ₹50 Discount");
  } else if (coupon.toUpperCase() === "WELCOME20") {
    const value = subtotal * 0.2;
    setDiscount(value);
    alert("20% Discount Applied");
  } else if (coupon.toUpperCase() === "APNA100") {
    if (subtotal >= 1000) {
      setDiscount(100);
      alert("₹100 Discount Applied");
    } else {
      alert("Minimum order ₹1000");
    }
  } else {
    setDiscount(0);
    alert("Invalid Coupon");
  }
};

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-7xl">🛒</h1>

        <h2 className="text-3xl font-bold mt-4">
          Your Cart is Empty
        </h2>

        <Link
          to="/"
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8">

      <h1 className="text-5xl font-bold mb-8">
        🛒 My Shopping Cart
      </h1>

      {/* Free Delivery Banner */}

      <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-4 mb-8">
        <h2 className="text-xl font-bold text-yellow-700">
          🎉 Free Delivery on Orders Above ₹499
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Left Side */}

        <div className="lg:col-span-2 space-y-6">

          {cart.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center"
            >

              <div className="flex gap-5 items-center">

                <img
                  src={item.imageurl}
                  alt={item.name}
                  className="w-28 h-28 rounded-xl object-cover"
                />

                <div>

                  <h2 className="text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500">
                    {item.description}
                  </p>

                  <p className="text-green-700 text-xl font-bold mt-2">
                    ₹{item.price}
                  </p>

                </div>

              </div>

              <div className="text-center">

                <div className="flex items-center gap-3 justify-center">

                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white w-9 h-9 rounded-full"
                  >
                    -
                  </button>

                  <span className="text-xl font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-green-600 hover:bg-green-700 text-white w-9 h-9 rounded-full"
                  >
                    +
                  </button>

                </div>

                <p className="mt-4 font-bold text-lg">
                  ₹{item.price * item.quantity}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 mt-3"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Right Side */}

        <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-24 h-fit">

          <h2 className="text-3xl font-bold mb-8">
            🧾 Order Summary
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Charge</span>

              <span className={deliveryCharge === 0 ? "text-green-600 font-bold" : ""}>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{gst.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Your Savings</span>
              <span>- ₹{savings.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-blue-600">
  <span>Coupon Discount</span>
  <span>- ₹{discount.toFixed(2)}</span>
</div>

            <hr />

            <div className="flex justify-between text-3xl font-bold">
              <span>Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>

          </div>

          <div className="bg-green-50 rounded-xl p-4 mt-8">

            <h3 className="font-bold text-green-700">
              🚚 Delivery in 10 Minutes
            </h3>

            <p className="text-sm text-gray-600 mt-2">
              Your groceries will arrive fresh and fast.
            </p>

          </div>

          <div className="mt-6">

            <input
  type="text"
  placeholder="Coupon Code"
  value={coupon}
  onChange={(e) => setCoupon(e.target.value)}
  className="w-full border rounded-xl p-3"
/>

            <button
  onClick={applyCoupon}
  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl mt-3"
>
  Apply Coupon
</button>

          </div>

          <button
  onClick={() => {
    console.log("Checkout button clicked");
    navigate("/checkout");
  }}
  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl mt-8 text-lg font-bold"
>
  Proceed To Checkout
</button>

          <button
            onClick={clearCart}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl mt-4"
          >
            Clear Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cart;