import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from '../config/axios'

const Checkout = () => {
  const navigate = useNavigate()
  const { getCartItems, getCartTotal, token } = useContext(AppContext)
  const [address, setAddress] = useState({
    street: '',
    city: '',
    phone: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('COD')

  const cartItems = getCartItems()
  const total = getCartTotal()

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    
    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        amount: total,
        address,
        paymentMethod
      }

      const response = await axios.post('/order/place', orderData)
      
      if (response.data.success) {
        alert('Order placed successfully!')
        navigate('/orders')
      }
    } catch (error) {
      alert('Failed to place order')
      console.error(error)
    }
  }

  if (!token) {
    navigate('/orders')
    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Delivery Address</h2>
          <input
            type="text"
            placeholder="Street Address"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
            className="w-full px-4 py-2 border rounded mb-3"
            required
          />
          <input
            type="text"
            placeholder="City"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
            className="w-full px-4 py-2 border rounded mb-3"
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={address.phone}
            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
            className="w-full px-4 py-2 border rounded mb-3"
            required
          />

          <h3 className="text-lg font-semibold mt-6 mb-3">Payment Method</h3>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Card Payment</option>
          </select>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="bg-gray-50 p-4 rounded">
            {cartItems.map(item => (
              <div key={item._id} className="flex justify-between mb-2">
                <span>{item.name} x {item.quantity}</span>
                <span>Rs {item.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-2 font-bold">
              <div className="flex justify-between">
                <span>Total:</span>
                <span>Rs {total}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-[#b09c6d] hover:bg-[#8e7d57] text-white py-3 rounded mt-6 font-semibold"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout
