import React, { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";


export default function Footer() {

    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);

    const linkClass = ({ isActive }) =>
        isActive ? "text-[#006faf] font-semibold" : "";

    return (
        <footer className="w-full">

            <div className="container section-padding gap-6">
                <div className="overflow-hidden bg-white">
                    <div className="flex gap-20 animate-slide-left whitespace-nowrap">
                        {/* Slider items */}
                        {[
                            { img: 'Spotify.png' },
                            { img: 'Google.png' },
                            { img: 'Pinterest.png' },
                            { img: 'Stripe.png' },
                            { img: 'Reddit.png' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg-footer" />
                            </div>
                        ))}
                        {[
                            { img: 'Spotify.png' },
                            { img: 'Google.png' },
                            { img: 'Pinterest.png' },
                            { img: 'Stripe.png' },
                            { img: 'Reddit.png' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg-footer" />
                            </div>
                        ))}
                        {[
                            { img: 'Spotify.png' },
                            { img: 'Google.png' },
                            { img: 'Pinterest.png' },
                            { img: 'Stripe.png' },
                            { img: 'Reddit.png' },
                        ].flatMap((item) => [item]).map((item, idx) => (
                            <div key={idx}>
                                <img src={`public/img/${item.img}`} alt={item.name} className="sliderimg-footer" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Green */}
            <div className="bg-[#7EC141]">
                <div className="container  section-padding py-6 flex flex-col md:flex-row
                  justify-between items-center gap-6">

                    {/* MENU */}
                    <ul className="flex flex-wrap gap-6 text-base sm:text-lg xl:text-xl
                   text-white justify-center md:justify-start">
                        <NavLink to="/" className={linkClass}>Home</NavLink>
                        <NavLink to="/products" className={linkClass}>Products</NavLink>
                        <NavLink to="/about" className={linkClass}>About</NavLink>
                        <NavLink to="/gallery" className={linkClass}>Gallery</NavLink>
                        <NavLink to="/blogs" className={linkClass}>Blogs</NavLink>
                        <NavLink to="/career" className={linkClass}>Career</NavLink>
                        <NavLink to="/contact" className={linkClass}>Contact Us</NavLink>
                    </ul>

                    {/* CONTACT */}
                    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6
                    text-white justify-center md:justify-end=">

                        {/* PHONE */}
                        <div className="flex items-center gap-2 text-base sm:text-lg">
                            <FaPhoneAlt />
                            <span>+91 96380 20658</span>
                        </div>

                        {/* EMAIL */}
                        <div className="flex items-center gap-2 text-base sm:text-lg">
                            <SiGmail />
                            <span>info.navdeep@gmail.com</span>
                        </div>

                    </div>
                </div>
            </div>


            {/* Footer */}
            <div className="container section-padding absolute  gap-6 ">
                <div className="flex justify-between flex-col md:flex-row gap-8">
                    {/* Left */}
                    <div className="flex flex-col gap-5 py-5">
                        <img src="/img/Logo - 1 1.png" alt="logo" className="h-16 w-40" />

                        <p className="max-w-sm text-gray-600 text-xl ">
                            Smart, durable, and modern irrigation products designed to support better farming outcomes and long-term success.
                        </p>

                        <div className="flex gap-4 mt-4 text-[#7EC141] text-2xl">
                            <a href="#" className="bg-gray-100 p-3 rounded-full justify-center items-center"><FaFacebookF /></a>
                            <a href="#" className="bg-gray-100 p-3 rounded-full justify-center items-center"><FaXTwitter /></a>
                            <a href="#" className="bg-gray-100 p-3 rounded-full justify-center items-center"><FaLinkedinIn /></a>
                            <a href="#" className="bg-gray-100 p-3 rounded-full justify-center items-center"><FaInstagram /></a>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col">

                        <p className="text-xl font-semibold max-w-4xl  xl:py-5">
                            Reliable, high-performance irrigation products built to <br /> help your crops thrive and your operations stand out.
                        </p>

                        <div className="flex gap-5 lg:gap-20 xl:gap-30 2xl:gap-50 flex-col lg:flex-row py-5 xl:py-0">

                            {/* Pages */}
                            <div>
                                <div>
                                    <h3 className="font-lg font-semibold mb-2">Useful Link</h3>
                                    <div className="space-y-1 text-gray-700">
                                        <li className='list-none'>FAQs</li>
                                        <li className='list-none'>Help Center</li>
                                        <li className='list-none'>Support</li>
                                    </div>
                                </div>
                                <img src="/img/Footer-img-1.png" alt="" className='relative w-8 h-12 xl:block hidden xl:-top-15 xl:-right-30 2xl:-top-15 2xl:-right-40' />
                            </div>

                            {/* Resources */}
                            <div>
                                <h3 className="font-lg font-semibold mb-2">Working Time</h3>
                                <ul className="space-y-1 text-gray-700">
                                    <li>Mon - Fri: 9.00am - 5.00pm</li>
                                    <li>Saturday: 10.00am - 6.00pm</li>
                                    <li>Sunday Closed</li>
                                </ul>
                            </div>

                            {/* Help */}
                            <div>
                                <h3 className="font-lg font-semibold mb-2 relative">Our address</h3>
                                <address className='w-50'>Sr.No.19, Plot No. 37,
                                    B/h. Gokul Auto, Opp. Laser Tech,
                                    Rajkot, Gujarat, India</address>
                                <img src="/img/Footer-img-1.png" alt="" className='absolute hidden xl:block  top-45 right-1' />
                                <img src="/img/Footer-img-1.png" alt="" className='absolute w-8 h-12 xl:block hidden top-34 right-3' />
                            </div>

                        </div>

                        <div className='border-t-2 z-10 border-gray-300 flex justify-between flex-col lg:flex-row'>
                            <div>
                                <p className='mt-4'>Terms & Conditions | Privacy Policy</p>
                            </div>
                            <div><p className='mt-4'>Copyright © 2025 Navdeep, All Rights Reserved.</p></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden xl:block relative">
                <img
                    src="/img/Footer-img.png"
                    alt="footer banner"
                    className="w-full mt-50"
                />
            </div>
        </footer>
    );
}
