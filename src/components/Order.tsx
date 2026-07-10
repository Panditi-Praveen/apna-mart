import { useContext } from "react";
import { OrderContext } from "../contextapi/OrderContext";

function Order() {
  const { orders } = useContext(OrderContext);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <h1 className="text-3xl font-bold text-gray-500">
          No Orders Yet 🛒
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        📦 My Orders
      </h1>

      <div className="max-w-6xl mx-auto space-y-8">

        {orders.map((order) => (

          <div
            key={order.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >

            <div className="bg-green-600 text-white flex justify-between items-center px-6 py-4">

              <div>
                <h2 className="text-xl font-bold">
                  Order #{order.id}
                </h2>

                <p className="text-sm">
                  {order.date}
                </p>
              </div>

              <span className="bg-white text-green-600 px-4 py-2 rounded-full font-bold">
                PLACED
              </span>

            </div>

            <div className="grid md:grid-cols-2 gap-8 p-6">

              {/* Products */}

              <div>

                <h2 className="text-2xl font-bold mb-4">
                  🛒 Ordered Products
                </h2>

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center justify-between border rounded-lg p-3 mb-3"
                  >

                    <div className="flex items-center gap-4">

                      <img
                        src={item.imageurl}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      <div>

                        <h3 className="font-bold">
                          {item.name}
                        </h3>

                        <p>
                          Qty : {item.quantity}
                        </p>

                      </div>

                    </div>

                    <h3 className="font-bold text-green-700">
                      ₹{item.price * item.quantity}
                    </h3>

                  </div>

                ))}

              </div>

              {/* Order Details */}

              <div>

                <h2 className="text-2xl font-bold mb-4">
                  📋 Order Details
                </h2>

                <div className="space-y-3">

                  <p>
                    <b>Name :</b> {order.name}
                  </p>

                  <p>
                    <b>Mobile :</b> {order.mobile}
                  </p>

                  <p>
                    <b>Address :</b> {order.address}
                  </p>

                  <p>
                    <b>Payment :</b> {order.paymentMode}
                  </p>

                  <hr />

                  <div className="flex justify-between text-xl font-bold">

                    <span>Total Amount</span>

                    <span className="text-green-700">
                      ₹{order.amount.toFixed(2)}
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default Order;