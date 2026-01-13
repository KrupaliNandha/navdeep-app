import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

export default function Address() {
    const navigate = useNavigate();

    // ===== STATES =====
    const [addresses, setAddresses] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        house: "",
        area: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [cartItems, setCartItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [totalMRP, setTotalMRP] = useState(0);

    // ===== LOAD CART =====
    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(cart);

        const totalMRP = cart.reduce((sum, item) => sum + (item.MRP || item.price) * item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        setTotalPrice(totalPrice);
        setTotalMRP(totalMRP);
    }, []);

    // ===== FETCH ADDRESSES =====
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("userdetails")) || [];
        setAddresses(saved);
    }, []);

    // ===== VALIDATION =====
    const validateForm = () => {
        let err = {};

        if (!formData.name.trim()) err.name = "Name is required";
        if (!/^\d{10}$/.test(formData.phone)) err.phone = "Phone must be 10 digits";
        if (!formData.house.trim()) err.house = "House is required";
        if (!formData.area.trim()) err.area = "Area is required";
        if (!formData.city.trim()) err.city = "City is required";
        if (!formData.state.trim()) err.state = "State is required";
        if (!/^\d{6}$/.test(formData.pincode)) err.pincode = "Pincode must be 6 digits";

        if (Object.keys(err).length > 0) {
            setErrors(err);
            return false;
        }

        setErrors({});
        return true;
    };

    // ===== SAVE ADDRESS =====
    const saveAddress = () => {
        if (!validateForm()) return;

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
            pincode: ""
        });
    };

    // ===== SELECT ADDRESS & GO TO PAYMENT =====
    const deliverToAddress = (addr) => {
        localStorage.setItem("selectedAddress", JSON.stringify(addr)); // save selected address
        navigate("/payment"); // go to payment page
    };

    // ===== DELETE ADDRESS =====
    const deleteAddress = (index) => {
        if (window.confirm("Are you sure you want to delete this address?")) {
            const updated = addresses.filter((_, i) => i !== index);
            setAddresses(updated);
            localStorage.setItem("userdetails", JSON.stringify(updated));
        }
    };

    return (
        <div className="container py-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Select Delivery Address</h2>
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="text-[#006faf] font-semibold"
                        >
                            + ADD NEW ADDRESS
                        </button>
                    </div>

                    {addresses.map((addr, index) => (
                        <div key={index} className="border rounded-xl p-5 relative">
                            <button
                                onClick={() => deleteAddress(index)}
                                className="absolute top-3 right-3"
                            >
                                <IoMdClose size={18} />
                            </button>

                            <h3 className="font-semibold text-lg">{addr.name}</h3>
                            <p>{addr.house}, {addr.area}, {addr.city}, {addr.state} - {addr.pincode}</p>
                            <p>{addr.phone}</p>

                            <button
                                onClick={() => deliverToAddress(addr)}
                                className="mt-3 w-full bg-[#006faf] text-white py-2 rounded"
                            >
                                Deliver to this Address
                            </button>
                        </div>
                    ))}
                </div>

                {/* RIGHT */}
                <div className="border rounded-xl p-5 h-fit">
                    <h1 className="text-lg font-semibold mb-4">Price Details ({cartItems.length} Item)</h1>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between text-lg font-semibold">
                            <span>Total Product Price</span> <span>+ ₹{totalMRP}</span>
                        </div>
                        <hr />
                        <div className="flex justify-between text-2xl font-semibold">
                            <span>Order Total</span> <span>₹{totalPrice}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ADD ADDRESS MODAL */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
                    <div className="bg-white w-full sm:w-[400px] p-5 relative max-h-full overflow-y-auto">
                        <button
                            onClick={() => setIsFormOpen(false)}
                            className="absolute top-3 right-3"
                        >
                            <IoMdClose size={22} />
                        </button>

                        <h2 className="text-xl font-semibold mb-4">Add Address</h2>

                        <div className="space-y-3">
                            {["name", "phone", "house", "area", "city", "state", "pincode"].map(field => (
                                <div key={field}>
                                    <input
                                        className={`w-full border p-2 rounded ${errors[field] ? "border-red-500" : ""}`}
                                        placeholder={field.toUpperCase()}
                                        type={field === "phone" || field === "pincode" ? "tel" : "text"}
                                        maxLength={field === "phone" ? 10 : field === "pincode" ? 6 : undefined}
                                        value={formData[field]}
                                        onChange={(e) => {
                                            let val = e.target.value;
                                            if (field === "phone" || field === "pincode") {
                                                val = val.replace(/\D/g, "");
                                            }
                                            setFormData({ ...formData, [field]: val });
                                        }}
                                    />
                                    {errors[field] && (
                                        <p className="text-red-500 text-xs">{errors[field]}</p>
                                    )}
                                </div>
                            ))}

                            <button
                                onClick={saveAddress}
                                className="w-full bg-[#006faf] text-white py-3 rounded font-semibold"
                            >
                                Save Address & Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
