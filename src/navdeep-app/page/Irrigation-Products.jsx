import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";

export default function IrrigationProducts() {
    return (
        <div>
            <div className='container section-padding'>
                <div className="border-t-4 border-l-4 border-r-4  border-[#006faf] rounded-2xl">

                    <div className="flex flex-col lg:flex-row justify-between items-center gap-5 container  ">

                        {/* LEFT TEXT */}
                        <p className="text-2xl font-bold text-center lg:text-left">
                            Looking for Quality Drip Irrigation Products?
                            <span className="text-[#006faf]"> +91 96380 20658, 79845 70567</span>
                        </p>

                        {/* RIGHT BUTTON */}
                        <div className="flex items-center gap-5 border-4 border-transparent cursor-pointer bg-[#006faf] text-white hover:border-4 hover:bg-white hover:text-[#006faf] hover:border-[#006faf] rounded-xl p-5">
                            <button className="font-semibold cursor-pointer">
                                Contact Now
                            </button>
                            <FaPhoneAlt className="text-2xl" />
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}
