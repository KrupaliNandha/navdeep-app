import React, { useEffect, useRef, useState } from 'react'
import { FaChevronUp, FaChevronDown, FaPhoneAlt } from "react-icons/fa";
import { IoMdStar } from "react-icons/io";
import { Link } from 'react-router-dom';

export default function Home() {

  const [current, setCurrent] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);

  const slides = [
    {
      bg: "from-[#7EC141] to-[#15ABF6]",
      img: "/img/Hero-section-image-1.png",
      title: "NextGen Drip Irrigation Systems for Smarter, Sustainable Growth",
      btnText: "Explore More →",
    },
    {
      bg: "from-[#15ABF6] to-[#7EC141]",
      img: "/img/Hero-section-image-2.png",
      title: "NextGen Drip Irrigation Systems for Smarter, Sustainable Growth",
      btnText: "Explore More →",
    },
  ];

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(timer);
  }, [current]);

  const products = [
    {
      img: "public/img/home-filter.png",
      link: "/RaindripFilter",
      button: "Filter Product"
    },
    {
      img: "public/img/home-rain-pipes.png",
      link: "/rainpipe16MM",
      button: "Pipe Product"
    },
    {
      img: "public/img/home-mini-spinkler.png",
      link: "/greenCap",
      button: "Mini-Sprinkler Product"
    },
    {
      img: "public/img/home-ball-valve.png",
      link: "/flangedBallValue",
      button: "Ballvalue Product"
    },
    {
      img: "public/img/home-drip-accessories.png",
      link: "/threadedunion",
      button: "Drip-Accessorise Product"
    },
  ];

  const faqs = [
    {
      q: "01. Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    },
    {
      q: "02. Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    },
    {
      q: "03. Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    },
    {
      q: "04. Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    },
    {
      q: "05. Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
    }
  ];

  const testimonials = [
    { name: "Jacob Jones", role: "Farmer", text: "Their irrigation system works perfectly on my farm. Very easy to use, durable, and provides consistent water flow. Truly a great experience." },
    { name: "Jacob Jones", role: "Farmer", text: "Their irrigation system works perfectly on my farm. Very easy to use, durable, and provides consistent water flow. Truly a great experience." },
    { name: "Jacob Jones", role: "Farmer", text: "Their irrigation system works perfectly on my farm. Very easy to use, durable, and provides consistent water flow. Truly a great experience." },
    { name: "Jacob Jones", role: "Farmer", text: "Their irrigation system works perfectly on my farm. Very easy to use, durable, and provides consistent water flow. Truly a great experience." },
  ];

  const slider = [...testimonials, ...testimonials];
  const slideWidth = 350;

  // ✅ NEW (replace useState)
  const sliderRef = useRef(null);
  const xRef = useRef(0);

  // ✅ NEW animation logic (replace setInterval)
  useEffect(() => {
    let animationId;

    const animate = () => {
      xRef.current -= 0.5; // speed (change if needed)

      if (Math.abs(xRef.current) >= slideWidth * testimonials.length) {
        xRef.current = 0; // seamless reset (NO blink)
      }

      if (sliderRef.current) {
        sliderRef.current.style.transform =
          `translate3d(${xRef.current}px, 0, 0)`;
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);


  return (
    <div>
      {/* Section - 1 */}
      <div className="relative w-full overflow-hidden">

        {/* SLIDES WRAPPER */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index}
              className={`min-w-full h-[420px] sm:h-[500px] xl:h-240  w-full bg-gradient-to-r ${slide.bg}  relative flex items-center`}
            >
              {/* CONTENT CONTAINER */}
              <div
                className="relative w-full px-6 sm:px-10 flex flex-col gap-4 sm:gap-6 text-white z-30 items-center text-center mt-20 
                xl:absolute xl:top-160 xl:left-110 xl:w-2xl xl:items-start xl:text-left ">

                <h1 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight">
                  {slide.title}
                </h1>

                <Link to="/products">
                  <button
                    className="w-fit px-8 py-4 border border-white rounded-lg font-semibold
                           hover:bg-[#006FAF] transition cursor-pointer"
                  >
                    {slide.btnText}
                  </button>
                </Link>
              </div>

              {/* IMAGE */}
              <img
                src={slide.img}
                alt="Hero"
                className=" absolute right-0 bottom-0 z-20 w-full h-full object-contain opacity-20 xl:w-full xl:h-full xl:opacity-100" />
            </div>
          ))}
        </div>

        {/* Arrow*/}
        <div
          onClick={prev}
          className="absolute top-1/2  hidden xl:flex  xl:-translate-y-1/4 2xl:-translate-y-1/3 
      xl:-left-50 2xl:-left-50
      w-70 h-70 xl:w-110 xl:h-110 2xl:w-120 2xl:h-120
      rounded-full border-8 border-white
      items-center justify-end hover:scale-105 cursor-pointer z-30
      bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
        >
          <span className="text-white text-9xl scale-100 xl:scale-150 2xl:scale-170 flex items-center justify-center xl:w-40 2xl:w-50">←</span>
        </div>

        <div
          onClick={next}
          className="absolute top-1/2  hidden xl:flex xl:-translate-y-1/4 2xl:-translate-y-1/3 
      xl:-right-50 2xl:-right-50
      w-70 h-70 xl:w-110 xl:h-110 2xl:w-120 2xl:h-120
      rounded-full border-8 border-white
      items-center justify-start hover:scale-105 cursor-pointer z-30
      bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
        >
          <span className="text-white text-9xl scale-100 xl:scale-150 2xl:scale-170 flex items-center justify-center xl:w-40 2xl:w-50">
            →
          </span>
        </div>

        {/* DOTS */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${current === i ? "w-8 bg-white" : "w-2 bg-white/50"
                }`}
            />
          ))}
        </div>
      </div >


      {/* Section-2 */}
      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 justify-items-center">

        {products.map((item, index) => (
          <div
            key={index}
            className="relative group w-full overflow-hidden rounded-xl"
          >

            {/* IMAGE */}
            <img
              src={item.img}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* BUTTON */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 top-50">
              <Link to={item.link}>
                <button className="bg-[#006faf] text-white px-6 py-2 text-lg font-semibold rounded-lg font-semiboldtransition cursor-pointer  ">
                  {item.button}
                </button>
              </Link>
            </div>

          </div>
        ))}

      </div>


      {/* Section-3 */}
      < div className="section-padding grid grid-cols-1 lg:grid-cols-2 container gap-10" >

        {/* LEFT SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" >

          <div>
            <img
              src="public/img/home-image-6.png"
              className="w-full h-100 md:h-120 lg:h-155  rounded-lg "
              alt="irrigation-1"
            />
          </div>

          <div className="flex flex-col gap-5">
            <img
              src="public/img/home-image-7.png"
              className="max-w-full h-47 md:h-58 lg:h-75 max-h-full rounded-lg"
              alt="irrigation-2"
            />
            <img
              src="public/img/home-image-8.png"
              className=" max-w-full h-47 md:h-58 lg:h-75 max-h-full rounded-lg"
              alt="irrigation-3"
            />
          </div>

        </div >

        {/* RIGHT SECTION */}
        <div className="flex flex-col gap-5 text-center sm:text-left justify-center" >

          <h2 className="text-2xl sm:text-4xl font-bold w-full text-center sm:text-left">
            Upgrade your farm with Navdeep precision irrigation.
          </h2>

          <div className="border-b-4 border-[#006faf] w-32 mx-auto sm:mx-0"></div>

          <p className="text-gray-700 w-full leading-relaxed">
            Navdeep delivers reliable, advanced irrigation solutions designed to
            support healthier crops and higher productivity. Our systems ensure water
            is distributed evenly and efficiently across every field, reducing
            wastage and maintaining optimal moisture levels. With durable components
            and modern technology, Navdeep irrigation products help farmers achieve
            consistent results season after season.
          </p>

          <p className="text-gray-700 w-full leading-relaxed">
            Navdeep brings you smarter, more efficient irrigation. Our
            high-performance systems deliver water evenly to every part of your
            field, helping crops grow healthier and improving overall productivity.
            Built with trusted technology and durable quality, Navdeep makes farming
            easier, more efficient, and more rewarding.
          </p>

        </div >
      </div >

      {/* Section-4 */}
      <div >
        <div className='container section-padding mt-5 gap-5 flex justify-center items-center sm:justify-start sm:items-start'>
          <div className='space-y-4'>
            <h2 className='text-3xl sm:text-4xl font-semibold w-full text-center sm:text-left'>
              Our Blog on Smart Innovations Shaping the Future of Advanced Irrigation
            </h2>

            <div className="border-b-4 border-[#006faf] w-32 mb-2 mx-auto sm:mx-0"></div>
          </div>
        </div>
        <div className='container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10'>

          {/* Card 1 */}
          <div className='bg-gray-200 p-5 rounded-2xl relative w-full'>
            <div className='justify-items-center'>
              <img src="public/img/Irrigation-1.png" alt="Blog-img" className='w-full object-cover rounded-xl' />
            </div>
            <div className='mt-5 pb-5'>
              <h2 className='text-2xl font-semibold'>The Future of Farming</h2>
              <p className='text-md'>Automated farming refers to the use of machines,
                digital tools, and smart devices that can perform
                agricultural tasks automatically.........</p>
            </div>
            <Link to="/blogs">
              <div className="absolute bg-white rounded-full flex justify-center items-center origin-bottom-right -rotate-45
                        w-14 h-14 bottom-5 -right-5
                        md:w-16 md:h-16">
                <button className="bg-[#006faf] text-white rounded-full text-xl flex cursor-pointer justify-center items-center shadow-md hover:scale-110 transition-transform
                           w-11 h-11
                           md:w-12 md:h-12">
                  →
                </button>
              </div>
            </Link>
          </div>

          {/* Card 2 */}
          <div className='bg-gray-200 p-5 rounded-2xl relative w-full'>
            <div className='justify-items-center'>
              <img src="public/img/Irrigation-2.png" alt="Blog-img" className='w-full object-cover rounded-xl' />
            </div>
            <div className='mt-5 pb-5'>
              <h2 className='text-2xl font-semibold'>Irrigation Precision</h2>
              <p className='text-md'>Water is one of the most valuable resources in
                farming, yet it is also one of the most wasted. Traditional
                irrigation methods often supply more water than..............</p>
            </div>
            <Link to="/blogs">
              <div className="absolute bg-white rounded-full flex justify-center items-center origin-bottom-right -rotate-45
                        w-14 h-14 bottom-5 -right-5
                        md:w-16 md:h-16">
                <button className="bg-[#006faf] text-white rounded-full text-xl flex cursor-pointer justify-center items-center shadow-md hover:scale-110 transition-transform
                           w-11 h-11
                           md:w-12 md:h-12">
                  →
                </button>
              </div>
            </Link>
          </div>

          {/* Card 3 */}
          <div className='bg-gray-200 p-5 rounded-2xl relative w-full'>
            <div className='justify-items-center'>
              <img src="public/img/Irrigation-3.png" alt="Blog-img" className='w-full object-cover rounded-xl' />
            </div>
            <div className='mt-5 pb-5'>
              <h2 className='text-2xl font-semibold'>Automated Farming</h2>
              <p className='text-md'>Water is the lifeline of agriculture,
                but managing it correctly is one of the biggest challenges
                farmers face today. Too much water leads to crop diseases,
                while..........</p>
            </div>
            <Link to="/blogs">
              <div className="absolute bg-white rounded-full flex justify-center items-center origin-bottom-right -rotate-45
                        w-14 h-14 bottom-5 -right-5
                        md:w-16 md:h-16">
                <button className="bg-[#006faf] text-white rounded-full text-xl flex cursor-pointer justify-center items-center shadow-md hover:scale-110 transition-transform
                           w-11 h-11
                           md:w-12 md:h-12">
                  →
                </button>
              </div>
            </Link>
          </div>

        </div>
      </div >


      {/* Section-5 */}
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

      {/* Section-6 */}
      <div className='container section-padding grid grid-cols-1 lg:grid-cols-2 gap-10' >
        <div className="relative inline-block">

          {/* IMAGE */}
          <img
            src="public/img/irrigation products.png"
            alt="irrigation products"
            className="rounded-2xl w-full"
          />

        </div>

        <div className='p-5 flex flex-col gap-5 justify-center'>
          <h1 className='text-3xl font-bold text-center sm:text-left '>We are now producing and delivering a complete range of irrigation products.</h1>
          <p className='mt-6 text-center sm:text-left leading-relaxed '>Many options exist in the irrigation industry, but not all are dependable. Our products are crafted to deliver reliable results in every field.
            While there are countless irrigation products out there, many fail to perform as promised. We provide trusted,
            high-quality solutions designed for long-term use.</p>
          <div className='grid grid-cols-1 sm:grid-cols-2 justify-between mt-6 gap-5 space-y-5'>
            <div className='space-y-5'>
              <img src="public/img/Mask group (1).png" alt="Mask group (1)" className='justify-self-center sm:justify-self-start' />
              <p className='text-2xl font-semibold text-center sm:text-left'>Certify Products</p>
              <p className='text-center sm:text-left'>All our irrigation systems are certified for quality, reliability, and performance.</p>
            </div>
            <div className='space-y-5'>
              <img src="public/img/Mask group.png" alt="Mask group" className='justify-self-center sm:justify-self-start' />
              <p className='text-2xl font-semibold text-center sm:text-left'>Quality Guaranteed</p>
              <p className='text-center sm:text-left'>Trusted and guaranteed quality, offering dependable irrigation solutions for farms of all sizes.</p>
            </div>
          </div>
        </div>
      </div >

      {/* Section-7 */}
      <div className='container section-padding'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center bg-gray-100 p-10 border-b-4 border-[#006faf] '>

          <div>
            <h1 className='text-5xl font-semibold'>50+</h1>
            <p className='text-gray-400'>Year of Experience</p>
          </div>
          <div>
            <h1 className='text-5xl font-semibold'>100%</h1>
            <p className='text-gray-400'>Quality Assurance</p>
          </div>
          <div>
            <h1 className='text-5xl font-semibold'>1200+</h1>
            <p className='text-gray-400'>Happy Customers</p>
          </div>
          <div>
            <h1 className='text-5xl font-semibold'>15+</h1>
            <p className='text-gray-400'>Project Completed</p>
          </div>
        </div>
      </div >

      {/* Section-8 */}
      <div className=' container section-padding ' >
        <div className="grid grid-cols-1 lg:grid-cols-2 p-1 gap-10">
          <div className="relative inline-block">
            <img
              src="public/img/elements.png"
              alt="elements"
              className='relative justify-self-center md:justify-self-center 2xl:w-[60%]'
            />

            {/* OVERLAY BOX */}
            <div className="absolute left-20 top-190 2xl:left-30 2xl:top-65 bg-white w-70 p-2 rounded-full 2xl:block hidden">
              <img src="public/img/elements (1).png" alt="elements (1)" className='w-[99%]' />
            </div>
          </div>
          <div className='flex flex-col gap-5 justify-center'>
            <h1 className='text-3xl font-semibold text-center lg:text-left'>What is an irrigation system and why is it important?</h1>
            <p className='text-gray-400 text-xl text-center lg:text-left'>An irrigation system supplies water to crops in a controlled way when rainfall is insufficient.
              It is important because it ensures plants get the right amount of water, helping improve growth,
              increase food production, and save water in dry conditions.</p>
            <ul className="list-disc pl-6 text-xl space-y-2">
              <li>Supply water to crops when rainfall is insufficient.</li>
              <li>Help maintain consistent plant growth.</li>
              <li>Improve crop yield and food production.</li>
              <li>Save water through controlled distribution.</li>
              <li>Support farming in dry or drought-prone areas.</li>
              <li>Reduce dependency on unpredictable rainfall.</li>
              <li>Allow efficient use of resources like water and energy.</li>
              <li>Can be automated for better accuracy and convenience.</li>
            </ul>
          </div>
        </div>
      </div >

      {/* Section-9 */}
      <div className='container section-padding'>
        <div className=' section-padding mt-5 gap-5 flex justify-center items-center sm:justify-start sm:items-start'>
          <div className='space-y-4'>
            <h2 className='text-3xl sm:text-4xl font-semibold w-full text-center sm:text-left'>
              From Our Costumers
            </h2>

            <div className="border-b-4 border-[#006faf] w-32 mb-2 mx-auto sm:mx-0"></div>
          </div>
        </div>
        <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10'></div>

        <div className=''>
          <div className="px-10 overflow-hidden">
            <div
              ref={sliderRef}
              className="flex gap-2 will-change-transform"
            >
              {slider.map((item, index) => (
                <div
                  key={index}
                  className="min-w-[0px] flex-shrink-0 px-3"
                >
                  <div className="bg-white border border-gray-200 p-5 rounded-2xl ">
                    <div className="flex flex-col lg:flex-row gap-3 items-center">
                      <img
                        src="/img/costumers-img.png"
                        className="w-50 h-30 rounded-2xl"
                      />
                      <div>
                        <h2 className="font-semibold text-lg text-center lg:text-left">
                          {item.name}
                        </h2>
                        <p className="text-gray-400 text-center lg:text-left">
                          {item.role}
                        </p>
                        <div className='flex'>
                          <p className='text-[#FAB33F]'><IoMdStar className='w-7 h-7' /></p>
                          <p className='text-[#FAB33F]'><IoMdStar className='w-7 h-7' /></p>
                          <p className='text-[#FAB33F]'><IoMdStar className='w-7 h-7' /></p>
                          <p className='text-[#FAB33F]'><IoMdStar className='w-7 h-7' /></p>
                          <p className='text-[#FAB33F]'><IoMdStar className='w-7 h-7' /></p>
                        </div>
                      </div>
                      <p className="lg:hidden  text-[#615E5B] w-50 lg:w-100 text-center lg:text-left">
                        {item.text}
                      </p>
                    </div>
                    <p className="lg:block hidden lg:mt-4 lg:mb-4 text-[#615E5B] text-lg w-50 lg:w-100 text-center lg:text-left">
                      {item.text}
                    </p>
                  </div>

                  <div className="relative -top-5 right-50">
                    <img
                      src="public/img/“.png"
                      alt=""
                      className="lg:block hidden"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>



      {/* Section-10 */}
      <div className="container section-padding py-12">
        <div className="max-w-full mx-auto space-y-6">

          {/* Tag */}
          <p className="text-sm sm:text-base font-semibold bg-gray-100
                  rounded-full px-4 py-2 text-center inline-block mx-auto">
            FAQs
          </p>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl
                   font-semibold text-center sm:text-left">
            Happy to Answer All Your Questions
          </h1>

          {/* FAQ LIST */}
          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={index} className="space-y-2 ">

                  {/* QUESTION */}
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={`w-full flex justify-between items-center
                p-4 sm:p-5 rounded-2xl text-left
                transition-all duration-300 gap-2
                ${isOpen ? "bg-[#7EC141] text-white" : "bg-gray-100 text-gray-800"}
              `}
                  >
                    <span className="text-sm sm:text-base lg:text-lg font-medium">
                      {item.q}
                    </span>

                    <span className="text-lg sm:text-xl flex-shrink-0">
                      {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </button>

                  {/* ANSWER */}
                  <div
                    className={`overflow-hidden transition-all duration-300
                ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
              `}
                  >
                    <p className="px-4 sm:px-5 pb-4 text-sm sm:text-base text-gray-600
                            text-center sm:text-left">
                      {item.a}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>

    </div >
  )
}
