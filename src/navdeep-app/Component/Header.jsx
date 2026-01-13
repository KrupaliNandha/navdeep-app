import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FaChevronRight,
  FaChevronUp,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { RiShoppingBagLine } from "react-icons/ri";


export default function Header() {
  const { pathname } = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(1);

  // Mobile accordion states
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobilePipeOpen, setMobilePipeOpen] = useState(false);
  const [mobileBallvalueOpen, setMobileBallvalueOpen] = useState(false);
  const [mobileMinisprinklerOpen, setMobileMinisprinklerOpen] = useState(false);
  const [mobileDripaccessoriesOpen, setMobileDripaccessoriesOpen] =
    useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMenuOpen(false);
    setIsMegaOpen(false);
    setMobileProductsOpen(false);
    setMobileFilterOpen(false);
    setMobilePipeOpen(false);
    setMobileBallvalueOpen(false);
    setMobileMinisprinklerOpen(false);
    setMobileDripaccessoriesOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    isActive ? "text-[#006faf] font-semibold" : "";

  const filterRoutes = [
    "/RaindripFilter",
    "/YHose",
    "/DiscFilter",
    "/RainDeripDisc",
  ];

  const pipesRoutes = [
    "/rainpipe16MM",
    "/rainpipe20MM",
    "/drippipe16MM",
    "/ldpe12MM"
  ];

  const BallRoutes = [
    "/flangedBallValue",
    "/threadedBallValue",
    "/threeWayBallValue",
    "/weldedBallValue"
  ];

  const SprinklerRoutes = [
    "/blueCap",
    "/greenCap",
    "/orangeNozzle",
    "/whiteRedRotor"
  ];

  const DripAccessoriseRoutes = [
    "/dripCap",
    "/dripElbow",
    "/driptee",
    "/threadedunion"
  ];

  const isFilterActive = filterRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  const isPipeActive = pipesRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  const isBallActive = BallRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  const isSprinklerActive = SprinklerRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  const isDripAccessorisActive = DripAccessoriseRoutes.some((path) =>
    location.pathname.startsWith(path)
  );


  const productRoutes = ["/products", ...filterRoutes, ...pipesRoutes, ...BallRoutes,
    ...SprinklerRoutes, ...DripAccessoriseRoutes];

  const isProductsActive = productRoutes.some((path) =>
    location.pathname.startsWith(path)
  );


  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    // Initial load
    updateCartCount();

    // Listen to cart changes
    window.addEventListener("storage", updateCartCount); // other tabs
    window.addEventListener("cartUpdated", updateCartCount); // same tab

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  return (
    <>
      {/* HEADER FIXED */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg p-2 overflow-visible">
        <div className="section-padding-header flex justify-between items-center container">
          {/* LOGO */}
          <NavLink className="pt-3" to="/">
            <img src="/img/Logo - 1 1.png" alt="logo" className="h-12 border-none" />
          </NavLink>

          {/* MOBILE TOGGLE */}
          <button
            className="lg:hidden text-2xl ml-auto pr-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* MENU */}
          <ul
            className={`${isMenuOpen ? "flex" : "hidden"}
                           fixed top-[72px] left-0 w-full max-h-[calc(100vh)] h-100 overflow-y-auto
                          lg:static lg:flex lg:min-h-0 lg:overflow-visible lg:h-full lg:w-auto
                          flex-col lg:flex-row gap-5 lg:gap-8 text-lg lg:text-xl font-medium
                           bg-white lg:bg-transparent section-padding-header p-10 lg:p-0
                          shadow-lg lg:shadow-none items-start lg:items-center z-40 `}>

            {/* HOME */}
            <li >
              <NavLink to="/" className={linkClass} >
                Home
              </NavLink>
            </li>

            {/* DESKTOP MEGA MENU */}
            <li className="relative hidden lg:block">
              <div
                className="relative group"
                onMouseEnter={() => setIsMegaOpen(true)}
                onMouseLeave={() => setIsMegaOpen(false)}
              >
                <NavLink
                  to="/products"
                  className={(nav) =>
                    `flex items-center gap-1 h-12 whitespace-nowrap ${linkClass(nav)}`
                  }
                >
                  Products
                  {isMegaOpen ? (
                    <FaChevronUp className="w-3 h-3" />
                  ) : (
                    <FaChevronDown className="w-3 h-3" />
                  )}
                </NavLink>

                {/* Hover buffer */}
                <div className="absolute left-0 top-full h-[20px] w-full bg-transparent cursor-pointer"></div>

                {/* Mega Menu */}
                <div
                  className={`absolute left-68 top-[calc(100%+18px)] -translate-x-1/2 w-[1100px] max-w-[95vw] bg-white shadow-2xl z-50 flex transition-all duration-300 ease-out  
                  ${isMegaOpen
                      ? "opacity-100 pointer-events-auto translate-y-0"
                      : "opacity-0 pointer-events-none -translate-y-2"}`}
                >
                  {/* LEFT */}
                  <div className="w-[350px] max-w-[95vw] p-6 bg-gradient-to-t from-[#7EC141] to-[#15ABF6] space-y-5">
                    <h2 className="text-4xl text-white">Products</h2>
                    <p className="text-white">
                      Complete irrigation solutions including filters, pipes,
                      Ball Value, sprinklers & Drip Accessories.
                    </p>
                    <Link to="/products">
                      <button className="mt-6 text-white flex gap-3 cursor-pointer items-center">
                        View All Products →
                      </button>
                    </Link>
                  </div>

                  {/* CENTER */}
                  <ul className="w-[300px] max-w-[95vw] p-5">
                    {[
                      { id: 1, name: "Filter" },
                      { id: 2, name: "Rain Pipes" },
                      { id: 3, name: "Ball Valve" },
                      { id: 4, name: "Mini Sprinkler" },
                      { id: 5, name: "Drip Accessories" },
                    ].map((item) => (
                      <li
                        key={item.id}
                        onMouseEnter={() => setActiveProduct(item.id)}
                        className={`flex justify-between items-center p-3 cursor-pointer ${activeProduct === item.id
                          ? "bg-gray-200"
                          : "hover:bg-gray-100"
                          }`}
                      >
                        {item.name}
                        <FaChevronRight />
                      </li>
                    ))}
                  </ul>

                  {/* RIGHT */}
                  <div className="flex-1 p-6 grid grid-cols-2 gap-4">
                    {activeProduct === 1 &&
                      [
                        { img: "/img/Mega-Filter-1.png", title: "Raindrip (Screen) Filter", link: "/RaindripFilter" },
                        { img: "/img/Mega-Filter-2.png", title: "Y Hose Filter", link: "/YHose" },
                        { img: "/img/Mega-Filter-3.png", title: "Disc Filter", link: "/DiscFilter" },
                        { img: "/img/Mega-Filter-4.png", title: "Raindrip Disc Filter", link: "/RainDeripDisc" },
                      ].map((item, i) => (
                        <Link
                          key={i}
                          to={item.link}
                          className="text-center block hover:scale-105 transition"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            className="mx-auto h-30 cursor-pointer "
                          />
                          <p className="text-sm mt-2">{item.title}</p>
                        </Link>
                      ))}

                    {activeProduct === 2 &&
                      [
                        { img: "/img/Mega-RainPipe-1.png", title: "16MM Rain Pipe", link: "/rainpipe16MM" },
                        { img: "/img/Mega-RainPipe-2.png", title: "20MM Rain Pipe", link: "/rainpipe20MM" },
                        { img: "/img/Mega-RainPipe-3.png", title: "12MM LDPE Pipe", link: "/ldpe12MM" },
                        { img: "/img/Mega-RainPipe-4.png", title: "16MM Drip Pipe", link: "/drippipe16MM" },
                      ].map((item, i) => (
                        <Link
                          key={i}
                          to={item.link}
                          className="text-center block hover:scale-105 transition"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            className="mx-auto h-30 cursor-pointer"
                          />
                          <p className="text-sm mt-2">{item.title}</p>
                        </Link>
                      ))}


                    {activeProduct === 3 &&
                      [
                        { img: "/img/Mega-Ball-1.png", title: "Flanged Ball Value", link: "/flangedBallValue" },
                        { img: "/img/Mega-Ball-2.png", title: "Threaded Ball Valve", link: "/threadedBallValue" },
                        { img: "/img/Mega-Ball-3.png", title: "Welded Ball Valve", link: "/weldedBallValue" },
                        { img: "/img/Mega-Ball-4.png", title: "Three-Way Ball Valve", link: "/threeWayBallValue" },
                      ].map((item, i) => (
                        <Link
                          key={i}
                          to={item.link}
                          className="text-center block hover:scale-105 transition"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            className="mx-auto h-30 cursor-pointer"
                          />
                          <p className="text-sm mt-2">{item.title}</p>
                        </Link>
                      ))}

                    {activeProduct === 4 &&
                      [
                        { img: "public/img/Mega-sprinkler-1.png", title: "Mini Sprinkler-Green Cap Adjustable", link: "/greenCap" },
                        { img: "public/img/Mega-sprinkler-2.png", title: "Mini Sprinkler-White & Red Rotor", link: "/whiteRedRotor" },
                        { img: "public/img/Mega-sprinkler-3.png", title: "Mini Sprinkler-Blue Cap Adjustable", link: "/blueCap" },
                        { img: "public/img/Mega-sprinkler-4.png", title: "Mini Sprinkler-Orange Nozzle", link: "/orangeNozzle" },
                      ].map((item, i) => (
                        <Link
                          key={i}
                          to={item.link}
                          className="text-center block hover:scale-105 transition"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            className="mx-auto h-30 cursor-pointer"
                          />
                          <p className="text-sm mt-2">{item.title}</p>
                        </Link>
                      ))}

                    {activeProduct === 5 &&
                      [
                        { img: "public/img/Mega-Drip-1.png", title: "Threaded Union Connector", link: "/threadedunion" },
                        { img: "public/img/Mega-Drip-2.png", title: "Drip Elbow Connector", link: "/dripElbow" },
                        { img: "public/img/Mega-Drip-3.png", title: "Drip Tee Connector", link: "/driptee" },
                        { img: "public/img/Mega-Drip-4.png", title: "Drip End Cap / Stopper", link: "/dripCap" },
                      ].map((item, i) => (
                        <Link
                          key={i}
                          to={item.link}
                          className="text-center block hover:scale-105 transition"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            className="mx-auto h-30 cursor-pointer"
                          />
                          <p className="text-sm mt-2">{item.title}</p>
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </li>

            {/* ================= MOBILE PRODUCTS ================= */}
            <li className="lg:hidden w-full">

              {/* PRODUCTS ROW */}
              <div className="flex justify-between items-center w-full ">

                {/* LEFT: TEXT → PAGE */}
                <NavLink
                  to="/products"
                  className={`flex justify-between items-center w-full font-semibold
                        ${isProductsActive ? "text-[#006faf]" : "text-black"}`}
                >
                  Products
                </NavLink>


                {/* RIGHT: ARROW → TOGGLE */}
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                >
                  {mobileProductsOpen ? <FaChevronDown className="text-xl h-5 w-5" /> : <FaChevronRight className="text-xl h-5 w-5" />}
                </button>
              </div>

              {/* SUB MENU */}
              {mobileProductsOpen && (
                <ul className="pl-6 mt-2 space-y-3">

                  {/* FILTER */}
                  {mobileProductsOpen && (
                    <ul className=" mt-2 space-y-3">

                      {/* FILTER HEADER */}
                      <div className="flex justify-between items-center">
                        <span
                          className={`font-medium transition ${isFilterActive ? "text-[#006faf]" : "text-black"
                            }`}
                        >
                          Filter
                        </span>

                        <button onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
                          {mobileFilterOpen ? (
                            <FaChevronDown className="h-5 w-5" />
                          ) : (
                            <FaChevronRight className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      {/* FILTER SUBMENU */}
                      {mobileFilterOpen && (
                        <ul className="pl-8 space-y-2">
                          <NavLink to="/RaindripFilter" className={linkClass}>
                            Raindrip (Screen) Filter
                          </NavLink> <br />

                          <NavLink to="/YHose" className={linkClass}>
                            Y Hose Filter
                          </NavLink> <br />

                          <NavLink to="/DiscFilter" className={linkClass}>
                            Disc Filter
                          </NavLink> <br />

                          <NavLink to="/RainDeripDisc" className={linkClass}>
                            Raindrip Disc Filter
                          </NavLink> <br />
                        </ul>
                      )}
                    </ul>
                  )}



                  {/* RAIN PIPE */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`font-medium transition ${isPipeActive ? "text-[#006faf]" : "text-black"
                        }`}
                    >
                      Rain pipe
                    </span>

                    <button onClick={() => setMobilePipeOpen(!mobilePipeOpen)}>
                      {mobilePipeOpen ? (
                        <FaChevronDown className="h-5 w-5" />
                      ) : (
                        <FaChevronRight className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  {mobilePipeOpen && (
                    <ul className="pl-4 space-y-1">
                      <NavLink to="/rainpipe16MM" className={linkClass}>
                        16MM Rain Pipe
                      </NavLink> <br />
                      <NavLink to="/rainpipe20MM" className={linkClass}>
                        20MM Rain Pipe
                      </NavLink> <br />
                      <NavLink to="/ldpe12MM" className={linkClass}>
                        12MM LDPE Pipe
                      </NavLink> <br />
                      <NavLink to="/drippipe16MM" className={linkClass}>
                        16MM Drip Pipe
                      </NavLink> <br />
                    </ul>
                  )}

                  {/* Ball Value */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`font-medium transition ${isBallActive ? "text-[#006faf]" : "text-black"
                        }`}
                    >
                      Ball Value
                    </span>

                    <button onClick={() => setMobileBallvalueOpen(!mobileBallvalueOpen)}>
                      {mobileBallvalueOpen ?
                        (<FaChevronDown className="text-xl h-5 w-5" />
                        ) : (
                          <FaChevronRight className="text-xl h-5 w-5" />)}
                    </button>
                  </div>

                  {mobileBallvalueOpen && (
                    <ul className="pl-4 space-y-1">
                      <NavLink to="/flangedBallValue" className={linkClass}>
                        Flanged Ball Valve
                      </NavLink> <br />
                      <NavLink to="/threadedBallValue" className={linkClass}>
                        Threaded Ball Valve
                      </NavLink> <br />
                      <NavLink to="/weldedBallValue" className={linkClass}>
                        Welded Ball Valve
                      </NavLink> <br />
                      <NavLink to="/threeWayBallValue" className={linkClass}>
                        Three-Way Ball Valve
                      </NavLink> <br />
                    </ul>
                  )}

                  {/* Mini Sprinkler */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`font-medium transition ${isSprinklerActive ? "text-[#006faf]" : "text-black"
                        }`}
                    >
                      Mini Sprinkler
                    </span>

                    <button onClick={() => setMobileMinisprinklerOpen(!mobileMinisprinklerOpen)}>
                      {mobileMinisprinklerOpen ?
                        (<FaChevronDown className="text-xl h-5 w-5" />
                        ) : (
                          <FaChevronRight className="text-xl h-5 w-5" />)}
                    </button>
                  </div>

                  {mobileMinisprinklerOpen && (
                    <ul className="pl-4 space-y-1">
                      <NavLink to="/greenCap" className={linkClass}>
                        Mini Sprinkler-Green Cap Adjustable
                      </NavLink> <br />
                      <NavLink to="/whiteRedRotor" className={linkClass}>
                        Mini Sprinkler-White & Red Rotor
                      </NavLink> <br />
                      <NavLink to="/blueCap" className={linkClass}>
                        Mini Sprinkler-Blue Cap Adjustable
                      </NavLink> <br />
                      <NavLink to="/orangeNozzle" className={linkClass}>
                        Mini Sprinkler-Orange Nozzle
                      </NavLink> <br />
                    </ul>
                  )}


                  {/* Drip Accessories */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`font-medium transition ${isDripAccessorisActive ? "text-[#006faf]" : "text-black"
                        }`}
                    >
                      Drip Accessories
                    </span>
                    <button onClick={() => setMobileDripaccessoriesOpen(!mobileDripaccessoriesOpen)}>
                      {mobileDripaccessoriesOpen ?
                        (<FaChevronDown className="text-xl h-5 w-5" />
                        ) : (
                          <FaChevronRight className="text-xl h-5 w-5" />)}
                    </button>
                  </div>

                  {mobileDripaccessoriesOpen && (
                    <ul className="pl-4 space-y-1">
                      <NavLink to="/threadedunion" className={linkClass}>
                        Threaded Union Connector
                      </NavLink> <br />
                      <NavLink to="/dripElbow" className={linkClass}>
                        Drip Elbow Connector
                      </NavLink> <br />
                      <NavLink to="/driptee" className={linkClass}>
                        Drip Tee Connector
                      </NavLink> <br />
                      <NavLink to="/dripCap" className={linkClass}>
                        Drip End Cap / Stopper
                      </NavLink> <br />
                    </ul>
                  )}

                </ul>
              )}
            </li>

            {/* OTHER LINKS */}
            <li>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className={linkClass}>
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/blogs" className={linkClass}>
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink to="/career" className={linkClass}>
                Career
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={linkClass}>
                Contact
              </NavLink>
            </li>

            <div className="lg:hidden flex gap-3 items-center">
              <img src="/img/ISO-logo.png" className="h-10" />
              <img src="/img/Make-in-india.png" className="h-10" />
            </div>
          </ul>


          <div className="flex gap-2 items-center ">
            {/* CART ICON */}
            <div className="flex items-center relative">
              <Link to="/addtocart" className="flex flex-col items-center">
                <LuShoppingCart className="h-7 w-7" />
              </Link>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>

            <div>
              <Link to="/order">
                <RiShoppingBagLine className="h-7 w-7" />
              </Link>
            </div>

            {/* DESKTOP LOGOS */}
            <div className="hidden lg:flex overflow-visible gap-3 items-center">
              <img src="/img/ISO-logo.png" className="h-10" />
              <img src="/img/Make-in-india.png" className="h-10" />
            </div>
          </div>


        </div>
      </div >

      {/* HEADER SPACER */}
      < div className="h-[80px]" ></div>
    </>
  );

}
