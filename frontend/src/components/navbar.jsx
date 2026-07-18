import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  // Import images dynamically
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  const navigate = useNavigate()
  const { token, logout, getCartCount, getCartItems, getCartTotal, products, updateCart, removeFromCart } = useContext(AppContext)

  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(
    localStorage.getItem('selectedLocation') || 'Select'
  )

  // Get bestselling products for home dropdown
  const bestsellingProducts = products.filter(p => p.bestseller).slice(0, 8)

  // Define categories with their icons and counts
  const categoryData = [
    { name: 'Cakes', icon: 'Lotus.jpg' },
    { name: 'Brownies', icon: 'Nutella-Brownie-768x768.jpg' },
    { name: 'Desserts', icon: 'Lotus-cheesecake-9-768x768.jpg' },
    { name: 'Cupcakes', icon: 'Swiss-dark-chocolate-9-768x768.jpg' },
    { name: 'Sundae', icon: 'nutella-sundae-copy.jpg' },
    { name: 'Cookies', icon: 'Nutella-Filled2-768x768.jpg' },
    { name: 'Mini Donuts', icon: 'Mini-Donut-768x768.jpg' }
  ]

  // Calculate counts for each category
  const categoryCounts = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1
    return acc
  }, {})

  // Merge category data with counts
  const categories = categoryData.map(cat => ({
    ...cat,
    count: categoryCounts[cat.name] || 0
  }))

  const cartCount = getCartCount()
  const cartItemsWithDetails = getCartItems()
  const cartTotal = getCartTotal()

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value)
  }

  const handleConfirmLocation = () => {
    localStorage.setItem('selectedLocation', selectedLocation)
    setLocationOpen(false)
  }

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

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity === 0) {
      await removeFromCart(productId)
    } else {
      await updateCart(productId, newQuantity)
    }
  }

  const handleLogout = () => {
    logout()
    setUserOpen(false)
    navigate('/')
  }

  const handleReturnToShop = () => {
    setCartOpen(false)
    navigate('/menu')
  }

  const handleCheckout = () => {
    if (!token) {
      alert('Please login first to checkout')
      setCartOpen(false)
      navigate('/orders')
      return
    }
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <header className="w-full bg-white shadow sticky top-0 z-50">
        <nav className="flex items-center justify-between px-4 py-2 lg:px-8 lg:py-2">
          {/* Left side */}
          <div className="flex items-center gap-4">
            {/* Mobile */}
            <div className="lg:hidden">
              <button onClick={() => setMenuOpen(!menuOpen)} className="text-xl text-[#333333] cursor-pointer">
                <i className="fa-solid fa-bars"></i>
              </button>
            </div>
            {/* Desktop button */}
            <div className="hidden lg:block">
              <button
                onClick={() => setLocationOpen(true)}
                className="bg-[#b89a67] text-sm md:text-base text-white px-5 md:px-8 py-1.5 md:py-2 rounded-full font-medium hover:bg-[#8e7d57] transition-colors"
              >
                {selectedLocation === 'Select' ? 'Select Location' : selectedLocation}
              </button>
            </div>
          </div>

          {/* Center nav (desktop menu + logo) */}
          <div className="hidden lg:flex items-center gap-12 flex-1 justify-center">
            {/* Left nav */}
            <div className="flex gap-5 text-sm">
              <div className="relative group">
                <Link to="/" className="flex items-center gap-1 text-[#333333] hover:text-[#777777] transition">
                  Home <i className="fa-solid fa-angle-down text-xs text-[#55555573]"></i>
                </Link>
                <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 bg-white mt-4 w-[700px] left-0 z-50 text-center px-12 py-6 transition-all duration-300 shadow-lg">
                  <h1 className="font-serif font-bold text-3xl text-gray-900 mb-4">
                    Bestselling <span className="text-[#b09c6d]">Products</span>
                  </h1>
                  <div className="grid grid-cols-4 gap-4 mt-4">
                    {bestsellingProducts.length > 0 ? (
                      bestsellingProducts.map((product) => (
                        <div key={product._id} className="overflow-hidden">
                          <img src={product.images[0]} alt={product.name} className="w-full object-cover" />
                          <div>
                            <h4 className="font-semibold text-base font-serif text-[#333333] hover:text-[#B09C6D] mt-2">
                              <Link to={`/product/${product._id}`}>{product.name}</Link>
                            </h4>
                            <p className="mt-2 font-semibold text-base text-[#b09c6d]">Rs {product.price}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-4 text-gray-500">No bestselling products available</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative group">
                <Link to="/menu" className="flex items-center gap-1 text-[#333333] hover:text-[#777777] transition">
                  Menu <i className="fa-solid fa-angle-down text-xs text-[#55555573]"></i>
                </Link>
                <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 bg-white mt-4 w-[700px] left-0 z-50 text-center px-12 py-6 transition-all duration-300 shadow-lg">
                  <h1 className="font-serif font-bold text-3xl text-gray-900 mb-4">
                    Product <span className="text-[#b09c6d]">Categories</span>
                  </h1>
                  <div className="grid grid-cols-4 gap-4 mt-4">
                    {categories.map((category) => (
                      <div key={category.name} className="overflow-hidden">
                        <img 
                          src={getImageUrl(category.icon)} 
                          alt={category.name} 
                          className="w-full object-cover" 
                        />
                        <div>
                          <h4 className="font-semibold text-base font-serif text-[#333333] hover:text-[#B09C6D] mt-2">
                            <Link to={`/category/${category.name.toLowerCase()}`}>{category.name}</Link>
                          </h4>
                          <p className="mt-1 text-base text-gray-400">{category.count} Products</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative group">
                <Link to="/about" className="flex items-center gap-1 text-[#333333] hover:text-[#777777] transition">
                  About Us <i className="fa-solid fa-angle-down text-xs text-[#55555573]"></i>
                </Link>
                <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 bg-white mt-4 w-[750px] z-50 text-center px-6 py-4 transition-all duration-300 shadow-lg">
                  <div className="grid grid-cols-4 gap-6 mt-4">
                    <div className="overflow-hidden">
                      <img src={getImageUrl('1.jpg')} alt="Dip into dice" className="w-full object-cover" />
                    </div>
                    <div className="overflow-hidden">
                      <img src={getImageUrl('2.jpg')} alt="Video Catalogue" className="w-full object-cover" />
                    </div>
                    <div className="overflow-hidden col-span-2">
                      <h2 className="text-3xl font-serif font-semibold mb-2">
                        <span className="text-[#b09c6d]">Layers </span>
                        <span className="text-[#242424]">Bakeshop</span>
                      </h2>
                      <p className="mb-2 text-gray-600 text-base">
                        Like a fantasy that feels unreal, every delicacy by 'Layers' holds a charm that enchants with every bite,
                        allowing one to be swept into a moment of bliss, making all your dessert dreams come true!
                      </p>
                      <p className="mb-2 text-gray-600 text-base">
                        Founded in Lahore in 2020, the philosophy of Layers Bakeshop was simple;
                        to create connections through desserts while striking the ideal balance between flavor and feeling.
                      </p>
                      <p className="mb-2 text-gray-600 text-base">
                        Since the beginning, Layers has secured an irreplaceable spot in the hearts of people.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Logo */}
            <div className="text-center">
              <img src={getImageUrl('Layers-Logo (1).png')} alt="Layers-Logo" className="h-8 mx-auto" />
            </div>

            {/* Right nav */}
            <div className="flex gap-5 text-sm">
              <div className="relative group">
                <p className="flex items-center gap-1 text-[#333333] hover:text-[#777777] transition cursor-pointer">
                  Social Media <i className="fa-solid fa-angle-down text-xs text-[#55555573]"></i>
                </p>
                <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 bg-white mt-3 w-80 left-0 z-50 text-center p-6 transition-all duration-300">
                  <h3 className="font-serif font-bold text-lg text-gray-900 mb-4">
                    Follow Us On <span className="text-[#b09c6d]">Social Media</span>
                  </h3>
                  <div className="flex justify-center items-center gap-4">
                    <a href="https://www.facebook.com/layers.bakeshopp/" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
                      <img src={getImageUrl('FB (1).jpg')} alt="Facebook" className="w-20 h-20 rounded-md" />
                    </a>
                    <a href="https://www.instagram.com/layers.bakeshop" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
                      <img src={getImageUrl('IG (1).jpg')} alt="Instagram" className="w-20 h-20 rounded-md" />
                    </a>
                    <a href="https://www.youtube.com/channel/UCh6oQJUBrMY_s5se30zjZpg" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
                      <img src={getImageUrl('YT2.jpg')} alt="YouTube" className="w-20 h-20 rounded-md" />
                    </a>
                  </div>
                </div>
              </div>
              <Link to="/orders" className="text-[#333333] hover:text-[#777777] transition">Orders</Link>
              <Link to="/contact" className="text-[#333333] hover:text-[#777777] transition">Contact Us</Link>
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3 md:gap-4 text-base md:text-lg text-[#333333]">
            {/* Search - Desktop */}
            {!searchOpen ? (
              <div onClick={() => setSearchOpen(true)} className="cursor-pointer hover:text-[#777777] hidden lg:block">
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="Search for products" 
                  className="w-64 px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#b89a67]"
                  autoFocus
                />
                <button onClick={() => setSearchOpen(false)} className="cursor-pointer hover:text-[#777777]">
                  <i className="fa-solid fa-xmark text-xl"></i>
                </button>
              </div>
            )}
            <button onClick={() => setUserOpen(!userOpen)} className="relative cursor-pointer hover:text-[#777777]">
              <i className="fa-regular fa-user"></i>
              {token && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></span>
              )}
            </button>
            <div className="relative cursor-pointer hover:text-[#777777] hidden lg:block">
              <Link to="/wishlist">
                <i className="fa-regular fa-heart"></i>
              </Link>
              <span className="absolute -top-2 -right-3 bg-[#b89a67] text-white text-xs rounded-full px-1.5">0</span>
            </div>
            <button onClick={() => setCartOpen(!cartOpen)} className="relative cursor-pointer hover:text-[#777777]">
              <i className="fa-solid fa-cart-shopping"></i>
              <span className="absolute -top-2 -right-3 bg-[#b89a67] text-white text-xs rounded-full px-1.5">{cartCount}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Overlays */}
      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-md z-[9998]"></div>
      )}
      {cartOpen && (
        <div onClick={() => setCartOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-md z-[9998]"></div>
      )}
      {userOpen && (
        <div onClick={() => setUserOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-md z-[9998]"></div>
      )}
      {locationOpen && (
        <div onClick={() => setLocationOpen(false)} className="fixed inset-0 bg-black/50 backdrop-blur-md z-[9998]"></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transition-transform duration-300 z-[9999] p-5 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button onClick={() => setMenuOpen(false)} className="absolute top-4 right-4 text-xl cursor-pointer text-[#333333]">
          <i className="fa-solid fa-xmark"></i>
        </button>
        
        <div className="mb-5 flex justify-center">
          <img src={getImageUrl('Layers-Logo (1).png')} alt="Layers-Logo" className="h-7" />
        </div>
        
        <input type="text" placeholder="Search for products" className="w-full px-3 py-2 border rounded mb-4 text-sm" />
        
        <ul className="space-y-3 text-sm">
          <li><Link to="/" className="block text-[#333333] hover:text-[#777777]">Home</Link></li>
          <hr className="mb-2" />
          <li><Link to="/menu" className="block text-[#333333] hover:text-[#777777]">Menu</Link></li>
          <hr className="mb-2" />
          <li><Link to="/about" className="block text-[#333333] hover:text-[#777777]">About Us</Link></li>
          <hr className="mb-2" />
          <li><Link to="/contact" className="block text-[#333333] hover:text-[#777777]">Contact Us</Link></li>
          <hr className="mb-2" />
          <li><Link to="/wishlist" className="block text-[#333333] hover:text-[#777777]"><i className="fa-regular fa-heart"></i> Wishlist</Link></li>
          <hr className="mb-2" />
        </ul>
      </div>

      {/* Cart Sidebar */}
<div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transition-transform duration-300 z-[9999] p-4 flex flex-col ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
  <button onClick={() => setCartOpen(false)} className="absolute top-4 right-4 text-xl cursor-pointer text-gray-600 hover:text-gray-800">
    <i className="fa-solid fa-xmark"></i>
  </button>
  <h2 className="text-2xl font-serif text-gray-800 mb-4 mt-4">Shopping Cart</h2>
  <hr className="mb-4" />
  
  <div className="flex-grow overflow-y-auto">
    {cartItemsWithDetails.length === 0 ? (
      <div className="text-gray-800 font-semibold text-base text-center mt-8">
        <i className="fa-solid fa-cart-shopping text-gray-300 text-5xl mb-4"></i>
        <p className="mb-3">No products in the cart.</p>
      </div>
    ) : (
      <div className="space-y-3">
        {cartItemsWithDetails.map((item) => (
          <div key={item._id} className="flex gap-3 border-b pb-3">
            <img 
              src={item.images[0]} 
              alt={item.name} 
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-800">{item.name}</p>
              <p className="text-[#b09c6d] font-bold text-sm">Rs {item.price}</p>
              
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                  className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 text-sm flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-sm">{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                  className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 text-sm flex items-center justify-center"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="ml-auto text-red-500 hover:text-red-700 text-xs"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
  
  {cartItemsWithDetails.length > 0 && (
    <div className="mt-4 border-t pt-4">
      <div className="flex justify-between mb-4">
        <span className="font-bold text-gray-800">Total:</span>
        <span className="font-bold text-[#b09c6d]">Rs {cartTotal}</span>
      </div>
      <button 
        onClick={handleCheckout}
        className="w-full bg-[#b09c6d] hover:bg-[#8e7d57] text-white py-3 font-semibold transition-colors duration-200"
      >
        Checkout
      </button>
    </div>
  )}
  
  <button 
    onClick={handleReturnToShop}
    className="w-full mt-3 border border-[#b09c6d] text-[#b09c6d] hover:bg-[#b09c6d] hover:text-white py-2 font-semibold transition-colors duration-200"
  >
    Return to shop
  </button>
</div>

      {/* User Sidebar */}
<div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transition-transform duration-300 z-[9999] p-4 flex flex-col ${userOpen ? 'translate-x-0' : 'translate-x-full'}`}>
  <button onClick={() => setUserOpen(false)} className="absolute top-4 right-4 text-xl cursor-pointer text-gray-600 hover:text-gray-800">
    <i className="fa-solid fa-xmark"></i>
  </button>
 
  {token ? (
    // Logged in state
    <div className="mt-8">
      <h2 className="text-2xl font-serif text-gray-800 mb-4">My Account</h2>
      <hr className="mb-6" />
     
      <div className="space-y-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-green-800 flex items-center">
            <i className="fa-solid fa-circle-check mr-2"></i>
            Logged in successfully
          </p>
        </div>
       
        {/* My Orders Link */}
        <Link
          to="/myorders"
          onClick={() => setUserOpen(false)}
          className="flex items-center gap-3 text-gray-700 hover:text-[#b09c6d] transition p-3 rounded hover:bg-gray-50"
        >
          <i className="fa-solid fa-shopping-bag text-lg"></i>
          <span>My Orders</span>
        </Link>
       
       
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded font-semibold transition-colors"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </button>
      </div>
    </div>
  ) : (
    // Not logged in state
    <div className="mt-8">
      <h2 className="text-2xl font-serif text-gray-800 mb-4">Sign in</h2>
      <hr className="mb-6" />
     
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-800 mb-2">
          <i className="fa-solid fa-info-circle mr-2"></i>
          Please login to access your account
        </p>
      </div>
     
      <p className="text-gray-600 mb-6">
        Sign in to view your orders, manage your wishlist, and enjoy a personalized shopping experience.
      </p>
     
      <Link
        to="/orders"
        onClick={() => setUserOpen(false)}
        className="block w-full text-center bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-6 py-3 rounded font-semibold transition-colors"
      >
        Go to Login
      </Link>
     
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
            to="/orders"
            onClick={() => setUserOpen(false)}
            className="text-[#b09c6d] hover:text-[#8e7d57] font-semibold"
          >
            Register now
          </Link>
        </p>
      </div>
    </div>
  )}
</div>

      {/* Location Selection Modal  */}
      {locationOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full relative">
            <button 
              onClick={() => setLocationOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Select<br/>Location:
              </h2>
              <div className="relative mb-6">
                <select 
                  value={selectedLocation}
                  onChange={handleLocationChange}
                  className="w-full border-2 border-gray-300 px-4 py-3 bg-gray-50 text-gray-600 rounded appearance-none cursor-pointer focus:outline-none focus:border-[#b89a67] text-base pr-10"
                  style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em'
                  }}
                >
                  {locations.map((location, index) => (
                    <option 
                      key={index} 
                      value={location}
                      className={location === "Select" ? "text-gray-400" : "text-gray-700"}
                    >
                      {location}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm text-gray-500 text-center mb-6">
                Choose your nearest location for delivery
              </p>
              <button
                onClick={handleConfirmLocation}
                disabled={selectedLocation === 'Select'}
                className={`w-full py-3 rounded font-semibold transition-colors duration-200 ${
                  selectedLocation === 'Select' 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-[#b89a67] hover:bg-[#8e7d57] text-white'
                }`}
              >
                Confirm Location
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
    