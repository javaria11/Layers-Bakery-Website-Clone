import React from 'react'
import { Link } from 'react-router-dom'

const CakesShowcase = () => {
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  return (
    <section className="relative flex flex-col lg:flex-row justify-between items-start gap-5 px-[20px] lg:px-[45px] py-8 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-[300px] z-0">
        <img 
          src={getImageUrl('background.png')} 
          alt="dripping frosting/cream effect" 
          className="w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 z-[-1] [background-image:linear-gradient(180.7deg,#FFFAEED1_96%,#B09C6D_100%)]"></div>

      {/* Left Text Section */}
      <div className="flex-1 w-full lg:max-w-[370px] mt-[20px] py-5 relative z-10 text-left">
        <div className="flex items-center gap-3">
          <span className="w-10 h-px bg-gray-500"></span>
          <p className="text-lg uppercase mb-2 text-gray-500">INTRODUCING OUR</p>
        </div>
        
        <h2 className="text-3xl lg:text-4xl leading-[1.2] mb-6">
          <span className="text-[#b09c6d] font-semibold">Wide Variety of</span>
          <span className="text-[#242424] font-bold"> Delicious Cakes</span>
        </h2>
        
        <p className="text-base text-[#777777] mb-5">
          Being the quintessential representation of aesthetics and taste, a Layers dessert is consumed by the eyes well before delighting the tastebuds!
        </p>
        
        <p className="text-base text-[#777777] mb-5">
          A Layers dessert sweeps you away into a sweet fantasy, where your wildest dessert dreams are realized. Infused with decadent magic, every flavor dances on the palette to a sweet symphony.
        </p>
        
        <Link to="/menu">
          <button className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-0 min-h-[40px] text-[13px] w-full lg:w-auto px-6 lg:px-[35%] py-2 cursor-pointer transition-colors duration-300">
            LAYERS MENU
          </button>
        </Link>
      </div>

      {/* Right Image Section */}
      <div className="hidden lg:flex flex-1 gap-4 justify-end h-[480px] overflow-hidden relative z-10">
        <div className="w-[500px] shadow-[0_8px_25px_rgba(0,0,0,0.1)] overflow-hidden">
          <img 
            src={getImageUrl('Homepage-3.jpeg')} 
            alt="Chocolate Cake on Pedestal" 
            className="w-full h-full object-cover block transition-transform duration-500 hover:scale-110"
          />
        </div>
        <div className="w-[500px] shadow-[0_8px_25px_rgba(0,0,0,0.1)] overflow-hidden">
          <img 
            src={getImageUrl('Homepage-4.jpeg')} 
            alt="Hand holding cupcake" 
            className="w-full h-full object-cover block transition-transform duration-500 hover:scale-110"
          />
        </div>
      </div>
    </section>
  )
}

export default CakesShowcase