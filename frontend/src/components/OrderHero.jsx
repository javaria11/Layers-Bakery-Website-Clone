import React from "react"
import { Link } from "react-router-dom"
import banner from "../assets/menubanner.jpg"

const OrderHero = () => {
  return (
    <section className="relative w-full h-[300px] sm:h-[250px] md:h-[250px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={banner}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
          My Account
        </h1>

        <div className="text-sm sm:text-base md:text-lg">
          {/* HOME LINK */}
          <Link
            to="/"
            className="font-semibold hover:text-[#a5a5a5] transition"
          >
            Home
          </Link>

          <span className="mx-2 text-[#a5a5a5]">/</span>

          <span className="text-[#a5a5a5]">My account</span>
        </div>
      </div>
    </section>
  )
}

export default OrderHero