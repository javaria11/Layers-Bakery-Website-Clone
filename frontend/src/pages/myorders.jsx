import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from '../config/axios'
import banner from "../assets/menubanner.jpg"

const MyOrders = () => {
  const navigate = useNavigate()
  const { token } = useContext(AppContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      navigate('/orders')
      return
    }
    fetchOrders()
  }, [token, navigate])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await axios.post('/order/userorders')
      
      if (response.data.success) {
        setOrders(response.data.orders)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      alert('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="relative h-[250px] overflow-hidden">
          <img src={banner} alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
            <h1 className="text-4xl font-bold">My Orders</h1>
            <p className="text-sm mt-1">
              <Link to="/" className="font-semibold hover:text-gray-300">Home</Link>
              <span className="mx-2">/</span>
              <span>My Orders</span>
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#b09c6d]"></div>
          <p className="mt-4 text-gray-600">Loading orders...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section className="relative h-[250px] overflow-hidden">
        <img src={banner} alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-4xl font-bold">My Orders</h1>
          <p className="text-sm mt-1">
            <Link to="/" className="font-semibold hover:text-gray-300">Home</Link>
            <span className="mx-2">/</span>
            <span>My Orders</span>
          </p>
        </div>
      </section>

      {/* Orders List */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <i className="fa-solid fa-shopping-bag text-gray-300 text-6xl mb-4"></i>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">No orders yet</h2>
            <p className="text-gray-600 mb-6">You haven't placed any orders yet.</p>
            <Link to="/menu">
              <button className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-8 py-3 rounded font-semibold">
                Start Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Orders ({orders.length})</h2>

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-white rounded-lg shadow p-6">
                  
                  {/* Order Info */}
                  <div className="flex justify-between items-start mb-4 pb-4 border-b">
                    <div>
                      <p className="text-sm text-gray-500">Order ID</p>
                      <p className="font-semibold">#{order._id.slice(-8).toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Total</p>
                      <p className="text-xl font-bold text-[#b09c6d]">Rs {order.amount}</p>
                    </div>
                  </div>

                  {/* Status & Date */}
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <span className="text-sm text-gray-600">Status: </span>
                      <span className="font-semibold text-gray-800">{order.status}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Payment: </span>
                      <span className={`font-semibold ${order.payment ? 'text-green-600' : 'text-orange-600'}`}>
                        {order.payment ? 'Paid' : 'Pending'}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  {order.items && order.items.length > 0 && (
                    <div className="bg-gray-50 rounded p-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Items:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex justify-between">
                            <span>{item.name} × {item.quantity}</span>
                            <span>Rs {(item.price * item.quantity).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Address */}
                  {order.address && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-semibold text-gray-700 mb-1">Delivery Address:</p>
                      <p className="text-sm text-gray-600">
                        {order.address.street}, {order.address.city}
                        {order.address.phone && ` • ${order.address.phone}`}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MyOrders