import React from 'react';

const Wishlist = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Banner Section */}
      <section className="relative w-full h-[300px] sm:h-[350px] md:h-[250px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/src/assets/menubanner.jpg" 
            alt="Cake" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-[300px] text-center text-white px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-2">
            Wishlist
          </h1>
          <div className="text-sm sm:text-base md:text-lg">
            <a href="/" className="font-semibold hover:text-[#a5a5a5]">
              Home
            </a>
            <span className="mx-2 text-[#a5a5a5]">/</span>
            <span className="text-[#a5a5a5]">Wishlist</span>
          </div>
        </div>
      </section>

      {/* Empty Wishlist Content */}
      <div className="flex-grow px-4 text-center py-10">
        <i className="fa-solid fa-heart-circle-xmark text-gray-200 text-5xl sm:text-6xl mb-4"></i>
        <h2 className="text-2xl sm:text-3xl font-serif mb-4">
          No products added to your wishlist.
        </h2>
        <p className="mb-4 text-sm sm:text-base text-gray-500">
          No products added to the wishlist yet.<br />
          You can find many interesting products on our "Shop" page.
        </p>
        <a href="/menu">
          <button className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-4 py-2 text-sm sm:text-base transition-colors">
            Return to Shop
          </button>
        </a>
      </div>
    </div>
  );
};

export default Wishlist;