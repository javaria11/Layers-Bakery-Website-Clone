import React, { useState } from 'react'

const PreFooterSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  return (
    <>
      {/* Video Section with Side Images */}
      <div className="container mx-auto py-6">
        <div className="flex flex-col md:flex-row justify-center items-start space-y-8 md:space-y-0 md:space-x-8">
          
          {/* Left Dream Image (hidden on small/medium, visible on lg+) */}
          <div className="flex-1 max-w-sm hidden lg:block">
            <img 
              src={getImageUrl('dream.png')} 
              alt="Cake slice with pouring syrup" 
              className="w-full h-auto"
            />
          </div>

          {/* Center Content */}
          <div className="flex-1 max-w-lg text-center">
            <p className="text-3xl font-serif text-gray-800 mb-4">
              Indulge Yourself Into The
            </p>
            <h2 className="text-3xl font-serif text-[#B09C6D] mb-6">
              Glimpse Of Heaven
            </h2>

            {/* Video Thumbnail / Player */}
            <div className="mt-12 flex flex-col items-center px-4 max-w-4xl mx-auto relative">
              {!isVideoOpen ? (
                <div className="relative group w-full">
                  <img 
                    src={getImageUrl('video image.jpeg')} 
                    alt="Video thumbnail" 
                    className="w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                  <button 
                    onClick={() => setIsVideoOpen(true)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <i className="fa-solid fa-circle-play text-white text-6xl drop-shadow-lg cursor-pointer hover:scale-110 transition-transform duration-300"></i>
                  </button>
                </div>
              ) : (
                <div className="relative w-full pt-[56.25%]">
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/v1diddz5JqM?autoplay=1" 
                    title="Layers Bakeshop Video" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </div>  
          </div>

          {/* Right Love Dream Image */}
          <div className="flex-1 max-w-sm hidden lg:block">
            <img 
              src={getImageUrl('love-deram.png')} 
              alt="Chocolate cake slice with sign" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Mobile App Download Section - visible only on small screens */}
      <div className="block md:hidden text-center space-y-6 py-4">
        {/* Heading */}
        <div>
          <p className="text-xs tracking-wide text-gray-500">
            DOWNLOAD OUR NEW APP TO STAY UPDATED ON LATEST PROMOTIONS
          </p>
          <h2 className="text-xl font-medium mt-1">
            <span className="text-[#c4a77d] italic">iOS</span> and 
            <span className="font-serif"> Android</span>
          </h2>
        </div>

        {/* Buttons stacked vertically */}
        <div className="flex flex-col items-center space-y-4">
          <a 
            href="https://apps.apple.com/app/layers-bakeshop/id1613423494" 
            target="_blank"
            rel="noopener noreferrer"
          >
            <img 
              src={getImageUrl('iOS.png')} 
              alt="Download on App Store" 
              className="h-12 cursor-pointer hover:scale-105 transition-transform duration-200"
            />
          </a>
          <a 
            href="https://play.google.com/store/apps/details?id=pk.layers.twa" 
            target="_blank"
            rel="noopener noreferrer"
          >
            <img 
              src={getImageUrl('Google-Play.png')} 
              alt="Google Play Store" 
              className="h-12 cursor-pointer hover:scale-105 transition-transform duration-200"
            />
          </a>
        </div>
      </div>

      {/* Decorative Menu Image */}
      <img 
        src={getImageUrl('menu2pic.png')} 
        alt="Decoration" 
        className="w-full"
      />
    </>
  )
}

export default PreFooterSection