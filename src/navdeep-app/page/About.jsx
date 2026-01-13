import React from 'react'
import IrrigationProducts from './Irrigation-Products'

export default function About() {
    return (
        <div>
            {/* Section - 1 */}
            <div className="container section-padding">
                <div className="flex flex-col lg:flex-row gap-10 items-center">

                    {/* Image */}
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <img
                            src="/img/About-1.png"
                            alt="About"
                            className="w-full max-w-md lg:max-w-150 object-contain"
                        />
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2 flex items-center">
                        <div className="space-y-4 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl font-semibold">
                                Trusted Irrigation Experts Delivering Precision Farming Solutions
                            </h1>
                            <div className="border-b-4 border-[#006faf] w-32 mb-2 flex lg:justify-self-start justify-self-center"></div>


                            <p className="text-[#808080]  text-xl w-full ">
                                Navdeep Irrigation is a trusted name in advanced drip and sprinkler
                                irrigation solutions, dedicated to helping farmers achieve higher
                                productivity with efficient water management. With a strong focus on
                                innovation, quality, and long-lasting performance, we provide a
                                complete range of irrigation products including filters, fittings,
                                valves, laterals, and accessories.
                            </p>

                            <p className="text-[#808080] text-xl">
                                Backed by technical expertise and a commitment to customer satisfaction,
                                Navdeep Irrigation continues to serve farmers with modern systems
                                designed for maximum efficiency and consistent field results. Whether
                                it's small farms or large agricultural projects, we ensure superior
                                product quality and dependable service every step of the way.
                            </p>
                        </div>
                    </div>

                </div>
            </div>


            {/* Section - 2 */}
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
            </div>

            {/* Section - 3 */}
            <div className="container section-padding">
                <div className="flex flex-col lg:flex-row gap-5 items-center">

                    {/* Content */}
                    <div className="w-full lg:w-1/2 items-center">
                        <div className="space-y-4 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl font-semibold">
                                History of our Company
                            </h1>
                            <div className="border-b-4 border-[#006faf] w-32 mb-2 flex lg:justify-self-start justify-self-center"></div>

                            <p className="text-[#808080] text-xl leading-relaxed">
                                [Company Name] began its operations in [Year] and has steadily
                                grown from a small unit into a progressive and forward-thinking organization.
                                At [Company Name], we continuously explore new opportunities for
                                growth and are committed to delivering the best irrigation solutions to our clients.
                                Our philosophy revolves around exceeding customer expectations and creating
                                long-term value through dedicated service.
                            </p>

                            <p className="text-[#808080] text-xl leading-relaxed">
                                Guided by a strong customer-centric approach, we have made several strategic advancements
                                to strengthen our capabilities. Our well-developed infrastructure enables us to produce a
                                high-quality range of irrigation products that meet industry standards. Equipped with advanced
                                tool rooms and a modern injection molding division, we manufacture a wide variety of drip irrigation
                                components with precision. Additionally, our facility includes the necessary instruments and equipment
                                to support thorough quality checks and inspections, ensuring reliable performance in every product we deliver.
                            </p>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="lg:w-1/2 flex justify-center">
                        <img
                            src="public/img/Company-History.png"
                            alt="About"
                            className="w-full object-contain"
                        />
                    </div>

                </div>
            </div>

            {/* section - 4 */}
            <div className="container section-padding">

                {/* Image Wrapper */}
                <div className="relative rounded-xl overflow-hidden">

                    {/* Image */}
                    <img
                        src="/img/About-Irrigation Products.jpg"
                        alt="Irrigation Products"
                        className="w-full h-[450px] sm:h-[420px] md:h-[420px] lg:h-[480px] object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30"></div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center">
                        <div className="flex flex-col lg:flex-row justify-between items-center
                      gap-6 w-full px-5 sm:px-8 lg:px-10">

                            {/* Text */}
                            <div className="space-y-4 max-w-4xl text-center lg:text-left">
                                <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold">
                                    Enhance Your Farm with Irrigation Products that Deliver Results
                                </h1>

                                <p className="text-white text-base sm:text-lg">
                                    Our irrigation products are built with high-performance materials,
                                    deliver reliable results in the field, ensure consistent water flow,
                                    and help keep crops healthy and well-nourished.
                                </p>
                            </div>

                            {/* Button */}
                            <div className="flex justify-center lg:justify-end">
                                <button
                                    className="text-white border-2 border-white rounded-2xl px-6 py-3
                       transition-colors duration-300
                       hover:bg-white hover:text-[#006faf] cursor-pointer">
                                    Explore Products →
                                </button>
                            </div>

                        </div>
                    </div>

                </div>
            </div>


            {/* Section - 5 */}
            <div className="container section-padding py-5 space-y-4">
                <div className='space-y-4'>
                    <h1 className="text-4xl font-semibold text-center lg:text-left">
                        Why Farmers Trust Us?
                    </h1>
                    <div className="border-b-4 border-[#006faf] w-32 mb-2 flex lg:justify-self-start justify-self-center"></div>
                </div>

                <div className="py-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Card - 1 */}
                        <div className="border border-gray-200 rounded-2xl p-5 sm:p-8 lg:p-10 space-y-10 hover:shadow-lg">

                            {/* Title + Icon */}
                            <div className="flex flex-col md:flex-row items-center sm:items-center gap-5 md:gap-12">

                                <h3 className="text-xl sm:text-2xl text-center md:text-left font-semibold max-w-[50%]">
                                    Eco-friendly Products
                                </h3>

                                <div className="bg-[#7EC141] p-3 rounded-full shrink-0">
                                    <img
                                        src="/img/FarmersTrust-1.png"
                                        alt="Eco friendly"
                                        className="w-12 h-12"
                                    />
                                </div>
                            </div>

                            <div className="border-b border-gray-200"></div>

                            {/* Description */}
                            <p className="text-[#666666] text-xl text-center md:text-left">
                                There are many variations of passages of lorem ipsum available but
                                the majority have suffered alteration.
                            </p>
                        </div>

                        {/* Card - 2 */}
                        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-10 hover:shadow-lg transition">

                            {/* Title + Icon */}
                            <div className="flex flex-col md:flex-row items-center sm:items-center gap-5 md:gap-12">

                                <h3 className="text-xl sm:text-2xl text-center md:text-left font-semibold max-w-[50%]">
                                    Trusted by Farmers
                                </h3>

                                <div className="bg-[#7EC141] p-3 rounded-full shrink-0">
                                    <img
                                        src="/img/FarmersTrust-2.png"
                                        alt="Eco friendly"
                                        className="w-12 h-12"
                                    />
                                </div>
                            </div>

                            <div className="border-b border-gray-200"></div>

                            {/* Description */}
                            <p className="text-[#666666] text-xl text-center md:text-left">
                                There are many variations of passages of lorem ipsum available but
                                the majority have suffered alteration.
                            </p>
                        </div>

                        {/* Card - 3 */}
                        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-10 hover:shadow-lg transition">

                            {/* Title + Icon */}
                            <div className="flex flex-col md:flex-row items-center sm:items-center gap-5 md:gap-12">

                                <h3 className="text-xl sm:text-2xl text-center md:text-left font-semibold max-w-[50%]">
                                    Affordable Products
                                </h3>

                                <div className="bg-[#7EC141] p-3 rounded-full shrink-0">
                                    <img
                                        src="/img/FarmersTrust-3.png"
                                        alt="Eco friendly"
                                        className="w-12 h-12"
                                    />
                                </div>
                            </div>

                            <div className="border-b border-gray-200"></div>

                            {/* Description */}
                            <p className="text-[#666666] text-xl text-center md:text-left">
                                There are many variations of passages of lorem ipsum available but
                                the majority have suffered alteration.
                            </p>
                        </div>

                        {/* Card - 4 */}
                        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-10 hover:shadow-lg transition">

                            {/* Title + Icon */}
                            <div className="flex flex-col md:flex-row items-center sm:items-center gap-5 md:gap-12">

                                <h3 className="text-xl sm:text-2xl text-center md:text-left font-semibold max-w-[50%]">
                                    Quality Products
                                </h3>

                                <div className="bg-[#7EC141] p-3 rounded-full shrink-0">
                                    <img
                                        src="/img/FarmersTrust-4.png"
                                        alt="Eco friendly"
                                        className="w-12 h-12"
                                    />
                                </div>
                            </div>

                            <div className="border-b border-gray-200"></div>

                            {/* Description */}
                            <p className="text-[#666666] text-xl text-center md:text-left">
                                There are many variations of passages of lorem ipsum available but
                                the majority have suffered alteration.
                            </p>
                        </div>


                        {/* Card - 5 */}
                        <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-10 hover:shadow-lg transition">

                            {/* Title + Icon */}
                            <div className="flex flex-col md:flex-row items-center sm:items-center gap-5 md:gap-12">

                                <h3 className="text-xl sm:text-2xl text-center md:text-left font-semibold max-w-[50%]">
                                    Modern Equipment
                                </h3>

                                <div className="bg-[#7EC141] p-3 rounded-full shrink-0">
                                    <img
                                        src="/img/FarmersTrust-5.png"
                                        alt="Eco friendly"
                                        className="w-12 h-12"
                                    />
                                </div>
                            </div>

                            <div className="border-b border-gray-200"></div>

                            {/* Description */}
                            <p className="text-[#666666] text-xl text-center md:text-left">
                                There are many variations of passages of lorem ipsum available but
                                the majority have suffered alteration.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            {/* Section -6 */}
            <div className="container section-padding space-y-6">

                {/* Heading */}
                <div className="space-y-4">
                    <h1 className="text-2xl sm:text-3xl font-semibold text-center lg:text-left">
                        Why People Choose Us?
                    </h1>
                    <div className="border-b-4 border-[#006faf] w-32 mx-auto lg:mx-0"></div>
                </div>

                {/* Content */}
                <div className="bg-white 2xl:h-190">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 2xl:gap-20">

                        {/* Image Section */}
                        <div className="relative mx-auto">
                            <img
                                src="/img/PeopleChooseUs-1.png"
                                alt="People Choose Us"
                                className="rounded-2xl"
                            />

                            {/* Overlay Image (Desktop Only) */}
                            <div className="hidden 2xl:block absolute right-[-82px] top-135 -translate-y-1/2">
                                <img
                                    src="/img/PeopleChooseUs-2.png"
                                    alt="Overlay"
                                    className="w-ful"
                                />
                            </div>
                        </div>

                        {/* Text Section */}
                        <div className='xl:text-left text-center justify-items-center'>
                            <div className="space-y-6 xl:space-y-10">
                                {[
                                    "Innovative & Contemporary Product Designs",
                                    "Over a Decade of Industry Expertise",
                                    "Premium, Reliable Product Range",
                                    "High Customer Satisfaction Guaranteed",
                                    "Affordable & Market-Friendly Pricing",
                                    "On-Time Product Dispatch, Every Time",
                                ].map((text, i) => (
                                    <p
                                        key={i}
                                        className="text-lg lg:text-2xl xl:text-3xl w-full
                                         font-semibold gap-3"
                                    >
                                        <div className='flex items-start'>
                                            <img src="public/img/entypo_drop.png" alt="" className='h-10 w-10' />
                                            <span>{text}</span>
                                        </div>
                                    </p>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {/* Section - 7 */}
            <section className="container relative overflow-hidden 2xl:bg-white 2xl:h-180">
                <div className="relative  ">

                    {/* Left Image */}
                    <div className="">
                        <img
                            src="/img/Mission-1.png"
                            alt="Irrigation"
                            className="absolute right-20 -top-20  hidden 2xl:block"
                        />
                    </div>

                    {/* Right Green Box */}
                    <div className="relative bg-[#7EC141] rounded-2xl px-6 sm:px-10 xl:px-24 py-12 lg:py-16 w-full 2xl:w-[75%]">
                        <div className="w-full 2xl:w-186 text-white space-y-5">
                            <div className='2xl:text-left text-center space-y-5 2xl:justify-items-start justify-items-center '>
                                <h2 className="text-2xl sm:text-5xl font-semibold">
                                    Our Mission
                                </h2>

                                <div className="w-24 border-b-4 border-[#006faf]  2xl:ml-0" />

                                <p className="text-sm sm:text-lg xl:text-xl leading-relaxed w-full">
                                    Our mission is to build a strong niche in the drip irrigation industry by offering innovative,
                                    reliable, and high-quality irrigation solutions. We are committed to empowering farmers with advanced,
                                    water-efficient technologies that promote healthier crops and boost productivity. By focusing on continuous improvement,
                                    superior product performance, and dedicated farmer support, we aim to become a trusted and leading brand in modern drip irrigation systems.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Decorative Leaf */}
                    <div className="hidden 2xl:block absolute -right-2 -bottom-100 -translate-y-1/2">
                        <img
                            src="/img/OurMission.png"
                            alt="Our Mission"
                            className="w-full h-full object-cover"

                        />
                    </div>
                </div>
            </section>

            {/* section - 8 */}
            <section className="container relative overflow-hidden 2xl:bg-white 2xl:h-170">
                <div className="relative flex items-center justify-center ">

                    {/* Left Image */}
                    <div className="">
                        <img
                            src="/img/Mission-1.png"
                            alt="Irrigation"
                            className="relative -top-23 left-19 z-0 w-125  object-cover hidden 2xl:block"
                        />
                    </div>

                    {/* Right Green Box */}
                    <div className="relative bg-[#7EC141] rounded-2xl px-6 sm:px-10 xl:px-24 py-12 lg:py-16 w-full 2xl:w-full">
                        <div className="w-full 2xl:lg:w-2/2 text-white space-y-5">
                            <div className='2xl:text-left text-center space-y-5 2xl:justify-items-end justify-items-center'>
                                <h2 className="text-2xl sm:text-5xl font-semibold text-left 2xl:text-right">
                                    Our Vision
                                </h2>

                                <div className="w-24 border-b-4 border-[#006faf] 2xl:ml-auto my-4" />

                                <p className="2xl:text-right text-sm sm:text-lg xl:text-xl leading-relaxed w-full 2xl:max-w-3xl ">
                                    Our vision is to become a leading name in the drip irrigation industry by
                                    shaping the future of water-efficient farming. We aspire to drive
                                    agricultural growth through innovative, reliable, and high-quality
                                    irrigation technologies that support sustainable farming practices. By
                                    continuously advancing our products and strengthening farmer-focused
                                    solutions, we envision creating a world where every farmer achieves
                                    healthier crops, higher productivity, and long-term success through
                                    modern irrigation systems.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Decorative Leaf */}
                    <img
                        src="/img/OurVision.png"
                        alt=""
                        className=" absolute -left-3 top-45 hidden 2xl:block"
                    />
                </div>
            </section>





            <div>
                <IrrigationProducts />
            </div>
        </div>

    )
}
