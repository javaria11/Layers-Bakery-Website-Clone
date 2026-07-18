import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const BestsellingSundae = () => {
  const { addToCart, products } = useContext(AppContext)
  
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const [quantities, setQuantities] = useState({
    hazelnut: 1,
    pistachio: 1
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
      <div className="flex flex-col items-center justify-center p-8 w-full lg:w-1/2">
        <div className="mb-10 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold text-[#242424]">
            Enjoy your <span className="text-[#b09c6d]">Sundae</span>
          </h2>
        </div>
       
        <div className="flex flex-col lg:flex-row gap-8 justify-center w-full">
          {/* Hazelnut Parfait */}
          <div className="w-full lg:w-1/2">
            <img src={getImageUrl('Hazelnut-Parfait.jpg')} alt="Hazelnut Parfait" className="w-full h-auto mb-4" />
            <Link to="/product/hazelnut-parfait" className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89a67] transition-colors duration-300 block">
              Hazelnut Parfait
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Layers of hazelnut chunks, Caramelized short bread crumbs blended with hazelnut cream ganache
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 520</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity('hazelnut', -1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">-</button>
                <input type="text" value={quantities.hazelnut} readOnly className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none" />
                <button onClick={() => updateQuantity('hazelnut', 1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">+</button>
                <button onClick={() => handleAddToCart('Hazelnut', 'hazelnut')} className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
         
          {/* Pistachio Tres Leches Sundae */}
          <div className="hidden lg:block w-full lg:w-1/2">
            <img src={getImageUrl('Pistachio-768x768.jpg')} alt="Pistachio Tres Leches Sundae" className="w-full h-auto mb-4" />
            <Link to="/product/pistachio-sundae" className="text-xl font-semibold text-[#242424] mb-2 hover:text-[#b89a67] transition-colors duration-300 block">
              Pistachio Tres Leches Sundae
            </Link>
            <p className="text-base text-[#777777] mb-4 leading-relaxed">
              Pistachio Tres Leches Premium pistachio spread over layers of tres leches and a hint of Belgian chocolate in the bottom.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#b09c6d]">Rs 520</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity('pistachio', -1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">-</button>
                <input type="text" value={quantities.pistachio} readOnly className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none" />
                <button onClick={() => updateQuantity('pistachio', 1)} className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]">+</button>
                <button onClick={() => handleAddToCart('Pistachio', 'pistachio')} className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold cursor-pointer transition-colors duration-300">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
     
      <div className="hidden lg:block w-full lg:w-1/2 h-screen">
        <img src={getImageUrl('Homepage-8.jpg')} alt="Sundae with chocolate" className="w-full h-full object-cover" />
      </div>
    </section>
  )
}

export default BestsellingSundae