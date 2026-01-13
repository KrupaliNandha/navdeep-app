import { useEffect, useState } from "react";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderOpenMap, setOrderOpenMap] = useState({});
  const [productOpenMap, setProductOpenMap] = useState({});

  // ===== FETCH ORDERS =====
  useEffect(() => {
    axios.get("http://localhost:5002/orders")
      .then((res) => {
        setOrders(res.data);
      })
      .catch(() => {
        alert("Failed to load orders");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // ===== TOGGLES =====
  const toggleOrderDetails = (id) => {
    setOrderOpenMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleProductLink = (id) => {
    setProductOpenMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // ===== CANCEL ORDER =====
  const handleCancelOrder = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;



    await axios.patch(`http://localhost:5002/orders/${id}`,
      {
        payment: { status: "cancelled" },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );


    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, payment: { ...o.payment, status: "cancelled" } }
          : o
      )
    );
  };

  // ===== SUMMARY FALLBACK =====
  const calculateSummary = (items) => {
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    return {
      finalPrice: totalPrice,
    };
  };

  if (loading) return <p className="text-center py-10">Loading orders...</p>;
  if (!orders.length) return <p className="text-center py-10">No Orders Found</p>;

  return (
    <div className="container mx-auto py-8 space-y-6">
      <h1 className="text-2xl font-bold">My Orders</h1>

      {orders.map((order) => {
        const summary = order.summary || calculateSummary(order.items);

        return (
          <div key={order.id} className="border rounded-lg p-5 space-y-4">
            {/* HEADER */}
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">Order ID: {order.id}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded text-sm font-semibold ${order.payment.status === "paid"
                  ? "bg-green-100 text-green-700"
                  : order.payment.status === "cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                  }`}
              >
                {order.payment.status.toUpperCase()}
              </span>
            </div>

            {/* ITEMS */}
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4 items-center border-b pb-3">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded object-cover"
                />

                <div className="flex-1">
                  <p className="font-semibold text-xl">{item.name}</p>
                  <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                </div>

                <button
                  onClick={() =>
                    !orderOpenMap[order.id]
                      ? toggleOrderDetails(order.id)
                      : toggleProductLink(order.id)
                  }
                >
                  {productOpenMap[order.id] ? (
                    <FaChevronDown />
                  ) : (
                    <FaChevronRight />
                  )}
                </button>
              </div>
            ))}

            {/* ORDER DETAILS */}
            {orderOpenMap[order.id] && (
              <>
                {/* ADDRESS */}
                <div className="bg-gray-50 p-3 rounded">
                  <div className="flex gap-2 items-center font-semibold text-xl">
                    <IoLocationSharp /> Delivery Address
                  </div>

                  <p>{order.address?.name}</p>
                  <p>{order.address?.phone}</p>
                  <p className="text-gray-600">
                    {order.address?.house}, {order.address?.area},{" "}
                    {order.address?.city}, {order.address?.state} -{" "}
                    {order.address?.pincode}
                  </p>
                </div>

                {/* PRICE */}
                <div className="border-t pt-3 space-y-1">


                  <div className="flex justify-between font-bold text-lg">
                    <span>Order Total</span>
                    <span>₹{summary.finalPrice}</span>
                  </div>
                </div>

                {/* PAYMENT */}
                <p className="text-gray-600">
                  Payment Method:{" "}
                  <span className="font-semibold">
                    {order.payment.method.toUpperCase()}
                  </span>
                </p>

                {/* CANCEL */}
                {["pending", "paid"].includes(order.payment.status) && (
                  <button
                    onClick={() => handleCancelOrder(order.id)}
                    className="w-full border border-red-500 text-red-500 py-2 rounded font-semibold hover:bg-red-50"
                  >
                    Cancel Order
                  </button>
                )}
              </>
            )}

            {/* PRODUCT LINK */}
            {productOpenMap[order.id] && (
              <Link to="/products">
                <div className="border-2 rounded border-[#006faf] text-center text-[#006faf] font-semibold p-3">
                  All Products
                </div>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
