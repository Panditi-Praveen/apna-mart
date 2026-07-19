import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

import { CartContext } from "../contextapi/cartContext";
import { OrderContext } from "../contextapi/OrderContext";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState("COD");
  const [locationLoading, setLocationLoading] = useState(false);

  // ================= BILL CALCULATION =================

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge =
    subtotal >= 499 || subtotal === 0 ? 0 : 35;

  const gst = subtotal * 0.05;

  const finalAmount =
    subtotal + deliveryCharge + gst;

  // ================= CURRENT LOCATION =================

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      Swal.fire({
        icon: "error",
        title: "Location Not Supported",
        text: "Your browser does not support location services.",
      });
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } =
          position.coords;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);
        console.log("Accuracy:", accuracy);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );

          if (!response.ok) {
            throw new Error(
              "Unable to fetch address"
            );
          }

          const data = await response.json();

          if (data.display_name) {
            setAddress(data.display_name);
          } else {
            setAddress(
              `Latitude: ${latitude}, Longitude: ${longitude}`
            );
          }

          if (accuracy > 500) {
            Swal.fire({
              icon: "info",
              title: "Approximate Location",
              text: `Your device location accuracy is approximately ${Math.round(
                accuracy
              )} meters. Please check and edit the delivery address if needed.`,
            });
          }
        } catch (error) {
          console.error(
            "Reverse Geocoding Error:",
            error
          );

          setAddress(
            `Latitude: ${latitude}, Longitude: ${longitude}`
          );

          Swal.fire({
            icon: "warning",
            title: "Address Not Found",
            text: "Your GPS location was found, but the full address could not be loaded. Please enter your address manually.",
          });
        } finally {
          setLocationLoading(false);
        }
      },

      (error) => {
        setLocationLoading(false);

        console.error(
          "Geolocation Error:",
          error
        );

        let errorMessage =
          "Unable to get your current location.";

        if (error.code === 1) {
          errorMessage =
            "Location permission was denied. Please allow location access in your browser.";
        } else if (error.code === 2) {
          errorMessage =
            "Your current location is unavailable. Please try again.";
        } else if (error.code === 3) {
          errorMessage =
            "Location request timed out. Please try again.";
        }

        Swal.fire({
          icon: "error",
          title: "Location Error",
          text: errorMessage,
        });
      },

      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };

  // ================= PLACE ORDER =================

  const placeOrder = async () => {
    if (
      !name.trim() ||
      !mobile.trim() ||
      !email.trim() ||
      !address.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Details",
        text: "Please fill all the details.",
      });
      return;
    }

    if (cart.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Cart is Empty",
        text: "Please add products before placing your order.",
      });
      return;
    }

    const orderId = Date.now();

    addOrder({
      id: orderId,
      name,
      mobile,
      address,
      paymentMode,
      amount: finalAmount,
      date: new Date().toLocaleString(),
      items: cart,
    });

    // ================= EMAIL CONFIRMATION =================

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

      console.log(
        "Email Sent Successfully"
      );
    } catch (error) {
      console.error(
        "Email Error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Email Error",
        text: "Unable to send confirmation email.",
      });

      return;
    }

    // ================= SUCCESS POPUP =================

    Swal.fire({
      title: "Order Placed!",
      html: `
        <p>Your order has been placed successfully.</p>
        <br>
        <b>Order ID:</b> ${orderId}
      `,
      icon: "success",
      showCancelButton: true,
      confirmButtonText: "View Orders",
      cancelButtonText: "Home",
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#6b7280",
      allowOutsideClick: false,
    }).then((result) => {
      clearCart();

      if (result.isConfirmed) {
        navigate("/order");
      } else {
        navigate("/");
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* ================= PAGE HEADER ================= */}

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your delivery and payment details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* ================= LEFT SIDE ================= */}

          <div className="lg:col-span-2 space-y-6">

            {/* ================= DELIVERY DETAILS ================= */}

            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                  1
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Delivery Details
                  </h2>

                  <p className="text-sm text-gray-500">
                    Enter your contact and delivery information.
                  </p>
                </div>
              </div>

              {/* ================= FORM ================= */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Name */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-green-600"
                  />
                </div>

                {/* Mobile */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-green-600"
                  />
                </div>

                {/* Email */}

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-green-600"
                  />
                </div>

                {/* ================= ADDRESS ================= */}

                <div className="sm:col-span-2">

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">

                    <label className="block text-sm font-semibold text-gray-700">
                      Delivery Address
                    </label>

                    <button
                      type="button"
                      onClick={
                        useCurrentLocation
                      }
                      disabled={
                        locationLoading
                      }
                      className="text-left sm:text-right text-sm font-semibold text-green-700 hover:text-green-800 disabled:text-gray-400 disabled:cursor-not-allowed"
                    >
                      {locationLoading
                        ? "📍 Getting your location..."
                        : "📍 Use My Current Location"}
                    </button>

                  </div>

                  <textarea
                    rows={4}
                    placeholder="House number, street, area, city..."
                    value={address}
                    onChange={(e) =>
                      setAddress(
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-green-600 resize-none"
                  />

                  <p className="text-xs text-gray-500 mt-2">
                    Please verify your house or flat number and landmark after using your current location.
                  </p>

                </div>

              </div>
            </div>

            {/* ================= PAYMENT METHOD ================= */}

            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                  2
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Payment Method
                  </h2>

                  <p className="text-sm text-gray-500">
                    Choose how you would like to pay.
                  </p>
                </div>

              </div>

              {/* ================= COD ================= */}

              <label
                className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition ${
                  paymentMode === "COD"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >

                <div className="flex items-center gap-3">

                  <span className="text-2xl">
                    💵
                  </span>

                  <div>
                    <p className="font-bold text-gray-900">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>

                </div>

                <input
                  type="radio"
                  value="COD"
                  checked={
                    paymentMode === "COD"
                  }
                  onChange={(e) =>
                    setPaymentMode(
                      e.target.value
                    )
                  }
                  className="accent-green-600 w-4 h-4"
                />

              </label>

              {/* ================= UPI ================= */}

              <label
                className={`flex items-center justify-between border rounded-xl p-4 mt-4 cursor-pointer transition ${
                  paymentMode === "UPI"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >

                <div className="flex items-center gap-3">

                  <span className="text-2xl">
                    📱
                  </span>

                  <div>
                    <p className="font-bold text-gray-900">
                      UPI Payment
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay securely using any UPI app.
                    </p>
                  </div>

                </div>

                <input
                  type="radio"
                  value="UPI"
                  checked={
                    paymentMode === "UPI"
                  }
                  onChange={(e) =>
                    setPaymentMode(
                      e.target.value
                    )
                  }
                  className="accent-green-600 w-4 h-4"
                />

              </label>

              {/* ================= UPI QR ================= */}

              {paymentMode === "UPI" && (

                <div className="border border-green-200 rounded-2xl p-5 sm:p-6 text-center bg-green-50 mt-5">

                  <h3 className="text-lg font-bold text-gray-900">
                    Scan QR to Pay
                  </h3>

                  <p className="text-2xl font-bold text-green-700 mt-2">
                    ₹{finalAmount.toFixed(2)}
                  </p>

                  <div className="flex justify-center my-5">

                    <div className="bg-white p-4 rounded-xl">

                      <QRCode
                        value={`upi://pay?pa=8309957523@ybl&pn=ApnaMart&am=${finalAmount.toFixed(
                          2
                        )}&cu=INR`}
                        size={180}
                      />

                    </div>

                  </div>

                  <p className="text-sm text-gray-600">
                    UPI ID
                  </p>

                  <p className="font-bold text-blue-600">
                    8309957523@ybl
                  </p>

                  <p className="text-xs text-gray-500 mt-3">
                    Supports Google Pay, PhonePe, Paytm and BHIM
                  </p>

                </div>

              )}

            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}

          <div>

            {/* ================= ORDER SUMMARY ================= */}

            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 lg:sticky lg:top-28">

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Order Summary
              </h2>

              {/* ================= ITEMS ================= */}

              <div className="mt-5 space-y-4 max-h-64 overflow-y-auto">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-3"
                  >

                    <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden shrink-0">

                      <img
                        src={item.imageurl}
                        alt={item.name}
                        className="w-full h-full object-contain p-1"
                      />

                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="font-semibold text-sm text-gray-900 truncate">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>

                    </div>

                    <p className="text-sm font-bold text-gray-900">
                      ₹
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>

                  </div>

                ))}

              </div>

              {/* ================= BILL ================= */}

              <div className="border-t border-gray-200 mt-5 pt-5 space-y-4 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>
                    Item Total
                  </span>

                  <span>
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">

                  <span>
                    Delivery Fee
                  </span>

                  <span
                    className={
                      deliveryCharge === 0
                        ? "text-green-600 font-bold"
                        : ""
                    }
                  >
                    {deliveryCharge === 0
                      ? "FREE"
                      : `₹${deliveryCharge.toFixed(
                          2
                        )}`}
                  </span>

                </div>

                <div className="flex justify-between text-gray-600">

                  <span>
                    GST (5%)
                  </span>

                  <span>
                    ₹{gst.toFixed(2)}
                  </span>

                </div>

              </div>

              {/* ================= TOTAL ================= */}

              <div className="border-t border-gray-200 mt-5 pt-5 flex justify-between items-center">

                <span className="text-lg font-bold text-gray-900">
                  Total
                </span>

                <span className="text-2xl font-bold text-gray-900">
                  ₹{finalAmount.toFixed(2)}
                </span>

              </div>

              {/* ================= DELIVERY ================= */}

              <div className="bg-green-50 rounded-xl p-4 mt-5">

                <div className="flex gap-3">

                  <span>
                    ⚡
                  </span>

                  <div>

                    <p className="font-bold text-sm text-green-700">
                      Delivery in 10 Minutes
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Your groceries will arrive fresh and fast.
                    </p>

                  </div>

                </div>

              </div>

              {/* ================= PLACE ORDER ================= */}

              <button
                onClick={placeOrder}
                className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white py-4 rounded-xl mt-6 text-base font-bold transition"
              >
                {paymentMode === "COD"
                  ? `Place Order · ₹${finalAmount.toFixed(
                      2
                    )}`
                  : `Pay & Place Order · ₹${finalAmount.toFixed(
                      2
                    )}`}
              </button>

              <p className="text-xs text-gray-400 text-center mt-3">
                By placing your order, you agree to Apna Mart's terms.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;