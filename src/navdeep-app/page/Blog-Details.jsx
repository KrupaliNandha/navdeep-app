import React from 'react'
import IrrigationProducts from './Irrigation-Products'

export default function BlogDetails() {
    return (
        <div>
            {/* Section - 1 */}
            <div className="container section-padding">
                {/* Image */}
                <div className='space-y-10'>
                    <h2 className='text-4xl'>The Future of Farming: How Automation Is Transforming Agriculture</h2>
                    <img
                        src="public/img/Blog-Details.png"
                        alt="Irrigation Products"
                        className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-2xl"
                    />
                    <div className='space-y-5 '>
                        <h2 className='text-xl font-semibold'>The Future of Farming: How Automation Is Transforming Agriculture</h2>
                        <p className='text-xl text-[#808080]'>Agriculture is undergoing one of the biggest transformations in its history. As the demand for food continues to
                            rise and natural resources become increasingly strained, farmers all over the world are turning to automation to boost efficiency, reduce manual labor, and improve crop quality. From AI-powered machinery to automated irrigation and drone monitoring,
                            technology is reshaping how we grow food — and the future of farming looks smarter than ever.</p>

                        <h2 className='text-2xl font-semibold'>Why Automation Is Becoming Essential</h2>
                        <p className='text-xl text-[#808080]'>Traditionally, farming has relied heavily on manual labor and
                            experience-based decision-making. But with unpredictable climate patterns, soil degradation, labor shortages,
                            and increasing global food demand, these methods are no longer enough.</p>
                    </div>

                    <div className='space-y-2'>
                        <h2 className='text-2xl font-semibold'>Automation helps solve these challenges through:</h2>

                        <div className='p-5'>
                            <ul className='list-disc'>
                                <li className='font-semibold text-xl'>Increased precision</li>
                            </ul>
                            <p className='text-xl text-[#808080]'>Automated machines can plant seeds, apply fertilizers, and distribute water with exact accuracy, reducing waste.</p>

                            <ul className='list-disc'>
                                <li className='font-semibold text-xl'>Higher productivity</li>
                            </ul>
                            <p className='text-xl text-[#808080]'>Tasks that once took hours now take minutes thanks to automated equipment.</p>

                            <ul className='list-disc'>
                                <li className='font-semibold text-xl'>Reduced labor dependency</li>
                            </ul>
                            <p className='text-xl text-[#808080]'>Robots and smart systems help fill the labor gap and reduce physical workload on farmers.</p>

                            <ul className='list-disc'>
                                <li className='font-semibold text-xl'>Consistency and reliability</li>
                            </ul>
                            <p className='text-xl text-[#808080]'>Automation ensures crops receive care at the right time, every time.</p>
                        </div>
                    </div>

                    <div className='space-y-2'>
                        <h2 className='text-2xl font-semibold'>Key Technologies Transforming Farming</h2>

                        <h3 className='text-2xl font-semibold'>1. Automated Machinery & Robotics</h3>
                        <p className='text-xl text-[#808080]'>Modern farms use smart tractors, robotic harvesters, and autonomous machines to handle repetitive tasks such as planting, weeding, and harvesting. These robots can operate day and night, improving output and reducing labor costs.</p>

                        <h3 className='text-2xl font-semibold'>2. Drone-Based Monitoring</h3>
                        <p className='text-xl text-[#808080]'>Drones equipped with high-resolution sensors give farmers real-time insights into crop health, soil conditions, and pest activity. This allows early detection of issues and timely intervention.</p>

                        <h3 className='text-2xl font-semibold'>3. Smart Irrigation Systems</h3>
                        <p className='text-xl text-[#808080]'>Automated irrigation adjusts water levels based on weather, soil moisture, and plant needs. This reduces water waste and ensures optimal growth — especially useful in water-scarce regions.</p>

                        <h3 className='text-2xl font-semibold'>4. AI & Data-Driven Farming</h3>
                        <p className='text-xl text-[#808080]'>Artificial intelligence helps predict crop yields, recommend planting schedules, and forecast diseases. Farmers can make informed decisions based on accurate data rather than guesswork.</p>

                        <h3 className='text-2xl font-semibold'>5. IoT Sensors & Precision Agriculture</h3>
                        <p className='text-xl text-[#808080]'>Connected sensors monitor temperature, humidity, pH levels, and nutrient content, helping farmers manage fields with pinpoint precision.</p>
                    </div>

                    <div className='space-y-5 '>
                        <h2 className='text-2xl font-semibold'>The Future of Agriculture Is Smarter, Faster & More Sustainable</h2>
                        <p className='text-xl text-[#808080]'>Automated farming is not just a trend — it is the future of global food production. As technology advances, farms will increasingly rely on robots, AI, and data-driven systems to grow more food using fewer resources.
                            This shift is essential for feeding the world’s growing population while protecting the planet.</p>

                        <p className='text-xl text-[#808080]'>The farmers who embrace automation today will be the leaders of tomorrow’s agricultural revolution.</p>
                    </div>

                </div>
            </div>

            <div>
                <IrrigationProducts />
            </div>
        </div>
    )
}
