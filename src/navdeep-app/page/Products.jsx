import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import IrrigationProducts from './Irrigation-Products';

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
        setProducts(storedProducts);
    }, []);
    return (
        <div>
            {/* Section-1 */}
            <div className="container mx-auto px-5 py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-6 sm:space-y-0">
                    {/* Left content */}
                    <div className="space-y-4 text-center sm:text-left">
                        <h1 className="text-4xl font-semibold">
                            Explore Our All Product Range
                        </h1>
                        <div className="border-b-4 border-[#006faf] w-32 mx-auto sm:mx-0"></div>
                    </div>

                    {/* Right button */}
                    <div className="flex justify-center lg:justify-end">
                        <button
                            className="flex gap-5 p-2 rounded-xl border-4 border-transparent text-lg bg-[#006FAF] text-white
              hover:border-4 hover:border-[#006FAF] hover:text-[#006FAF]
              hover:bg-white transition-transform cursor-pointer"
                        >
                            Brochure <span>→</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Section-2 Slider */}
            <div className="container section-padding gap-6">
                <div className="overflow-hidden bg-white">
                    <div className="flex gap-20 animate-slide-left whitespace-nowrap">
                        {/* Slider items */}
                        {[
                            { img: 'Ellipse 12.png', name: 'Filters' },
                            { img: 'Ellipse 12 (1).png', name: 'Rain Pipes' },
                            { img: 'Ellipse 12 (2).png', name: 'Ball Valve' },
                            { img: 'Ellipse 12 (3).png', name: 'Mini Sprinkler' },
                            { img: 'Ellipse 12 (4).png', name: 'Drip Accessorise' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg" />
                                <p className="text-center">{item.name}</p>
                            </div>
                        ))}
                        {[
                            { img: 'Ellipse 12.png', name: 'Filters' },
                            { img: 'Ellipse 12 (1).png', name: 'Rain Pipes' },
                            { img: 'Ellipse 12 (2).png', name: 'Ball Valve' },
                            { img: 'Ellipse 12 (3).png', name: 'Mini Sprinkler' },
                            { img: 'Ellipse 12 (4).png', name: 'Drip Accessorise' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg" />
                                <p className="text-center">{item.name}</p>
                            </div>
                        ))}
                        {[
                            { img: 'Ellipse 12.png', name: 'Filters' },
                            { img: 'Ellipse 12 (1).png', name: 'Rain Pipes' },
                            { img: 'Ellipse 12 (2).png', name: 'Ball Valve' },
                            { img: 'Ellipse 12 (3).png', name: 'Mini Sprinkler' },
                            { img: 'Ellipse 12 (4).png', name: 'Drip Accessorise' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg" />
                                <p className="text-center">{item.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Section-3 Card */}
            <div className="container overflow-hidden bg-white">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <div
                            key={index}
                            data-aos="fade-up"
                            className="bg-gray-200 p-5 rounded-2xl relative w-full"
                        >
                            <div className="w-full aspect-square rounded-xl">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    loading="lazy"
                                    className="w-100 h-full object-contain justify-self-center group-hover:scale-105 transition-transform duration-300 " />
                                <p
                                    className="mt-4 font-semibold text-center text-xl lg:text-2xl leading-tight line-clamp-2  min-h-[4.5rem]">
                                    {product.name}
                                </p>
                            </div>

                            <Link to={product.route}>
                                <div
                                    className="absolute bg-white rounded-full flex justify-center items-center origin-bottom-right -rotate-45
                    w-14 h-14 bottom-5 -right-5 md:w-16 md:h-16"
                                >
                                    <button
                                        className="cursor-pointer text-white bg-[#006faf] rounded-full text-xl flex justify-center items-center shadow-md hover:scale-110 transition-transform
                        w-11 h-11 md:w-12 md:h-12"
                                    >
                                        →
                                    </button>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Section-3 Description */}
            <div className="container">
                <div className="space-y-4 text-center sm:text-left sm:items-start">
                    <h1 className="text-4xl font-semibold">Explore Our All Product Range</h1>
                    <div className="border-b-4 border-[#006faf] w-32 mx-auto sm:mx-0"></div>
                </div>
                <p className="mt-4 text-gray-400 text-center sm:text-left text-lg">
                    <span className="font-semibold text-black">Nadeep Irrigation</span> is a trusted name in{" "}
                    <span className="font-semibold text-black">high-quality irrigation and agriculture solutions.</span>
                    We offer a wide range of reliable products including drip irrigation filters,
                    pipes, valves, drip accessories, and advanced irrigation system components
                    designed to deliver efficient water distribution and boost crop yield.
                    Every product is made using premium, long-lasting materials that can handle
                    tough field conditions, ensuring smooth water flow and consistent performance
                    for farmers, gardeners, and agricultural businesses.
                </p>
            </div>

            {/* Section-4 */}
            <div>
                <IrrigationProducts />
            </div>
        </div>
    );
}
