import React from "react";

export default function Career() {
    return (
        <div className="container section-padding">
            <div className="flex flex-col lg:flex-row gap-10 items-center">

                {/* IMAGE */}
                <div className="w-full lg:w-2/3 flex h-full">
                    <img
                        src="/img/Career-img.jpg"
                        alt="Career"
                        className="relative w-full max-w-full h-[540px] lg:h-202 object-cover rounded-2xl "
                    />
                    <div className="absolute p-5 items-center justify-self-center sm:p-17 top-60 space-y-3">
                        <h2 className="text-5xl font-semibold text-white md:text-black w-60 sm:w-full ">Join our <span className="text-white">Team!</span></h2>
                        <p className=" text-white xl:text-black w-60 sm:w-65">If you’re interested in joining us,kindly complete the form below.</p>
                        <p className="text-white w-60 sm:w-65">Excited to have you join our team!</p>
                    </div>
                </div>

                {/* FORM */}
                <div className="w-full lg:w-1/2 border border-gray-300 rounded-2xl p-6 sm:p-8 md:p-10 space-y-4">
                    <h1 className="text-2xl font-semibold text-center lg:text-left">
                        Let's Join
                    </h1>

                    {/* NAME */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col">
                            <label className="mb-1">First name</label>
                            <input
                                type="text"
                                className="input"
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="mb-1">Last name</label>
                            <input
                                type="text"
                                className="input"
                            />
                        </div>
                    </div>

                    {/* EMAIL */}
                    <div className="flex flex-col">
                        <label className="mb-1">Email address</label>
                        <input
                            type="email"
                            className="input"
                        />
                    </div>

                    {/* PHONE */}
                    <div className="flex flex-col ">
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
                        <input
                            type="text"
                            className="input"
                        />
                    </div>

                    {/* MESSAGE */}
                    <div className="flex flex-col">
                        <label className="mb-1">Message</label>
                        <textarea
                            rows="3"
                            className="input"
                        ></textarea>
                    </div>

                    {/* RESUME UPLOAD */}
                    <div className="flex flex-col">
                        <label className="mb-1">Attach Resume / CV</label>

                        <label className="cursor-pointer border-gray-300 rounded-2xl p-4 text-gray-500 text-2xl gap-10">
                            📎 Choose FIle
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                className="hidden"
                            />
                        </label>
                    </div>

                    {/* SUBMIT */}
                    <button className="cursor-pointer bg-[#006FAF] text-white p-5 border-4 border-transparent rounded-xl font-medium hover:bg-white hover:text-[#006FAF] hover:border-4 hover:border-[#006FAF] transition">
                        Submit Form →
                    </button>
                </div>

            </div>
        </div>
    );
}
    