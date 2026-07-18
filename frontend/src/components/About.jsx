import React from 'react'

const About = () => {
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  return (
    <section className="w-full px-4 md:px-10 py-8 md:py-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Left Side - Image (Hidden on Mobile, Visible on md and up) */}
      <div className="hidden md:block">
        <img 
          src={getImageUrl('Homepage-2.jpg')} 
          alt="Layers Bakeshop" 
          className="w-full h-auto object-cover shadow-md transition-transform duration-500 hover:scale-110"
        />
      </div>
      
      {/* Right Side - Content (Always Visible) */}
      <div className="text-gray-700 flex flex-col justify-start md:justify-center">
        {/* Heading */}
        <div className="flex items-center gap-3 mb-2">
          <span className="w-10 h-px bg-gray-400"></span>
          <p className="uppercase text-xs tracking-[0.2em] text-gray-500">Welcome To</p>
        </div>
        
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-snug">
          <span className="text-[#b09c6d]">Layers </span>
          <span className="text-[#242424]">Bakeshop</span>
        </h2>
        
        {/* Paragraphs */}
        <p className="mb-4 text-gray-600 leading-relaxed text-sm">
          Like a fantasy that feels unreal, every delicacy by 'Layers' holds a charm that enchants with every bite,
          allowing one to be swept into a moment of bliss, making all your dessert dreams come true!
        </p>
        <p className="mb-4 text-gray-600 leading-relaxed text-sm">
          Founded in Lahore in 2020, the philosophy of Layers Bakeshop was simple; 
          to create connections through desserts while striking the ideal balance between flavor and feeling.
        </p>
        <p className="mb-8 text-gray-600 leading-relaxed text-sm">
          Since the beginning, Layers has secured an irreplaceable spot in the hearts of people.
        </p>
        
        {/* Features */}
        <div className="space-y-6">
          {/* Quality Baking */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-[#EBE4DAE6] text-[#B09C6D]">
              <i className="fas fa-cake-candles text-3xl md:text-4xl"></i>
            </div>
            <h4 className="text-base md:text-lg text-gray-700">
              <b>QUALITY BAKING</b>
            </h4>
          </div>
          
          {/* Best Dessert */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-[#EBE4DAE6] text-[#B09C6D]">
              <i className="fas fa-chart-pie text-3xl md:text-4xl"></i>
            </div>
            <h4 className="text-base md:text-lg text-gray-700">
              <b>BEST DESSERT IN TOWN</b>
            </h4>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About