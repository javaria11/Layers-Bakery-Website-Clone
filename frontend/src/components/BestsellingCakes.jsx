import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const BestsellingCakes = () => {
  const { addToCart, products } = useContext(AppContext)
  
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  // Quantities for products
  const [quantities, setQuantities] = useState({
    threeMilk: 1,
    lotus: 1
  })

  // Update quantity
  const updateQuantity = (product, change) => {
    setQuantities(prev => ({
      ...prev,
      [product]: Math.max(1, prev[product] + change)
    }))
  }

  // Find products by name from context
  const getProductByName = (name) => {
    return products.find(p => p.name.toLowerCase().includes(name.toLowerCase()))
  }

  // Add to cart function
  const handleAddToCart = async (productName, key) => {
    const product = getProductByName(productName)
    if (!product) {
      alert('Product not found. Please ensure products are loaded.')
      return
    }
    
    const quantity = quantities[key]
    const success = await addToCart(product._id, quantity)
    
    if (success) {
      // Reset quantity after adding
      setQuantities(prev => ({
        ...prev,
        [key]: 1
      }))
    }
  }

  return (
    <section className="flex flex-col lg:flex-row bg-white font-poppins">
      {/* Left Image (hidden on small/medium) */}
      <div className="hidden lg:block w-1/2 h-screen">
        <img
          src={getImageUrl('Homepage-5.jpeg')}
          alt="Bestselling cake"
          className="w-full h-full object-cover"
        />
      </div>
     
      {/* Right Content */}
      <div className="flex flex-col items-center justify-center p-8 w-full lg:w-1/2">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold text-[#242424]">
            <span className="text-[#b09c6d]">Bestselling</span> Cakes
          </h2>
        </div>
       
        {/* Cake Cards */}
        <div className="flex flex-col lg:flex-row gap-8 justify-center w-full">
          {/* Three Milk Cake */}
          <div className="w-full lg:w-1/2">
            <img
              src={getImageUrl('Three-Milk-Cake-768x768.jpg')}
              alt="Three milk cake"
              className="w-full h-auto mb-4"
            />
            <Link
              to="/product/three-milk-cake"
              className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89c67] transition-colors duration-300 block"
            >
              Three Milk Cake
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Vanilla sponge cake in three kinds of milk; Whole milk, Evaporated milk and Condensed milk!
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 2,200</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity('threeMilk', -1)}
                  className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantities.threeMilk}
                  readOnly
                  className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none"
                />
                <button
                  onClick={() => updateQuantity('threeMilk', 1)}
                  className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                >
                  +
                </button>
                <button
                  onClick={() => handleAddToCart('Three Milk', 'threeMilk')}
                  className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
         
          {/* Lotus Cake */}
          <div className="hidden lg:block w-full lg:w-1/2">
            <img
              src={getImageUrl('Lotus.jpg')}
              alt="Lotus Cake"
              className="w-full h-auto mb-4"
            />
            <Link
              to="/product/lotus-cake"
              className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89c67] transition-colors duration-300 block"
            >
              Lotus Cake
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Lotus biscoff spread with cream cheese on a fluffy vanilla sponge and crushed lotus biscuits on top
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 2,900</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity('lotus', -1)}
                  className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantities.lotus}
                  readOnly
                  className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none"
                />
                <button
                  onClick={() => updateQuantity('lotus', 1)}
                  className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                >
                  +
                </button>
                <button
                  onClick={() => handleAddToCart('Lotus', 'lotus')}
                  className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BestsellingCakes