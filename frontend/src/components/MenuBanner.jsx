import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const MenuBanner = ({ categories, selectedCategory, onCategoryChange }) => {
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const [categoriesOpen, setCategoriesOpen] = useState(false)

  return (
    <section className="relative w-full h-[550px] md:h-[550px] lg:h-[250px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={getImageUrl('menubanner.jpg')}
          alt="Cake"
          className="w-full h-full object-cover"
        />
      </div>
     
      <div className="relative flex flex-col justify-center h-[250px] text-center text-white">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">Menu</h1>
       
        {/* Mobile Categories Toggle */}
        <button
          onClick={() => setCategoriesOpen(!categoriesOpen)}
          className="lg:hidden bg-black/5 text-xl text-white cursor-pointer mb-3"
        >
          <i className="fa-solid fa-bars"></i>
          <span className="ml-2">Categories</span>
        </button>
        
        {/* Overlay for mobile */}
        {categoriesOpen && (
          <div
            onClick={() => setCategoriesOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          />
        )}
        
        {/* Categories List */}
        <ul className={`${
          categoriesOpen ? 'flex' : 'hidden'
        } lg:flex flex-col lg:flex-row gap-6 mt-4 absolute w-full h-full p-8
        lg:relative lg:w-auto lg:h-auto lg:p-0 lg:bg-transparent lg:items-center lg:justify-center z-40 lg:bg-transparent`}>
          {categories.map((category, index) => (
            <li key={index} className="flex items-center">
              <button 
                onClick={() => {
                  onCategoryChange(category.name)
                  setCategoriesOpen(false)
                }}
                className="flex items-center hover:opacity-80 transition-opacity"
              >
                {category.icon && (
                  <img
                    src={getImageUrl(category.icon)}
                    alt={category.name}
                    className="w-8 h-8 mx-2"
                  />
                )}
                <div className="flex flex-col">
                  <span className={`font-semibold ${category.active ? 'underline decoration-[#B09C6D]' : 'hover:underline decoration-[#B09C6D]'}`}>
                    {category.name}
                  </span>
                  <span className="text-xs text-[#FFFFFF99]">{category.count}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default MenuBanner