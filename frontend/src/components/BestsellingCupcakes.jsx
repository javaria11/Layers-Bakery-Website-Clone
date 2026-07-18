import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const BestsellingCupcakes = () => {
  const { addToCart, products } = useContext(AppContext)
  
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const [quantities, setQuantities] = useState({
    redVelvet: 1,
    swissDark: 1
  })

  const updateQuantity = (product, change) => {
    setQuantities(prev => ({
      ...prev,
      [product]: Math.max(1, prev[product] + change)
    }))
  }

  const getProductByName = (name) => {
    return products.find(p => p.name.toLowerCase().includes(name.toLowerCase()))
  }

  const handleAddToCart = async (productName, key) => {
    const product = getProductByName(productName)
    if (!product) {
      alert('Product not found. Please ensure products are loaded.')
      return
    }
    
    const quantity = quantities[key]
    const success = await addToCart(product._id, quantity)
    
    if (success) {
      setQuantities(prev => ({
        ...prev,
        [key]: 1
      }))
    }
  }

  return (
    <section className="flex flex-col lg:flex-row bg-white font-poppins">
      <div className="hidden lg:block w-1/2 h-screen">
        <img src={getImageUrl('Homepage-7.jpeg')} alt="Cupcakes" className="w-full h-full object-cover" />
      </div>
     
      <div className="flex flex-col items-center justify-center p-8 w-full lg:w-1/2">
        <div className="mb-10 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold text-[#242424]">
            <span className="text-[#b09c6d]">Bestselling</span> Cupcakes
          </h2>
        </div>
       
        <div className="flex flex-col lg:flex-row gap-8 justify-center w-full">
          {/* Red Velvet Cupcake */}
          <div className="w-full lg:w-1/2">
            <img src={getImageUrl('Red-Velvet-Cupcake-768x768.jpg')} alt="Red Velvet Cupcake" className="w-full h-auto mb-4" />
            <Link to="/product/red-velvet-cupcake" className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89a67] transition-colors duration-300 block">
              Red Velvet Cupcake
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Crème cheese, Red velvety sponge & lots of love!
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 250</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity('redVelvet', -1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">-</button>
                <input type="text" value={quantities.redVelvet} readOnly className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none" />
                <button onClick={() => updateQuantity('redVelvet', 1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">+</button>
                <button onClick={() => handleAddToCart('Red Velvet', 'redVelvet')} className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
         
          {/* Swiss Dark Chocolate Cupcake */}
          <div className="hidden lg:block w-full lg:w-1/2">
            <img src={getImageUrl('Swiss-dark-chocolate-9-768x768.jpg')} alt="Swiss Dark Chocolate Cupcake" className="w-full h-auto mb-4" />
            <Link to="/product/swiss-dark-cupcake" className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89a67] transition-colors duration-300 block">
              Swiss Dark Chocolate Cupcake
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Dark crème swiss chocolate frosting!
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 250</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity('swissDark', -1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">-</button>
                <input type="text" value={quantities.swissDark} readOnly className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none" />
                <button onClick={() => updateQuantity('swissDark', 1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">+</button>
                <button onClick={() => handleAddToCart('Swiss Dark', 'swissDark')} className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300">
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

export default BestsellingCupcakes