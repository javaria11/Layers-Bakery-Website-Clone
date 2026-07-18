import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const CartSidebar = () => {
  const navigate = useNavigate()
  const { token, getCartItems, getCartTotal, updateCart, removeFromCart } = useContext(AppContext)
  
  const cartItems = getCartItems()
  const total = getCartTotal()

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity === 0) {
      await removeFromCart(productId)
    } else {
      await updateCart(productId, newQuantity)
    }
  }

  const handleCheckout = () => {
    if (!token) {
      alert('Please login to checkout')
      navigate('/orders')
      return
    }
    navigate('/checkout')
  }

  return (
    <div className="px-4">
      <h2 className="text-lg font-bold mb-4">CART ({cartItems.length})</h2>
      
      {cartItems.length === 0 ? (
        <div className="text-gray-800 font-semibold text-sm text-center">
          <i className="fa-solid fa-cart-shopping text-gray-300 text-5xl mb-4"></i>
          <p className="mb-3">No products in the cart.</p>
          <Link to="/menu">
            <button className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-4 py-2 mb-4 transition-colors duration-300">
              Return to shop
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
            {cartItems.map((item) => (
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

          <div className="border-t pt-4">
            <div className="flex justify-between mb-4">
              <span className="font-bold text-gray-800">Total:</span>
              <span className="font-bold text-[#b09c6d]">Rs {total}</span>
            </div>
            
            <button
              onClick={handleCheckout}
              className="w-full bg-[#b09c6d] hover:bg-[#8e7d57] text-white py-3 font-semibold transition-colors duration-200 mb-2"
            >
              Checkout
            </button>
            
            <Link to="/menu">
              <button className="w-full border border-[#b09c6d] text-[#b09c6d] hover:bg-[#b09c6d] hover:text-white py-2 font-semibold transition-colors duration-200">
                Continue Shopping
              </button>
            </Link>
          </div>

          <div className="text-[#777777] text-sm mt-4">
            <p>
              You must have an order with a minimum of{' '}
              <span className="font-bold text-[#B09C6D]">Rs 1,000</span> to place your order,
              your current order total is{' '}
              <span className="font-bold text-[#B09C6D]">Rs {total}</span>.
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default CartSidebar