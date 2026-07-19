import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../contextapi/cartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // ================= BILL CALCULATION =================

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 499 || subtotal === 0 ? 0 : 35;

  const gst = subtotal * 0.05;

  const savings = subtotal >= 500 ? subtotal * 0.1 : 0;

  const grandTotal =
    subtotal + deliveryCharge + gst - savings - discount;

  // ================= COUPON =================

  const applyCoupon = () => {
    if (!coupon.trim()) {
      alert("Please enter a coupon code");
      return;
    }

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

  // ================= EMPTY CART =================

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex flex-col justify-center items-center px-4 text-center">

        <div className="text-7xl sm:text-8xl">
          🛒
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-5">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mt-2">
          Add your favourite groceries to start shopping.
        </p>

        <Link
          to="/"
          className="mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-xl transition"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* ================= HEADER ================= */}

        <div className="mb-6">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            My Cart
          </h1>

          <p className="text-gray-500 mt-2">
            {cart.length} {cart.length === 1 ? "product" : "products"} in your cart
          </p>

        </div>

        {/* ================= FREE DELIVERY BANNER ================= */}

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">

          <div className="flex items-center gap-3">

            <span className="text-2xl">
              🚚
            </span>

            <div>
              <h2 className="font-bold text-green-700">
                {subtotal >= 499
                  ? "You unlocked FREE delivery!"
                  : "Free delivery on orders above ₹499"}
              </h2>

              {subtotal < 499 && (
                <p className="text-sm text-gray-600 mt-1">
                  Add ₹{(499 - subtotal).toFixed(2)} more to get free delivery.
                </p>
              )}
            </div>

          </div>

        </div>

        {/* ================= MAIN CART ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* ================= CART ITEMS ================= */}

          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:shadow-md transition"
              >

                {/* Product Information */}

                <div className="flex items-center gap-4 min-w-0">

                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">

                    <img
                      src={item.imageurl}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />

                  </div>

                  <div className="min-w-0">

                    <div className="inline-block bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-1 rounded mb-2">
                      ⚡ 10 MINS
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-gray-900">
                      {item.name}
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2">
                      {item.description}
                    </p>

                    <p className="text-base sm:text-lg font-bold text-gray-900 mt-2">
                      ₹{item.price}
                    </p>

                  </div>

                </div>

                {/* Quantity Controls */}

                <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-3">

                  <div className="flex items-center border border-green-600 rounded-lg overflow-hidden">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-9 h-9 text-green-700 font-bold hover:bg-green-50 transition"
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span className="w-10 text-center font-bold text-green-700">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="w-9 h-9 text-green-700 font-bold hover:bg-green-50 transition"
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>

                  </div>

                  <p className="font-bold text-gray-900">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs sm:text-sm text-red-500 hover:text-red-700 font-medium"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* ================= BILL DETAILS ================= */}

          <div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 lg:sticky lg:top-28">

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Bill Details
              </h2>

              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Item Total</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">

                  <span>Delivery Fee</span>

                  <span
                    className={
                      deliveryCharge === 0
                        ? "text-green-600 font-semibold"
                        : ""
                    }
                  >
                    {deliveryCharge === 0
                      ? "FREE"
                      : `₹${deliveryCharge.toFixed(2)}`}
                  </span>

                </div>

                <div className="flex justify-between text-gray-600">
                  <span>GST (5%)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>

                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Offer Savings</span>
                    <span>- ₹{savings.toFixed(2)}</span>
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span>- ₹{discount.toFixed(2)}</span>
                  </div>
                )}

              </div>

              <div className="border-t border-gray-200 my-5" />

              <div className="flex justify-between items-center">

                <span className="text-lg font-bold">
                  Grand Total
                </span>

                <span className="text-xl sm:text-2xl font-bold">
                  ₹{Math.max(0, grandTotal).toFixed(2)}
                </span>

              </div>

              {/* ================= SAVINGS ================= */}

              {(savings > 0 || discount > 0) && (

                <div className="bg-green-50 text-green-700 font-semibold text-sm rounded-lg p-3 mt-4">

                  🎉 You saved ₹{(savings + discount).toFixed(2)} on this order!

                </div>

              )}

              {/* ================= COUPON ================= */}

              <div className="mt-6">

                <h3 className="font-semibold text-gray-900 mb-3">
                  Apply Coupon
                </h3>

                <div className="flex gap-2">

                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="min-w-0 flex-1 border border-gray-300 rounded-lg px-3 py-3 outline-none focus:border-green-600"
                  />

                  <button
                    onClick={applyCoupon}
                    className="border border-green-600 text-green-700 hover:bg-green-50 font-bold px-4 rounded-lg transition"
                  >
                    APPLY
                  </button>

                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Try SAVE50, WELCOME20 or APNA100
                </p>

              </div>

              {/* ================= DELIVERY ================= */}

              <div className="bg-gray-50 rounded-xl p-4 mt-6">

                <div className="flex gap-3">

                  <span>
                    ⚡
                  </span>

                  <div>

                    <h3 className="font-bold text-sm text-gray-900">
                      Delivery in 10 minutes
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Your groceries will arrive fresh and fast.
                    </p>

                  </div>

                </div>

              </div>

              {/* ================= CHECKOUT ================= */}

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white py-4 rounded-xl mt-6 text-base font-bold transition"
              >
                Proceed to Checkout · ₹{Math.max(0, grandTotal).toFixed(2)}
              </button>

              <button
                onClick={clearCart}
                className="w-full text-red-500 hover:text-red-700 py-3 mt-2 text-sm font-semibold transition"
              >
                Clear Cart
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;