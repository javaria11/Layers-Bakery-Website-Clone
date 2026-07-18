import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Menu from './pages/menu'
import Order from './pages/order'
import Wishlist from './pages/wishlist'
import Contact from './pages/contact'
import About from './pages/about'
import Checkout from './pages/Checkout'
import MyOrders from './pages/myorders'

import Navbar from './components/navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/orders' element={<Order />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/myorders' element={<MyOrders />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
