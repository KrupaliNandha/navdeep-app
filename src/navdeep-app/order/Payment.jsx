import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function PaymentMethod() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const buyNowProduct = state?.product;
  const buyNowAddress = state?.address;

  const [selected, setSelected] = useState("online");
  const [items, setItems] = useState([]);
  const [basePrice, setBasePrice] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
    pincode: ""
  });

  /* LOAD CART / BUY NOW */
  useEffect(() => {
    const data = buyNowProduct
      ? [buyNowProduct]
      : JSON.parse(localStorage.getItem("cart")) || [];

    setItems(data);

    const price = data.reduce(
      (acc, item) => acc + Number(item.price) * item.qty,
      0
    );

    setBasePrice(price);
  }, [buyNowProduct]);

  /* DISCOUNT LOGIC */
  useEffect(() => {
    const disc = Math.round(basePrice * 0.02);
    setDiscount(disc);
    setFinalPrice(selected === "online" ? basePrice - disc : basePrice - disc);
  }, [selected, basePrice]);

  /* CARD VALIDATION */
  const validateCard = () => {
    const cardNumber = card.number.replace(/\s/g, "");

    if (cardNumber.length !== 16) {
      alert("❌ Card number must be 16 digits");
      return false;
    }

    if (!card.name.trim()) {
      alert("❌ Card holder name required");
      return false;
    }

    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
      alert("❌ Expiry must be MM/YY");
      return false;
    }

    const month = Number(card.expiry.split("/")[0]);
    if (month < 1 || month > 12) {
      alert("❌ Invalid expiry month");
      return false;
    }

    if (!/^\d{3}$/.test(card.cvv)) {
      alert("❌ CVV must be 3 digits");
      return false;
    }

    if (!/^\d{6}$/.test(card.pincode)) {
      alert("❌ Pincode must be 6 digits");
      return false;
    }

    return true;
  };

  /* PLACE ORDER */
  const handleOrder = async () => {
    if (selected === "online" && !validateCard()) return;

    setIsProcessing(true);

    try {
      let addressData = buyNowAddress;
      if (!addressData) {
        const userArr = JSON.parse(localStorage.getItem("userdetails")) || [];
        addressData = userArr[0] || {};
      }

      const cleanItems = items.map(item => ({
        id: item.id,
        name: item.name,
        img: item.img,
        route: item.route,
        price: item.price,
        MRP: item.MRP,
        qty: item.qty
      }));

      const orderData = {
        id: Date.now().toString(),
        items: cleanItems,
        address: addressData,
        payment: {
          method: selected,
          status: selected === "cod" ? "pending" : "paid"
        },
        summary: {
          basePrice,
          discount,
          finalPrice
        },
        createdAt: new Date().toISOString()
      };

      const res = await axios.post(
        "http://localhost:5002/orders",
        orderData,
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      // ✅ Axios success means no error thrown
      // Optional status check
      if (res.status !== 201 && res.status !== 200) {
        throw new Error("Order not created");
      }

      alert("✅ Order Placed Successfully");

      if (!buyNowProduct) {
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("storage"));
      }

      navigate("/");
    } catch (error) {
      alert("❌ Server Error");
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* LEFT */}
      <div className="lg:col-span-2 border rounded p-5 space-y-4">
        <h2 className="text-xl font-semibold">Select Payment Method</h2>

        <div
          onClick={() => setSelected("cod")}
          className={`border p-4 rounded cursor-pointer ${selected === "cod" ? "bg-blue-50 border-blue-500" : ""
            }`}
        >
          Cash on Delivery — ₹{basePrice}
        </div>

        <div
          onClick={() => setSelected("online")}
          className={`border p-4 rounded cursor-pointer ${selected === "online" ? "bg-blue-50 border-blue-500" : ""
            }`}
        >
          Pay Online — ₹{finalPrice}
          <p className="text-green-600 text-sm">Save 2%</p>
        </div>

        {selected === "online" && (
          <div className="border rounded p-4 bg-gray-50 space-y-3">
            <input
              placeholder="Card Number (16 digits)"
              maxLength={19}
              value={card.number}
              onChange={(e) => {
                let v = e.target.value.replace(/\D/g, "");
                v = v.match(/.{1,4}/g)?.join(" ") || "";
                setCard({ ...card, number: v });
              }}
              className="w-full border p-2 rounded"
            />

            <input
              placeholder="Card Holder Name"
              value={card.name}
              onChange={(e) =>
                setCard({ ...card, name: e.target.value })
              }
              className="w-full border p-2 rounded uppercase"
            />

            <div className="flex gap-3">
              <input
                placeholder="MM/YY"
                maxLength={5}
                value={card.expiry}
                onChange={(e) => {
                  let v = e.target.value.replace(/\D/g, "");
                  if (v.length >= 4) v = v.slice(0, 3) + "/" + v.slice(3);
                  setCard({ ...card, expiry: v });
                }}
                className="w-full border p-2 rounded"
              />

              <input
                placeholder="CVV"
                type="password"
                maxLength={3}
                value={card.cvv}
                onChange={(e) =>
                  setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })
                }
                className="w-full border p-2 rounded"
              />
            </div>

            <input
              placeholder="Pincode (6 digits)"
              maxLength={6}
              value={card.pincode}
              onChange={(e) =>
                setCard({
                  ...card,
                  pincode: e.target.value.replace(/\D/g, "")
                })
              }
              className="w-full border p-2 rounded"
            />
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="border rounded p-5 h-fit">
        <div className="flex justify-between">
          <span>Total Price</span>
          <span>₹{basePrice}</span>
        </div>

        <div className="flex justify-between text-green-600">
          <span>Discount</span>
          <span>- ₹{discount}</span>
        </div>

        <hr className="my-2" />

        <div className="flex justify-between font-bold text-lg">
          <span>Order Total</span>
          <span>₹{finalPrice}</span>
        </div>

        <button
          onClick={handleOrder}
          disabled={isProcessing}
          className="w-full mt-4 bg-blue-600 text-white py-3 rounded"
        >
          {isProcessing ? "Processing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
