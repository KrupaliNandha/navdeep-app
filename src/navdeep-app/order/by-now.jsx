import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

export default function BuyNow() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ===== STATES =====
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  const [addresses, setAddresses] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    house: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
  });

  // ===== FETCH PRODUCT =====
  useEffect(() => {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const prod = products.find((p) => p.id == id);
    if (prod) {
      setProduct({
        ...prod,
        img: prod.img || prod.images?.[0] || "/images/default.png",
      });
      setQty(prod.qty || 1);
    }
  }, [id]);

  // ===== FETCH ADDRESSES =====
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("userdetails")) || [];
    setAddresses(saved);
  }, []);

  if (!product) return <div>Product not found.</div>;

  // ===== QTY HANDLERS =====
  const increaseQty = () => setQty((q) => q + 1);

  const decreaseQty = () => {
    if (qty > 1) setQty((q) => q - 1);
  };

  // ===== PRICE CALCULATION SINGLE PRODUCT =====
  const unitMRP = product.MRP || product.price;
  const totalMRP = unitMRP * qty;
  const totalPrice = product.price * qty;
  const discount = totalMRP - totalPrice;

  // ===== ADDRESS FORM =====
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const saveAddress = () => {
    const updated = [...addresses, formData];
    setAddresses(updated);
    localStorage.setItem("userdetails", JSON.stringify(updated));
    setIsFormOpen(false);
    setFormData({
      name: "",
      phone: "",
      house: "",
      area: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  const deleteAddress = (index) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      const updated = addresses.filter((_, i) => i !== index);
      setAddresses(updated);
      localStorage.setItem("userdetails", JSON.stringify(updated));
    }
  };
  return (
    <div className="container mx-auto px-5 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* LEFT */}
      <div className="lg:col-span-2 space-y-6">
        {/* PRODUCT */}
        <div className="border p-6 rounded-md">
          <h2 className="text-xl font-bold mb-4 text-center sm:text-left">
            Product Details
          </h2>

          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            <img
              src={product.img}
              alt={product.name}
              className="w-36 h-36 object-contain border rounded"
            />

            <div className="text-center sm:text-left space-y-1">
              <h3 className="font-semibold text-lg">{product.name}</h3>

              <p className="text-gray-600">
                <span className="font-bold text-black">
                  ₹{product.price}
                </span>
                {product.MRP && (
                  <>
                    <del className="ml-2 text-gray-400">₹{unitMRP}</del>
                    <span className="ml-2 text-green-600">
                      {Math.round(((unitMRP - product.price) / unitMRP) * 100)}%
                      Off
                    </span>
                  </>
                )}
              </p>

              {/* QTY */}
              <p className="text-gray-700">Qty: {qty}</p>
              <div className="flex gap-2 justify-center sm:justify-start mt-2">
                <button
                  onClick={decreaseQty}
                  className="px-3 py-1 bg-gray-200 rounded font-bold"
                >
                  -
                </button>
                <button
                  onClick={increaseQty}
                  className="px-3 py-1 bg-gray-200 rounded font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ADDRESS */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4">
            <h2 className="text-xl font-semibold">
              Select Delivery Address
            </h2>
            <button
              onClick={() => setIsFormOpen(true)}
              className="text-[#006faf] font-semibold"
            >
              + ADD NEW ADDRESS
            </button>
          </div>

          {addresses.map((addr, index) => (
            <div
              key={index}
              className="bg-blue-50 border rounded-xl p-5 relative"
            >
              <button
                onClick={() => deleteAddress(index)}
                className="absolute top-3 right-3 text-gray-600 hover:text-red-600"
              >
                <IoMdClose size={20} />
              </button>

              <h3 className="font-semibold text-xl">{addr.name}</h3>
              <p className="text-gray-700">
                {addr.house}, {addr.area}, {addr.city}, {addr.state} -{" "}
                {addr.pincode}
              </p>
              <p>{addr.phone}</p>

              <button
                onClick={() =>
                  navigate("/payment", {
                    state: {
                      product: { ...product, qty },
                      address: addr,
                    },
                  })
                }
                className="mt-4 w-full bg-[#006faf] text-white py-3 rounded-md font-semibold"
              >
                Deliver To This Address
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="border rounded-xl p-5 h-fit space-y-4">
        <h1 className="text-lg font-semibold">Price Details</h1>

        <div className="flex justify-between">
          <span>Total Product Price</span>
          <span>₹{totalMRP}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Total Discount</span>
            <span>- ₹{discount}</span>
          </div>
        )}

        <hr />

        <div className="flex justify-between text-2xl font-semibold">
          <span>Order Total</span>
          <span>₹{totalPrice}</span>
        </div>
      </div>

      {/* ADD ADDRESS MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
          <div className="bg-white w-full sm:w-[400px] p-5 relative">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4"
            >
              <IoMdClose size={24} />
            </button>

            <h2 className="text-xl font-semibold mb-4">
              ADD DELIVERY ADDRESS
            </h2>

            {Object.keys(formData).map((field) => (
              <input
                key={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={field.toUpperCase()}
                className="w-full border p-2 rounded mb-2"
              />
            ))}

            <button
              onClick={saveAddress}
              className="w-full bg-[#006faf] text-white py-3 rounded-md font-semibold mt-2"
            >
              Save Address
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
