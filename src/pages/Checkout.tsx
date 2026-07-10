import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

import { CartContext } from "../contextapi/cartContext";
import { OrderContext } from "../contextapi/OrderContext";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState("COD");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 499 || subtotal === 0 ? 0 : 35;
  const gst = subtotal * 0.05;
  const finalAmount = subtotal + deliveryCharge + gst;

  const placeOrder = async() => {
    if (!name || !mobile || !address) {
      alert("Please fill all the details.");
      return;
    }

    if (!name || !mobile || !email || !address) {
  Swal.fire({
    icon: "warning",
    title: "Missing Details",
    text: "Please fill all the details.",
  });
  return;
}

    addOrder({
  id: Date.now(),
  name,
  mobile,
  address,
  paymentMode,
  amount: finalAmount,
  date: new Date().toLocaleString(),
  items: cart,
});
const orderId = Date.now();

try {
  await emailjs.send(
    "service_szassgi",
    "template_9ym2h04",
    {
      customer_name: name,
      customer_email: email,
      mobile: mobile,
      order_id: orderId,
      amount: finalAmount.toFixed(2),
      payment: paymentMode,
      address: address,
    },
    "sCQILwxmlQ9Y73LW9"
  );

  console.log("Email Sent Successfully");
} catch (error) {
  console.error(error);

  Swal.fire({
    icon: "error",
    title: "Email Error",
    text: "Unable to send confirmation email.",
  });

  return;
}

    Swal.fire({
  title: "✅ Order Placed!",
  html: `
    <h3>Your order has been placed successfully.</h3>
    <br>
    <b>Order ID:</b> ${Date.now()}
  `,
  icon: "success",
  showCancelButton: true,
  confirmButtonText: "📦 View Orders",
  cancelButtonText: "🏠 Home",
  confirmButtonColor: "#16a34a",
  cancelButtonColor: "#ef4444",
  allowOutsideClick: false,
}).then((result) => {
  clearCart();

  if (result.isConfirmed) {
    navigate("/order");
  } else {
    navigate("/");
  }
}); // Change to "/" if you don't have an Order page
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[550px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          Checkout
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="border w-full p-3 rounded mb-4"
        />
        <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="border w-full p-3 rounded mb-4"
/>

        <textarea
          rows={4}
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border w-full p-3 rounded mb-6"
        />

        <div className="bg-gray-100 rounded-xl p-5 mb-6">
          <h2 className="text-2xl font-bold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Delivery</span>

            <span
              className={
                deliveryCharge === 0 ? "text-green-600 font-bold" : ""
              }
            >
              {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
            </span>
          </div>

          <div className="flex justify-between mb-2">
            <span>GST (5%)</span>
            <span>₹{gst.toFixed(2)}</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-2xl font-bold">
            <span>Total</span>
            <span>₹{finalAmount.toFixed(2)}</span>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-3">
          Select Payment Method
        </h2>

        <div className="space-y-3 mb-6">

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="COD"
              checked={paymentMode === "COD"}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="UPI"
              checked={paymentMode === "UPI"}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
            UPI Payment
          </label>

        </div>

        {paymentMode === "UPI" && (
          <div className="border rounded-xl p-5 text-center bg-gray-50 mb-6">

            <h3 className="text-lg font-bold mb-3">
              Scan QR to Pay ₹{finalAmount.toFixed(2)}
            </h3>

            <div className="flex justify-center mb-4">
              <QRCode
                value={`upi://pay?pa=8309957523@ybl&pn=ApnaMart&am=${finalAmount.toFixed(
                  2
                )}&cu=INR`}
                size={180}
              />
            </div>

            <p className="font-medium">
              UPI ID:
              <span className="text-blue-600">
                {" "}8309957523@ybl
              </span>
            </p>

            <p className="text-gray-500 mt-2">
              Supports Google Pay, PhonePe, Paytm & BHIM
            </p>

          </div>
        )}

        <button
          onClick={placeOrder}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg font-bold"
        >
          Place Order
        </button>

      </div>
    </div>
  );
}

export default Checkout;