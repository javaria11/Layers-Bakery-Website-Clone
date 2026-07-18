import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    { id: 0, image: '2-1.jpg', alt: 'Slide 1' },
    { id: 1, image: '4-1.jpg', alt: 'Slide 2' }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative w-full h-screen max-h-[365px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={getImageUrl(slide.image)} 
            alt={slide.alt} 
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Order Online Button */}
      <div className="absolute top-[65%] left-[10%] z-50 hidden md:block">
        <Link to="/menu" className="block">
          <img 
            src={getImageUrl('order.png')} 
            alt="Order Online" 
            className="w-[140px] h-[140px]"
          />
        </Link>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-20">
        <button 
          onClick={prevSlide}
          className="cursor-pointer hover:scale-110 transition-transform"
        >
          <i className="fa-solid fa-angle-left text-white text-3xl"></i>
        </button>
        <button 
          onClick={nextSlide}
          className="cursor-pointer hover:scale-110 transition-transform"
        >
          <i className="fa-solid fa-angle-right text-white text-3xl"></i>
        </button>
      </div>

      {/* Slide Indicators (Optional) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero