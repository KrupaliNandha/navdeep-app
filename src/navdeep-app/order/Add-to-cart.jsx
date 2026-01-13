import React, { useEffect, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

export default function Addtocart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadCart = () => {
      const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
      const products = JSON.parse(localStorage.getItem("products")) || [];

      //latest product prices
      const syncedCart = storedCart.map((item) => {
        const latest = products.find((p) => p.id === item.id);
        return latest
          ? { ...item, price: Number(latest.price), MRP: Number(latest.MRP) }
          : item;
      });

      setCart(syncedCart);
      // Update localStorage with synced prices
      localStorage.setItem("cart", JSON.stringify(syncedCart));
    };

    loadCart();
  }, []);

  const updateQty = (id, type) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id !== id) return item;

        if (type === "inc") {
          return { ...item, qty: item.qty + 1 };
        }

        if (type === "dec") {
          if (item.qty > 1) return { ...item, qty: item.qty - 1 };
          return null;
        }

        return item;
      })
      .filter(Boolean);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ===== PRICE CALCULATION MULTIPLE PRODUCT =====
  const totalMRP = cart.reduce((sum, item) => sum + (item.MRP || item.price) * item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalDiscount = totalMRP - totalPrice;

  return (
    <div className="container mx-auto px-5 py-10">
      {/* ***** EMPTY CART MESSAGE ***** */}
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <Link to="/products">
            <button className="mt-4 bg-[#006faf] text-white px-6 py-3 rounded font-semibold">
              Continue Shopping
            </button>
          </Link>
        </div>
      ) : (
        /* ***** CART ITEMS ***** */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ===== LEFT: CART ITEMS ===== */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold mb-2 text-center sm:text-start">
              Product Details
            </h2>

            {cart.map((item) => (
              <div
                key={item.id}
                className="border p-4 rounded-md flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex gap-4 items-center w-full">
                  <img
                    src={item.img || item.images?.[0]}
                    alt={item.name}
                    className="w-32 h-32 object-contain border rounded"
                  />
                  <div className="flex-1 space-y-1">
                    <h2 className="text-xl font-semibold">{item.name}</h2>
                    {/* <div className="font-bold text-lg">₹{item.price * item.qty}</div> */}
                    <p className="text-gray-600">
                      <span className="font-bold text-black">
                        ₹{item.price}
                      </span>
                      {item.MRP && (
                        <>
                          <del className="ml-2 text-gray-400">₹{totalMRP}</del>
                          <span className="ml-2 text-green-600">
                            {Math.round(((totalMRP - item.price) / totalMRP) * 100)}%
                            Off
                          </span>
                        </>
                      )}
                    </p>
                    <p className="text-gray-700">Qty: {item.qty}</p>
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1 bg-gray-200 rounded"
                        onClick={() => updateQty(item.id, "dec")}
                      >
                        -
                      </button>

                      <button
                        className="px-3 py-1 bg-gray-200 rounded"
                        onClick={() => updateQty(item.id, "inc")}
                      >
                        +
                      </button>

                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white px-4 py-2 w-30 rounded-lg text-sm font-semibold flex items-center"
                >
                  <IoCloseOutline className="inline-block mr-1" /> REMOVE
                </button>
              </div>
            ))}
          </div>

          {/* ===== RIGHT: PRICE & PAYMENT BOX ===== */}
          <div className="border rounded-xl p-5 h-fit space-y-4">
            <h1 className="text-lg font-semibold">Price Details</h1>

            <div className="flex justify-between">
              <span>Total Product Price</span>
              <span>₹{totalMRP}</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Total Discount</span>
              <span>- ₹{totalDiscount}</span>
            </div>

            <hr />

            <div className="flex justify-between text-2xl font-semibold">
              <span>Order Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="bg-green-100 text-green-700 p-2 rounded">
              Yay! Your total discount is ₹{totalDiscount}
            </div>

            <Link to="/address">
              <button className="w-full bg-[#006faf] text-white p-3 rounded font-bold">
                Continue
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
