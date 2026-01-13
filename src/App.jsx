import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { useEffect, useState } from 'react'
import './App.css'

import Header from './navdeep-app/Component/Header'
import Footer from './navdeep-app/Component/Footer'

import Home from './navdeep-app/page/Home-page'
import Products from './navdeep-app/page/Products'
import About from './navdeep-app/page/About'
import Gallery from './navdeep-app/page/Gallery'
import Blogs from './navdeep-app/page/Blogs'
import BlogDetails from './navdeep-app/page/Blog-Details'
import Career from './navdeep-app/page/Career'
import Contactpage from './navdeep-app/page/Contact-page'

import Addtocart from './navdeep-app/order/Add-to-cart'
import Address from './navdeep-app/order/Address'
import Payment from './navdeep-app/order/Payment'
import Order from './navdeep-app/order/order'
import Bynow from './navdeep-app/order/by-now'

// Filter-page
import RaindripFilter from './navdeep-app/page/Prodcut-details/Filter/Raindrip-Filter'
import DiscFilter from './navdeep-app/page/Prodcut-details/Filter/Disc-Filter'
import RainDeripDisc from './navdeep-app/page/Prodcut-details/Filter/Raindrip-Disc-Filter'
import YHose from './navdeep-app/page/Prodcut-details/Filter/Y-Hose-Filter'

//  Pipe-page
import RainPipe16MM from './navdeep-app/page/Prodcut-details/Pipe/16mm-RainPipe'
import RainPipe20MM from './navdeep-app/page/Prodcut-details/Pipe/20mm-RainPipe'
import DripPipe16MM from './navdeep-app/page/Prodcut-details/Pipe/16mm-DripPipe'
import LDPE12MM from './navdeep-app/page/Prodcut-details/Pipe/12mm-LDPE'

//  BallValue-page
import FlangedBallValue from './navdeep-app/page/Prodcut-details/Ball-Value/Flanged-BallValue'
import ThreadedBallValue from './navdeep-app/page/Prodcut-details/Ball-Value/Threaded-BallValue'
import ThreeWayBallValue from './navdeep-app/page/Prodcut-details/Ball-Value/Three-Way-BallValue'
import WeldedBallValue from './navdeep-app/page/Prodcut-details/Ball-Value/Welded-BallValue'

//  MiniSprinkler-page
import BlueCap from './navdeep-app/page/Prodcut-details/Sprinkler/Blue-Cap'
import GreenCap from './navdeep-app/page/Prodcut-details/Sprinkler/Green-Cap'
import OrangeNozzle from './navdeep-app/page/Prodcut-details/Sprinkler/Orange-Nozzle'
import WhiteRedRotor from './navdeep-app/page/Prodcut-details/Sprinkler/White-Red-Rotor'

//  DripAccessorise-page
import DripCap from './navdeep-app/page/Prodcut-details/DripAccessorise/Drip-Cap'
import DripElbow from './navdeep-app/page/Prodcut-details/DripAccessorise/Drip-Elbow-Connector'
import Driptee from './navdeep-app/page/Prodcut-details/DripAccessorise/Drip-Tee-Connector'
import Threadedunion from './navdeep-app/page/Prodcut-details/DripAccessorise/Threaded-Union-Connector'

