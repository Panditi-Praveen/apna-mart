import { useContext } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../contextapi/OrderContext";

function Order() {
  const { orders } = useContext(OrderContext);

  // ================= EMPTY ORDERS =================

  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex flex-col justify-center items-center px-4 text-center">

        <div className="text-7xl sm:text-8xl">
          📦
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-5">
          No Orders Yet
        </h1>

        <p className="text-gray-500 mt-2">
          You haven't placed any orders yet.
        </p>

        <Link
          to="/"
          className="mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-xl transition"
        >
          Start Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* ================= PAGE HEADER ================= */}

        <div className="mb-8">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            View your recent orders and order details.
          </p>

        </div>

        {/* ================= ORDER LIST ================= */}

        <div className="space-y-6">

          {[...orders].reverse().map((order) => (

            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
            >

              {/* ================= ORDER HEADER ================= */}

              <div className="bg-green-50 border-b border-green-100 px-5 sm:px-6 py-4">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                  <div>

                    <p className="text-xs text-gray-500 font-medium">
                      ORDER ID
                    </p>

                    <h2 className="text-base sm:text-lg font-bold text-gray-900 mt-1">
                      #{order.id}
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {order.date}
                    </p>

                  </div>

                  {/* Order Status */}

                  <div className="flex items-center gap-2">

                    <span className="w-2 h-2 bg-green-500 rounded-full" />

                    <span className="bg-green-100 text-green-700 text-xs sm:text-sm px-4 py-2 rounded-full font-bold">
                      ORDER PLACED
                    </span>

                  </div>

                </div>

              </div>

              {/* ================= ORDER CONTENT ================= */}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-5 sm:p-6">

                {/* ================= PRODUCTS ================= */}

                <div className="lg:col-span-2">

                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Items in this order
                  </h3>

                  <div className="space-y-3">

                    {order.items.map((item) => (

                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 border border-gray-100 rounded-xl p-3"
                      >

                        {/* Product */}

                        <div className="flex items-center gap-3 min-w-0">

                          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-lg overflow-hidden shrink-0">

                            <img
                              src={item.imageurl}
                              alt={item.name}
                              className="w-full h-full object-contain p-1"
                            />

                          </div>

                          <div className="min-w-0">

                            <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                              {item.name}
                            </h4>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                              Qty: {item.quantity}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                              ₹{item.price} each
                            </p>

                          </div>

                        </div>

                        {/* Item Total */}

                        <p className="text-sm sm:text-base font-bold text-gray-900 shrink-0">
                          ₹{(
                            item.price * item.quantity
                          ).toFixed(2)}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

                {/* ================= ORDER DETAILS ================= */}

                <div className="bg-gray-50 rounded-xl p-5 h-fit">

                  <h3 className="text-lg font-bold text-gray-900 mb-5">
                    Order Details
                  </h3>

                  <div className="space-y-4 text-sm">

                    {/* Customer */}

                    <div>

                      <p className="text-xs text-gray-500">
                        Customer
                      </p>

                      <p className="font-semibold text-gray-900 mt-1">
                        {order.name}
                      </p>

                    </div>

                    {/* Mobile */}

                    <div>

                      <p className="text-xs text-gray-500">
                        Mobile
                      </p>

                      <p className="font-semibold text-gray-900 mt-1">
                        {order.mobile}
                      </p>

                    </div>

                    {/* Delivery Address */}

                    <div>

                      <p className="text-xs text-gray-500">
                        Delivery Address
                      </p>

                      <p className="font-medium text-gray-700 mt-1 leading-relaxed break-words">
                        {order.address}
                      </p>

                    </div>

                    {/* Payment */}

                    <div>

                      <p className="text-xs text-gray-500">
                        Payment Method
                      </p>

                      <div className="flex items-center gap-2 mt-1">

                        <span>
                          {order.paymentMode === "UPI"
                            ? "📱"
                            : "💵"}
                        </span>

                        <p className="font-semibold text-gray-900">
                          {order.paymentMode === "UPI"
                            ? "UPI Payment"
                            : "Cash on Delivery"}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* ================= TOTAL ================= */}

                  <div className="border-t border-gray-200 mt-5 pt-5">

                    <div className="flex justify-between items-center">

                      <span className="font-bold text-gray-900">
                        Total Amount
                      </span>

                      <span className="text-xl font-bold text-green-700">
                        ₹{order.amount.toFixed(2)}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

              {/* ================= ORDER FOOTER ================= */}

              <div className="border-t border-gray-100 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                <div className="flex items-center gap-2 text-sm text-gray-500">

                  <span>
                    ⚡
                  </span>

                  <span>
                    Your order is being prepared for delivery.
                  </span>

                </div>

                <Link
                  to="/"
                  className="text-sm font-bold text-green-700 hover:text-green-800"
                >
                  Order More →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Order;