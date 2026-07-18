import React, { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import MenuBanner from '../components/MenuBanner'
import CartSidebar from '../components/CartSidebar'

const Menu = () => {
  const { products, addToCart, loading } = useContext(AppContext)
  
  const [selectedLocation, setSelectedLocation] = useState(
    localStorage.getItem('selectedLocation') || 'Select'
  )
  const [selectedSort, setSelectedSort] = useState('menu_order')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [displayedProducts, setDisplayedProducts] = useState([])
  const [productsToShow, setProductsToShow] = useState(12)
  const [quantities, setQuantities] = useState({})

  const locations = [
    "Select",
    "Faisalabad - Canal Road",
    "Faisalabad - Civil Lines",
    "Faisalabad - Kohinoor City",
    "Gujranwala - Mall of Gujranwala",
    "Gujranwala - Prisma Mall",
    "Islamabad - Beverly Centre",
    "Islamabad - D12 Markaz",
    "Islamabad - DHA 2",
    "Islamabad - F-10 Markaz",
    "Islamabad - i-8 Markaz",
    "Lahore - Allama Iqbal Town",
    "Lahore - Bahria Town",
    "Lahore - DHA Phase 5",
    "Lahore - DHA Phase 6",
    "Lahore - DHA Y Block",
    "Lahore - Gulshan e Ravi",
    "Lahore - Johar Town",
    "Lahore - Johar Town G1 Block",
    "Lahore - Lake City",
    "Lahore - MM Alam Road",
    "Lahore - Model Town",
    "Lahore - Wapda Town",
    "Multan - Gulgasht Colony",
    "Peshawar - Cantt",
    "Peshawar - Hayatabad",
    "Peshawar - UTC Plaza",
    "Rawalpindi - Bahria Phase 4",
    "Rawalpindi - Bahria Phase 7",
    "Rawalpindi - Mall Road Saddar",
    "Rawalpindi - Satellite Town",
    "Sialkot - V Mall Sialkot Cantt"
  ]

  const categories = [
    { name: 'All', icon: 'doris-shop-icon-all.svg' },
    { name: 'Brownies', icon: 'icons8.png' },
    { name: 'Cakes', icon: 'icons8-cake-64.png' },
    { name: 'Cookies', icon: null },
    { name: 'Cupcakes', icon: 'icons8-cupcake-60.png' },
    { name: 'Desserts', icon: 'icons8-cookie-64.png' },
    { name: 'Mini Donuts', icon: 'Donut-300x300.png' },
    { name: 'Sundae', icon: 'icons8-ice-cream-in-waffle-64.png' }
  ]

  // Listen for location changes from localStorage 
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'selectedLocation') {
        setSelectedLocation(e.newValue || 'Select')
      }
    }

    window.addEventListener('storage', handleStorageChange)

    const intervalId = setInterval(() => {
      const storedLocation = localStorage.getItem('selectedLocation')
      if (storedLocation && storedLocation !== selectedLocation) {
        setSelectedLocation(storedLocation)
      }
    }, 500)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(intervalId)
    }
  }, [selectedLocation])

  const handleLocationChange = (e) => {
    const newLocation = e.target.value
    setSelectedLocation(newLocation)
    localStorage.setItem('selectedLocation', newLocation)
  }

  useEffect(() => {
    let filtered = products
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    switch (selectedSort) {
      case 'popularity':
        filtered = [...filtered].sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0))
        break
      case 'date':
        filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date))
        break
      case 'price':
        filtered = [...filtered].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered = [...filtered].sort((a, b) => b.price - a.price)
        break
      default:
        break
    }

    setDisplayedProducts(filtered)
  }, [products, selectedCategory, selectedSort])

  useEffect(() => {
    const initialQuantities = {}
    products.forEach(p => {
      initialQuantities[p._id] = 1
    })
    setQuantities(initialQuantities)
  }, [products])

  const updateQuantity = (productId, change) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change)
    }))
  }

  const handleAddToCart = async (productId) => {
    const quantity = quantities[productId] || 1
    const success = await addToCart(productId, quantity)
    if (success) {
      alert('Product added to cart!')
      setQuantities(prev => ({ ...prev, [productId]: 1 }))
    } else {
      alert('Failed to add to cart. Please login first.')
    }
  }

  const loadMore = () => {
    setProductsToShow(prev => prev + 12)
  }

  const visibleProducts = displayedProducts.slice(0, productsToShow)
  const hasMore = productsToShow < displayedProducts.length

  const getCategoryCount = (category) => {
    if (category === 'All') return products.length
    return products.filter(p => p.category === category).length
  }

  return (
    <div>
      {/* Menu Banner */}
      <MenuBanner 
        categories={categories.map(cat => ({
          ...cat,
          count: `${getCategoryCount(cat.name)} Products`,
          active: cat.name === selectedCategory
        }))}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Main Content Row: Products + CartSidebar */}
      <section className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left: Menu Controls + Products Grid */}
        <div className="flex-1">
          {/* Controls */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="text-sm text-gray-900">
                <Link to="/" className="font-semibold hover:text-[#a5a5a5]">Home</Link>
                <span className="mx-2 text-[#a5a5a5]">/</span>
                <span className="text-[#a5a5a5]">Menu</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="border bg-gray-100 text-gray-500 px-2 py-1"
                >
                  <option value="menu_order">Default sorting</option>
                  <option value="popularity">Sort by popularity</option>
                  <option value="date">Sort by latest</option>
                  <option value="price">Sort by price: low to high</option>
                  <option value="price-desc">Sort by price: high to low</option>
                </select>
              </div>
            </div>

            <div className="w-full border-b border-gray-300 my-4"></div>

            {/* Location Select - synced with Navbar */}
            <div className="flex flex-wrap items-center gap-3 py-4">
              <label className="font-medium text-xl text-gray-500">
                Select <br /> <span>Location:</span>
              </label>
              <select
                value={selectedLocation}
                onChange={handleLocationChange}
                className="border pl-2 pr-6 py-2 bg-gray-100 text-gray-500"
              >
                {locations.map((location, index) => (
                  <option key={index} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full border-b border-gray-300 my-8"></div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#b09c6d]"></div>
              <p className="mt-4 text-gray-600">Loading products...</p>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No products found in this category</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProducts.map((product) => (
                  <div key={product._id} className="bg-white overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h2 className="font-semibold text-lg font-serif text-[#242424] hover:text-[#B09C6D] mt-2">
                        <Link to={`/product/${product._id}`}>{product.name}</Link>
                      </h2>
                      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                      <p className="text-base mb-4 text-gray-500 line-clamp-2">{product.description}</p>
                      <p className="mt-2 font-semibold text-lg text-[#b09c6d]">Rs {product.price}</p>

                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(product._id, -1)}
                            className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                          >
                            -
                          </button>
                          <input
                            type="text"
                            value={quantities[product._id] || 1}
                            readOnly
                            className="w-8 h-8 text-center bg-gray-200 text-gray-700 rounded-full p-1 focus:outline-none border-none"
                          />
                          <button
                            onClick={() => updateQuantity(product._id, 1)}
                            className="border-none p-2 text-base cursor-pointer text-[#777777] hover:text-[#b09c6d]"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => handleAddToCart(product._id)}
                          className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white border-none px-4 py-2 text-xs font-semibold transition-colors duration-300"
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {hasMore && (
                <div className="flex justify-center mt-8 mb-8">
                  <button 
                    onClick={loadMore}
                    className="inline-block border border-gray-200 px-6 py-3 text-sm font-semibold text-[#242424] hover:bg-gray-50 transition-colors"
                  >
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Cart Sidebar */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <CartSidebar />
        </div>

      </section>
    </div>
  )
}

export default Menu