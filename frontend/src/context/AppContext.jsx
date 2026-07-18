import React, { createContext, useState, useEffect } from 'react';
import axios from '../config/axios';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all products when app starts
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch cart when user logs in
  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);

  // Get all products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/product');
      
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Get user's cart from backend
  const fetchCart = async () => {
    try {
      const response = await axios.post('/cart/get');
      
      if (response.data.success) {
        setCartItems(response.data.cartData || {});
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!token) {
      alert('Please login first to add items to cart');
      return false;
    }

    try {
      const response = await axios.post('/cart/add', {
        productId,
        quantity
      });
      
      if (response.data.success) {
        setCartItems(response.data.cartData);
        alert('Product added to cart!');
        return true;
      } else {
        alert(response.data.message || 'Failed to add to cart');
        return false;
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert(error.response?.data?.message || 'Error adding to cart');
      return false;
    }
  };

  // Update cart quantity
  const updateCart = async (productId, quantity) => {
    try {
      const response = await axios.post('/cart/update', {
        productId,
        quantity
      });
      
      if (response.data.success) {
        setCartItems(response.data.cartData);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating cart:', error);
      return false;
    }
  };

  // User login
  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await axios.post('/user/login', {
        email,
        password
      });
      
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        alert('Login successful!');
        return true;
      } else {
        alert(response.data.message || 'Login failed');
        return false;
      }
    } catch (error) {
      console.error('Error logging in:', error);
      alert(error.response?.data?.message || 'Login failed. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // User register
  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const response = await axios.post('/user/register', {
        name,
        email,
        password
      });
      
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        alert('Registration successful!');
        return true;
      } else {
        alert(response.data.message || 'Registration failed');
        return false;
      }
    } catch (error) {
      console.error('Error registering:', error);
      alert(error.response?.data?.message || 'Registration failed. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // User logout
  const logout = () => {
    setToken('');
    setCartItems({});
    localStorage.removeItem('token');
    alert('Logged out successfully');
  };

  // Calculate cart count
  const getCartCount = () => {
    let count = 0;
    for (let item in cartItems) {
      count += cartItems[item];
    }
    return count;
  };

  // Get cart items with product details
  const getCartItems = () => {
    const items = [];
    for (let productId in cartItems) {
      const product = products.find(p => p._id === productId);
      if (product) {
        items.push({
          ...product,
          quantity: cartItems[productId]
        });
      }
    }
    return items;
  };

  // Calculate total price
  const getCartTotal = () => {
    let total = 0;
    for (let productId in cartItems) {
      const product = products.find(p => p._id === productId);
      if (product) {
        total += product.price * cartItems[productId];
      }
    }
    return total;
  };

  const removeFromCart = async (productId) => {
  return await updateCart(productId, 0);
};

  const value = {
    token,
    cartItems,
    products,
    loading,
    addToCart,
    updateCart,
    removeFromCart,
    login,
    register,
    logout,
    fetchCart,
    fetchProducts,
    getCartCount,
    getCartItems,
    getCartTotal
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};