function App() {
  const productsData = [
    { id: 1, name: "Rain Drip Filter", img: "/img/Mega-Filter-1.png", route: "/RaindripFilter", price: "3200", MRP: "3500" },
    { id: 6, name: "20MM Rain Pipe", img: "/img/Mega-RainPipe-2.png", route: "/rainpipe20MM", price: "65", MRP: "80" },
    { id: 12, name: "Three-Way Ball Valve", img: "/img/Mega-Ball-4.png", route: "/threeWayBallValue", price: "3000", MRP: "3200" },
    { id: 18, name: "Drip Elbow Connector", img: "/img/Mega-Drip-2.png", route: "/dripElbow", price: "249", MRP: "300" },

    { id: 8, name: "16MM Drip Pipe", img: "/img/Mega-RainPipe-4.png", route: "/drippipe16MM", price: "55", MRP: "70" },
    { id: 11, name: "Welded Ball Valve", img: "/img/Mega-Ball-3.png", route: "/weldedBallValue", price: "1800", MRP: "2000" },
    { id: 16, name: "Orange Nozzle Sprinkler", img: "/img/Mega-sprinkler-4.png", route: "/orangeNozzle", price: "249", MRP: "270" },
    { id: 2, name: "Y Hose Filter", img: "/img/Mega-Filter-2.png", route: "/YHose", price: "850", MRP: "1000" },

    { id: 20, name: "Drip End Cap / Stopper", img: "/img/Mega-Drip-4.png", route: "/dripCap", price: "149", MRP: "200" },
    { id: 13, name: "Green Cap Adjustable", img: "/img/Mega-sprinkler-1.png", route: "/greenCap", price: "259", MRP: "300" },
    { id: 7, name: "12MM LDPE", img: "/img/Mega-RainPipe-3.png", route: "/ldpe12MM", price: "35", MRP: "45" },
    { id: 3, name: "Disc Filter", img: "/img/Mega-Filter-3.png", route: "/DiscFilter", price: "2500", MRP: "3000" },

    { id: 10, name: "Threaded Ball Valve", img: "/img/Mega-Ball-2.png", route: "/threadedBallValue", price: "700", MRP: "900" },
    { id: 17, name: "Threaded Union Connector", img: "/img/Mega-Drip-1.png", route: "/threadedunion", price: "399", MRP: "430" },
    { id: 15, name: "Blue Cap Sprinkler", img: "/img/Mega-sprinkler-3.png", route: "/blueCap", price: "279", MRP: "300" },
    { id: 5, name: "16MM Rain Pipe", img: "/img/Mega-RainPipe-1.png", route: "/rainpipe16MM", price: "45", MRP: "70" },

    { id: 19, name: "Drip Tee Connector", img: "/img/Mega-Drip-3.png", route: "/driptee", price: "249", MRP: "310" },
    { id: 4, name: "RainDrip Disc Filter", img: "/img/Mega-Filter-4.png", route: "/RainDeripDisc", price: "5500", MRP: "6000" },
    { id: 9, name: "Flanged Ball Valve", img: "/img/Mega-Ball-1.png", route: "/flangedBallValue", price: "2500", MRP: "2700" },
    { id: 14, name: "White & Red Cap Sprinkler", img: "/img/Mega-sprinkler-2.png", route: "/whiteRedRotor", price: "229", MRP: "250" },
  ];

  // ✅ App load thaye tyare localStorage always update
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(productsData));
  }, []);
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/about' element={<About />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogdetails" element={<BlogDetails />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contactpage />} />

          <Route path="/addtocart" element={<Addtocart />} />
          <Route path="/address" element={<Address />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order" element={<Order />} />
          <Route path="/bynow/:id" element={<Bynow />} />

          {/* Filter-page */}
          <Route path='/RaindripFilter' element={<RaindripFilter />} />
          <Route path='/DiscFilter' element={<DiscFilter />} />
          <Route path='/RainDeripDisc' element={<RainDeripDisc />} />
          <Route path='/YHose' element={<YHose />} />


          {/* Pipe-page */}
          <Route path='/rainpipe16MM' element={<RainPipe16MM />} />
          <Route path='/rainpipe20MM' element={<RainPipe20MM />} />
          <Route path='/drippipe16MM' element={<DripPipe16MM />} />
          <Route path='/ldpe12MM' element={<LDPE12MM />} />


          {/* BallValue-page */}
          <Route path='/flangedBallValue' element={<FlangedBallValue />} />
          <Route path='/threadedBallValue' element={<ThreadedBallValue />} />
          <Route path='/threeWayBallValue' element={<ThreeWayBallValue />} />
          <Route path='/weldedBallValue' element={<WeldedBallValue />} />


          {/* MiniSprinkler-page */}
          <Route path='/blueCap' element={<BlueCap />} />
          <Route path='/greenCap' element={<GreenCap />} />
          <Route path='/orangeNozzle' element={<OrangeNozzle />} />
          <Route path='/whiteRedRotor' element={<WhiteRedRotor />} />


          {/* DripAccessorise-page */}
          <Route path='/dripCap' element={<DripCap />} />
          <Route path='/dripElbow' element={<DripElbow />} />
          <Route path='/driptee' element={<Driptee />} />
          <Route path='/threadedunion' element={<Threadedunion />} />

        </Routes>

        <Footer />
      </BrowserRouter>

    </>
  )
}

export default App
