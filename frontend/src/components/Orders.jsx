import React, { useState } from 'react';

const Orders = () => {
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: '',
    rememberMe: false
  });

  const [registerForm, setRegisterForm] = useState({
    email: '',
    password: ''
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Login form submitted:', loginForm);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log('Register form submitted:', registerForm);
  };

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Section */}
      <section className="w-full bg-[#f5f5f5] py-8 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#333333]">My account</h1>
          <div className="flex items-center gap-2 mt-4 text-sm">
            <a href="/" className="text-[#777777] hover:text-[#b09c6d] transition">
              Home
            </a>
            <span className="text-[#a5a5a5]">/</span>
            <span className="text-[#a5a5a5]">My account</span>
          </div>
        </div>
      </section>

      {/* Login & Register Section */}
      <section className="w-full max-w-4xl bg-white grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto py-8 relative px-4">
        
        {/* Login */}
        <div>
          <h2 className="text-3xl font-serif font-semibold mb-6">Login</h2>
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username or email address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="username"
                value={loginForm.username}
                onChange={handleLoginChange}
                className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d]"
                required
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={loginForm.rememberMe}
                  onChange={handleLoginChange}
                  className="form-checkbox text-[#b09c6d] focus:ring-[#b09c6d]"
                />
                <span className="ml-2 text-sm text-gray-700">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#b39b69] hover:text-[#a07f38] font-semibold">
                Lost your password?
              </a>
            </div>
            
            <button
              type="submit"
              className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-6 py-2 rounded font-semibold transition duration-200"
            >
              Log in
            </button>
          </form>
        </div>
        
        {/* Horizontal Divider: Small screens only */}
        <div className="flex items-center justify-center gap-4 text-gray-600 font-bold sm:hidden">
          <hr className="flex-grow border-t border-gray-300" />
          <span>Or</span>
          <hr className="flex-grow border-t border-gray-300" />
        </div>
        
        {/* Desktop Divider */}
        <div className="absolute left-1/2 top-0 h-full border-l border-gray-200 hidden sm:block">
          <div className="absolute top-1/2 -translate-y-1/2 -left-2 text-sm font-bold bg-white px-2 text-gray-600">
            Or
          </div>
        </div>
        
        {/* Register */}
        <div className="px-4">
          <h2 className="text-3xl font-serif font-semibold mb-6">Register</h2>
          <form onSubmit={handleRegisterSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d]"
                required
              />
            </div>
            
            <p className="text-base text-gray-600">
              Your personal data will be used to support your experience throughout this website,
              to manage access to your account, and for other purposes described in our{' '}
              <a href="#" className="text-[#b39b69] hover:text-[#a07f38] font-semibold">
                privacy policy
              </a>.
            </p>
            
            <button
              type="submit"
              className="bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-6 py-2 rounded font-semibold transition duration-200"
            >
              Register
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Orders;