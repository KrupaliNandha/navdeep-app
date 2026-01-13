import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import IrrigationProducts from './Irrigation-Products'

export default function Blogs() {
  const [search, setSearch] = useState("")


  return (
    <div>

      {/* Section - 1 */}
      <div className="container w-full">
        {/* Image Wrapper */}
        <div className="relative w-full overflow-hidden ">
          <img
            src="/img/Blog-img.jpg"
            alt="Irrigation Products"
            className="w-full h-[220px] sm:h-[300px] lg:h-[380px] object-cover"
          />

          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="flex flex-col items-center gap-6 max-w-3xl text-center">

              {/* Text */}
              <h1 className="text-white font-semibold
                       text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                Our Blog on Smart Innovations Shaping the Future of Advanced Irrigation
              </h1>

              {/* Button */}
              <button
                className="text-white bg-[#006FAF] rounded-sm
                     px-5 py-2.5 sm:px-6 sm:py-3
                     text-base sm:text-lg
                     border-2 border-transparent
                     transition-all duration-300
                     hover:bg-white hover:text-[#006FAF] hover:border-[#006FAF]"
              >
                Read More →
              </button>

            </div>
          </div>
        </div>
      </div>


      {/* Section - 2 */}
      <div className="space-y-4">

        <div className="container section-padding flex items-center justify-between flex-col md:flex-row space-y-4">

          {/* LEFT CONTENT */}
          <div className='justify-self-center'>
            <h1 className="text-2xl sm:text-3xl font-semibold text-black ">
              Written Blogs
            </h1>
            <div className="border-b-4 border-[#006faf] w-32 mx-auto sm:mx-0 mt-2"></div>
          </div>

          {/* SEARCH BAR */}
          <div className="flex items-center bg-[#F2F2F2] p-2 rounded-full overflow-hidden">
            <input
              type="search"
              placeholder="Search Blogs......"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent px-5 py-2 text-sm outline-none w-48 sm:w-56 md:w-64"
            />
            <button className="bg-[#006FAF] text-white px-8 py-3 rounded-full text-sm">
              Search
            </button>
          </div>

        </div>

        <div className='container section-padding space-y-15'>

          {/* Blog Card - 1 */}
          {(!search || "The Future of Farming".toLowerCase().startsWith(search.toLowerCase())) && (
            <div className="flex flex-col lg:flex-row gap-10 items-center">

              {/* IMAGE */}
              <div className="w-full max-w-3xl flex justify-center">
                <img
                  src="/img/Irrigation-1.png"
                  alt="About"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* CONTENT */}
              <div className="w-full">
                <div className="space-y-2">

                  {/* TITLE + READ MORE */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h1 className="text-2xl sm:text-3xl font-semibold">
                      The Future of Farming
                    </h1>

                    <Link to="/blogdetails">
                      <span className="text-[#2169ABE5] text-lg font-medium">
                        Read More →
                      </span>
                    </Link>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-[#808080] text-lg">
                    Automated farming refers to the use of machines, digital tools,
                    and smart devices that can perform agricultural tasks automatically.
                    These devices collect real-time data, monitor field conditions, and make
                    decisions without requiring a person to be physically present all the time.
                    In simple words, automation helps the farm “think and act” on its own using
                    technology instead of manual labour.
                  </p>

                  <p className="font-medium text-xl">Some examples include:</p>

                  {/* LIST */}
                  <ul className="list-disc pl-6 space-y-2 text-left text-lg text-[#808080]">
                    <li>Irrigation systems that turn ON and OFF based on soil moisture</li>
                    <li>Drones that scan fields and check plant health</li>
                    <li>Robots that help with planting or harvesting</li>
                    <li>Sensors that check temperature, humidity, and soil conditions every minute</li>
                  </ul>

                  <p className="text-[#808080] text-lg">
                    This technology reduces guesswork and helps farmers take better,
                    faster, and more accurate decisions.
                  </p>

                  {/* AUTHOR */}
                  <div className="justify-self-end">
                    <h2 className="text-2xl font-semibold">Talia Taylor</h2>
                    <p className="text-lg text-gray-500">
                      Digital Marketing Director @ Quantum
                    </p>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* Blog Card - 2 */}
          {(!search || "Irrigation Precision".toLowerCase().startsWith(search.toLowerCase())) && (
            <div className="flex flex-col lg:flex-row gap-10 items-center">

              {/* CONTENT */}
              <div className="w-full items-center">
                <div className="space-y-2">

                  {/* TITLE + READ MORE */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h1 className="text-2xl sm:text-3xl font-semibold">
                      Irrigation Precision
                    </h1>

                    <Link to="/blogdetails">
                      <span className="text-[#2169ABE5] text-lg font-medium">
                        Read More →
                      </span>
                    </Link>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-[#808080] text-lg">
                    Water is one of the most valuable resources in farming, yet it is also one of the most wasted.
                    Traditional irrigation methods often supply more water than crops need, leading to water loss,
                    soil erosion, and weak plant growth. With rising water scarcity and increasing farming costs,
                    farmers today are turning toward Irrigation Precision a smart,
                    data-driven approach that delivers water exactly where and when it is needed
                  </p>

                  <p className="text-[#808080] text-lg">
                    Precision irrigation helps farmers save water, reduce labour, prevent crop damage, and maximize yield.
                    It works through digital tools, sensors, automation,
                    and controlled irrigation methods that focus on accuracy instead of guesswork.
                  </p>

                  {/* AUTHOR */}
                  <div className="justify-self-end">
                    <h2 className="text-2xl font-semibold">Talia Taylor</h2>
                    <p className="text-lg text-gray-500">
                      Digital Marketing Director @ Quantum
                    </p>
                  </div>

                </div>
              </div>

              {/* IMAGE */}
              <div className="w-full max-w-3xl flex justify-center">
                <img
                  src="/img/Irrigation-2.png"
                  alt="About"
                  className="w-full object-contain"
                />
              </div>

            </div>
          )}

          {/* Blog Card - 3 */}
          {(!search || "Automated Farming".toLowerCase().startsWith(search.toLowerCase())) && (
            <div className="flex flex-col lg:flex-row gap-10 items-center">

              {/* IMAGE */}
              <div className="w-full max-w-3xl flex justify-center">
                <img
                  src="/img/Irrigation-3.png"
                  alt="About"
                  className="w-full object-contain"
                />
              </div>

              {/* CONTENT */}
              <div className="w-full">
                <div className="space-y-2">

                  {/* TITLE + READ MORE */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h1 className="text-2xl sm:text-3xl font-semibold">
                      Automated Farming
                    </h1>

                    <Link to="/blogdetails">
                      <span className="text-[#2169ABE5] text-lg font-medium">
                        Read More →
                      </span>
                    </Link>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-[#808080] text-lg">
                    Water is the lifeline of agriculture, but managing it correctly is one of the biggest challenges farmers face today.
                    Too much water leads to crop diseases, while too little water reduces plant growth and yield. To solve this, farmers are
                    adopting Irrigation Monitoring a smart system that tracks water usage, soil moisture, and field conditions in real time.
                  </p>

                  <p className="text-[#808080] text-lg">
                    Irrigation monitoring is the process of using digital tools, sensors, and smart devices to measure and track
                    how much water crops receive. Instead of guessing when to irrigate, farmers get accurate data about:</p>

                  {/* LIST */}
                  <ul className="list-disc pl-6 space-y-2 text-left text-lg text-[#808080]">
                    <li>Soil moisture levels</li>
                    <li>Water flow rate</li>
                    <li>Water pressure</li>
                    <li>Weather conditions</li>
                    <li>Irrigation timing</li>
                    <li>Field temperature and humidity</li>
                  </ul>

                  {/* AUTHOR */}
                  <div className="justify-self-end">
                    <h2 className="text-2xl font-semibold">Talia Taylor</h2>
                    <p className="text-lg text-gray-500">
                      Digital Marketing Director @ Quantum
                    </p>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      <div>
        <IrrigationProducts />
      </div>
    </div>

  )
}
