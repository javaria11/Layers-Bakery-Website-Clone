import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  return (
    <>
      {/* Main Footer */}
      <footer className="relative text-center text-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            {/* Copyright Text */}
            <p className="text-sm font-medium text-[#777777]">
              © 2025 
              <span className="text-[#b09c6d]"> Layers Bakeshop </span>| Powered by 
              <a 
                href="https://matzsolutions.com/" 
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline text-[#242424] hover:text-[#b09c6d] transition-colors"
              >
                MATZ Solutions
              </a>
            </p>

            {/* Social Media Icons */}
            <div className="flex space-x-3">
              <a 
                href="https://www.facebook.com/layers.bakeshopp/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook" 
                className="text-3xl hover:scale-110 transition-transform duration-200"
              >
                <i className="fa-brands fa-facebook text-[#b09c6d] hover:text-[#8e7d57]"></i>
              </a>
              <a 
                href="https://www.instagram.com/layers.bakeshop" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram" 
                className="text-3xl hover:scale-110 transition-transform duration-200"
              >
                <i className="fa-brands fa-square-instagram text-[#b09c6d] hover:text-[#8e7d57]"></i>
              </a>
              <a 
                href="https://www.youtube.com/channel/UCh6oQJUBrMY_s5se30zjZpg" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube" 
                className="text-3xl hover:scale-110 transition-transform duration-200"
              >
                <i className="fa-brands fa-youtube text-[#b09c6d] hover:text-[#8e7d57]"></i>
              </a>
            </div>
          </div>

          {/* Decorative Footer Image */}
          <div className="flex w-full items-end">
            <div className="w-full flex justify-end">
              <img 
                src={getImageUrl('background3.png')} 
                alt="Decorative Footer" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation - Fixed at bottom on mobile only */}
      <footer className="fixed bottom-0 left-0 w-full bg-white shadow md:hidden flex justify-around py-2 z-40 border-t border-gray-200">
        <a 
          href="tel:+923001234567" 
          className="flex flex-col items-center text-gray-700 text-xs hover:text-[#b09c6d] transition-colors"
        >
          <i className="fa-solid fa-phone text-lg mb-1"></i>
          <span>Call Now</span>
        </a>
        
        <Link 
          to="/menu" 
          className="flex flex-col items-center text-gray-700 text-xs hover:text-[#b09c6d] transition-colors"
        >
          <i className="fa-solid fa-store text-lg mb-1"></i>
          <span>Shop</span>
        </Link>
        
        <Link 
          to="/wishlist" 
          className="flex flex-col items-center text-gray-700 text-xs hover:text-[#b09c6d] transition-colors"
        >
          <i className="fa-regular fa-heart text-lg mb-1"></i>
          <span>Wishlist</span>
        </Link>

        <button 
          className="flex flex-col items-center text-gray-700 text-xs relative hover:text-[#b09c6d] transition-colors"
          onClick={() => {
            console.log('Open cart')
          }}
        >
          <i className="fa-solid fa-cart-shopping text-lg mb-1"></i>
          <span>Cart</span>
          <span className="absolute -top-1 right-2 bg-[#b89a67] text-white text-xs rounded-full px-1.5 min-w-[20px] text-center">
            0
          </span>
        </button>

        <button 
          className="flex flex-col items-center text-gray-700 text-xs hover:text-[#b09c6d] transition-colors"
          onClick={() => {
            console.log('Open user')
          }}
        >
          <i className="fa-regular fa-user text-lg mb-1"></i>
          <span>Account</span>
        </button>
      </footer>
    </>
  )
}

export default Footer