import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuShoppingCart } from "react-icons/lu";
import { FaAnglesRight } from "react-icons/fa6";
import { LiaRupeeSignSolid } from "react-icons/lia";
import IrrigationProducts from "../../Irrigation-Products";
import { useNavigate } from "react-router-dom";


export default function YHoseFilter() {
    const [product, setProduct] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();


    useEffect(() => {
        // 🔹 Get the products from localStorage
        const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

        // 🔹 Find the product with id = 2
        const productData = storedProducts.find((item) => item.id === 13);

        // ✅ Update state so UI shows latest data
        setProduct(productData);

        if (productData) {
            // Ensure images array exists
            if (!productData.images) productData.images = [productData.img];
            setProduct(productData);
        }
    }, []);

    const handleBuyNow = () => {
        // Add product to localStorage if not already there
        const cart = JSON.parse(localStorage.getItem("products")) || [];
        const existing = cart.find((c) => c.id === product.id);

        if (!existing) {
            cart.push({
                ...product,
                qty: 1,
                img: product.img,
            });
            localStorage.setItem("products", JSON.stringify(cart));
        }

        // Navigate to BuyNow page with product ID
        navigate(`/bynow/${product.id}`);
    };

    if (!product) return <p className="text-center py-10 text-xl">Loading...</p>;

    return (
        <div>
            {/* ================= Section 1 : Back Link ================= */}
            <Link to="/products">
                <div className="">
                    <div className="container flex gap-5 cursor-pointer group transition-all duration-300 sm:flex-row flex-col items-center">

                        {/* Image */}
                        <div className="relative flex items-center">
                            <img
                                src={product.images[currentIndex]}
                                alt="Filter"
                                className="object-contain h-28 w-28 p-4 transition-transform duration-300 lg:group-hover:translate-x-24 border-2 border-[#00000080] rounded-full"
                            />

                            <span className="absolute left-0 top-1/2 -translate-y-1/2 opacity-0 lg:group-hover:opacity-100 transition-all duration-300 text-2xl font-semibold">
                                ← Back
                            </span>
                        </div>

                        {/* Text */}
                        <div className="space-y-4 text-center sm:text-left transition-transform duration-300 lg:group-hover:translate-x-24">
                            <h1 className="text-3xl sm:text-4xl font-semibold">
                                Green Cap Sprinkler
                            </h1>
                            <div className="border-b-4 border-[#006faf] w-24 sm:w-32 mx-auto sm:mx-0"></div>
                        </div>
                    </div>
                </div>
            </Link>

            {/* ================= Section 2 : Product Images + Info ================= */}
            <div className="container flex flex-col lg:flex-row gap-10">

                {/* ===== Left: Thumbnails / Main Image ===== */}
                <div className="flex flex-col lg:flex-row gap-6 w-full lg:w-1/2">

                    {/* Thumbnails */}
                    <div className="flex flex-row lg:flex-col gap-3 justify-center lg:justify-start order-2 lg:order-1">
                        {product.images.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`border p-1 transition
                  ${currentIndex === index
                                        ? "border-[#006FAF] ring-2 ring-[#006FAF]"
                                        : "border-gray-300"
                                    }`}
                            >
                                <img
                                    src={img}
                                    alt={`thumbnail-${index}`}
                                    className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
                                />
                            </button>
                        ))}
                    </div>

                    {/* Main Image */}
                    <div className="order-1 w-full lg:w-3/4 flex justify-center items-center border border-gray-100 p-2">
                        <img
                            src={product.images[currentIndex]}
                            alt={product.name}
                            className="object-contain max-h-[400px] sm:max-h-[500px] lg:max-h-[550px] w-full"
                        />
                    </div>
                </div>

                {/* ===== Right: Product Info ===== */}
                <div className="w-full lg:w-1/2 space-y-5 text-center lg:text-left">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
                        {product.name}
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-full mx-auto lg:mx-0">
                        Green Cap Sprinkler is a micro irrigation sprinkler designed to provide uniform
                        water distribution across crops, gardens, lawns, and nursery areas. It ensures
                        efficient irrigation by delivering water evenly, helping to improve plant growth
                        while minimizing water wastage.
                    </p>

                    <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-full mx-auto lg:mx-0">
                        Manufactured using high-quality UV-resistant plastic, the Green Cap Sprinkler is
                        suitable for long-term outdoor use. Its adjustable spray mechanism makes it ideal
                        for agricultural irrigation systems, greenhouses, landscaping, and horticulture
                        applications.
                    </p>

                    {/* Price */}
                    <div className="flex items-center justify-self-center lg:justify-self-start gap-2">
                        <div className="flex items-center">
                            <LiaRupeeSignSolid className="text-4xl" />
                            <span className="text-3xl font-bold">{product.price}</span>
                        </div>
                        <div className="flex gap-2 items-center">
                            <del className="text-xl text-gray-400">{product.MRP}</del>
                            <span className="text-green-600 font-semibold">
                                {Math.round(((product.MRP - product.price) / product.MRP) * 100)}% Off
                            </span>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 flex-wrap justify-center justify-self-center lg:justify-self-start">
                        <Link to="/addtocart">
                            <button
                                onClick={() => {
                                    const cart = JSON.parse(localStorage.getItem("cart")) || [];
                                    const existing = cart.find(c => c.id === product.id);
                                    if (existing) existing.qty += 1;
                                    else cart.push({ ...product, qty: 1 });

                                    localStorage.setItem("cart", JSON.stringify(cart));

                                    // 🔥 Dispatch custom event for Header to update immediately
                                    window.dispatchEvent(new Event("cartUpdated"));
                                }}
                                className="flex items-center gap-2 border-2 border-[#006FAF] text-[#006FAF] p-3 font-bold rounded-md cursor-pointer"
                            >
                                <LuShoppingCart className="h-7 w-7" />
                                Add to Cart
                            </button>
                        </Link>
                        <button
                            onClick={handleBuyNow}
                            className="flex items-center gap-2 bg-[#006FAF] text-white p-3 font-bold rounded-md cursor-pointer"
                        >
                            <FaAnglesRight className="h-6 w-6" />
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* ================= Section 3 : Product Details ================= */}
            <div className="container section-padding py-10 space-y-5">
                <div>
                    <h2 className="text-3xl sm:text-4xl font-semibold text-center sm:text-left">
                        Green Cap Sprinkler
                    </h2>
                    <div className="border-b-4 border-[#006faf] w-24 sm:w-32 mx-auto sm:mx-0 mt-2"></div>
                </div>
                <div className="space-y-2">
                    <p className="text-xl">
                        <span className="font-bold">Product Type:</span> Green Cap Sprinkler
                    </p>
                    <p className="text-xl">
                        <span className="font-bold">Material:</span> UV-resistant plastic
                    </p>
                    <p className="text-xl">
                        <span className="font-bold">Cap Color:</span> Green
                    </p>
                    <p className="text-xl">
                        <span className="font-bold">Spray Pattern:</span> Circular / Adjustable spray
                    </p>
                    <p className="text-xl">
                        <span className="font-bold">Operating Pressure:</span> Low to medium pressure
                    </p>
                    <p className="text-xl">
                        <span className="font-bold">Usage:</span> Farms, gardens, lawns & nurseries
                    </p>
                </div>
            </div>

            {/* ================= Section 4 : Key Features ================= */}
            <div className="container section-padding mt-10 space-y-4">
                <h2 className="text-3xl sm:text-4xl font-semibold text-center sm:text-left">Key Features</h2>
                <div className="border-b-4 border-[#006faf] w-24 sm:w-32 mx-auto sm:mx-0 mt-2"></div>
                <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xl text-gray-700">
                    <li>◆ Uniform water distribution for healthy crop growth</li>
                    <li>◆ Strong and durable plastic body</li>
                    <li>◆ Adjustable spray for flexible irrigation control</li>
                    <li>◆ UV-resistant and weather-proof design</li>
                    <li>◆ Suitable for drip & sprinkler irrigation systems</li>
                    <li>◆ Easy to install and maintain</li>
                    <li>◆ Reduces water wastage and improves efficiency</li>
                    <li>◆ Ideal for agriculture, landscaping & gardening</li>
                </ul>
            </div>

            {/* ================= Section 5 : Other Products ================= */}
            <div className="mt-10">
                <IrrigationProducts />
            </div>
        </div>
    );
}
