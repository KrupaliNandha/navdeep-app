

import React from 'react'
import { Link } from 'react-router-dom'
import IrrigationProducts from './Irrigation-Products'

export default function Products() {
    return (
        <div>
            {/* Section-1 */}
            <div className="container mx-auto px-5 py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-6 sm:space-y-0">

                    {/* Left content */}
                    <div className="space-y-4 text-center sm:text-left">
                        <h1 className="text-4xl font-semibold">
                            Navdeep Gallery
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

            {/* Secont-2 */}

            <div className="container bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center gap-10 w-full">

                {/* Section-3 Card */}

                {/* <div className=''> */}
                {/* Section-1 *********************************************************************************************************************************** */}
                {/* Card 1 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-1.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold not-skew">
                                    FACTORY EXTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div data-aos="fade-up" className="relative w-full ">
                    <div>
                        <img
                            src="public/img/Gallery-img-2.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY INTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Card 3 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-3.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    MACHINERY IN OUR FACTORY
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 4 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-4.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    INDUSTRIAL WORKFLOW
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Section-2 *********************************************************************************************************************************** */}
                {/* Card 1 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-1.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY EXTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-2.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY INTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Card 3 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-3.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    MACHINERY IN OUR FACTORY
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 4 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-4.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    INDUSTRIAL WORKFLOW
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Section-3 *********************************************************************************************************************************** */}
                {/* Card 1 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-1.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY EXTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-2.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY INTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Card 3 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-3.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    MACHINERY IN OUR FACTORY
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 4 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-4.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    INDUSTRIAL WORKFLOW
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Section-4 *********************************************************************************************************************************** */}
                {/* Card 1 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-1.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY EXTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-2.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    FACTORY INTERIOR
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Card 3 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-3.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    MACHINERY IN OUR FACTORY
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 4 */}
                <div data-aos="fade-up" className="relative w-full">
                    <div>
                        <img
                            src="public/img/Gallery-img-4.png"
                            alt=""
                            className="w-full h-64 object-cover rounded-xl"
                        />
                    </div>
                    <div className="absolute top-49 h-15 bg-[#006faf] skew-x-12 w-[93%]">
                        <div className="relative bg-white h-15 w-[99%] p-4  -left-3">
                            <div className='-skew-x-12'>
                                <p className="text-[#006faf] text-base sm:text-xl font-semibold">
                                    INDUSTRIAL WORKFLOW
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* </div> */}
            </div>

            {/* Section-3 */}
            <div>
                <IrrigationProducts />
            </div>


        </div >
    )
}
