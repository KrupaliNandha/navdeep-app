import React from 'react'
import IrrigationProducts from './Irrigation-Products'

export default function Contactpage() {
    return (
        <div>
            <div className="container section-padding">

                {/* Image */}
                <div className="relative overflow-hidden">

                    <img
                        src="public/img/Contact-img.png"
                        alt="Irrigation Products"
                        className="w-full h-80 sm:h-72 lg:h-[440px] object-cover"
                    />

                    {/* Content Card */}
                    <div className="absolute bg-white p-5 sm:p-6 
                    top-4 left-4 right-4 
                     sm:w-[420px] shadow-xl space-y-3">

                        <div className="flex justify-between items-start gap-4">
                            <h1 className="text-lg sm:text-xl font-bold">
                                Navdeep Irrigation (India)
                            </h1>

                            <div className="text-center">
                                <img
                                    src="public/img/Contact-Arrow.png"
                                    alt=""
                                    className="mx-auto"
                                />
                                <p className="font-semibold text-[#2978DF] text-sm">
                                    View Larger Map
                                </p>
                            </div>
                        </div>

                        <address className="font-semibold text-sm sm:text-base not-italic">
                            Sr.No.19, Plot No. 37,<br />
                            B/h. Gokul Auto, Opp. Laser Tech,<br />
                            Rajkot, Gujarat, India
                        </address>

                        <p className="font-semibold text-lg">
                            5.0 ⭐⭐⭐⭐⭐
                        </p>

                        <p className="text-[#2978DF] font-semibold">
                            View Larger Map
                        </p>
                    </div>

                </div>
            </div>


            <div className="container section-padding">
                <div className="flex w-full bg-[#B7E5FF] flex-col lg:flex-row rounded-2xl overflow-hidden">

                    {/* LEFT CONTENT */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-between relative">

                        {/* TOP IMAGE */}
                        <div className="flex justify-end ">
                            <img
                                src="public/img/Group 3.png"
                                alt=""
                                className="w-60 md:w-80 object-contain"
                            />
                        </div>

                        {/* TEXT */}
                        <div className="px-6 md:px-10 space-y-3">
                            <h2 className="text-2xl md:text-4xl font-semibold text-black">
                                Lets Get in <span className="text-[#006FAF]">Touch!</span>
                            </h2>

                            <p className="max-w-md text-md md:text-lg text-gray-700">
                                Have a question or need assistance? Reach out to us via email,
                                phone, or the contact form below. We're eager to assist you.
                            </p>

                            <p className="text-[#006FAF] text-md md:text-lg font-medium">
                                Nice hearing from you!
                            </p>
                        </div>

                        {/* BOTTOM IMAGE */}
                        <div className="flex justify-center ">
                            <img
                                src="public/img/Group 4.png"
                                alt=""
                                className="w-60 md:w-80 object-contain"
                            />
                        </div>
                    </div>

                    {/* FORM */}
                    <div className="w-full lg:w-1/2 bg-white border-2 border-gray-300 rounded-2xl p-6 sm:p-8 md:p-14 space-y-4">
                        <h1 className="text-2xl font-semibold text-center lg:text-left">
                            Let's Join
                        </h1>

                        {/* NAME */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <label className="mb-1">First name</label>
                                <input className="input" />
                            </div>

                            <div className="flex flex-col">
                                <label className="mb-1">Last name</label>
                                <input className="input" />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div className="flex flex-col">
                            <label className="mb-1">Email address</label>
                            <input type="email" className="input" />
                        </div>

                        {/* PHONE */}
                    <div className="flex flex-col">
                            <label className="mb-2 text-gray-700">Phone number</label>

                            <div className="flex items-center input">

                                {/* Flag */}
                                <img
                                    src="/img/india-flag.png"
                                    alt="India"
                                    className="w-6 h-4 object-cover mr-2 shrink-0"
                                />

                                {/* Country Code */}
                                <span className="mr-3 text-gray-800 whitespace-nowrap shrink-0">
                                    +91
                                </span>

                                {/* Divider */}
                                <div className="h-6 w-px bg-gray-300 mr-3 shrink-0"></div>

                                {/* Input */}
                                <input
                                    type="tel"
                                    placeholder="Phone number"
                                    maxLength={10}
                                    className="flex-1 min-w-0 outline-none border-none text-gray-700 bg-transparent"
                                />
                            </div>
                        </div>

                        {/* SUBJECT */}
                        <div className="flex flex-col">
                            <label className="mb-1">Subject</label>
                            <input className="input" />
                        </div>

                        {/* MESSAGE */}
                        <div className="flex flex-col">
                            <label className="mb-1">Message</label>
                            <textarea rows="4" className="input" />
                        </div>

                        {/* SUBMIT */}
                        <button className="cursor-pointer bg-[#006FAF] text-white p-5 border-4 border-transparent rounded-xl font-medium hover:bg-white hover:text-[#006FAF] hover:border-4 hover:border-[#006FAF] transition">
                            Submit Message →
                        </button>
                    </div>
                </div>
            </div>

            <div>
                <IrrigationProducts />
            </div>
        </div>
    )
}
