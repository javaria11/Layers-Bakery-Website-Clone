import React, { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AppContext } from "../context/AppContext"

const AuthForm = () => {
  const navigate = useNavigate()
  const { login, register, loading } = useContext(AppContext)
  
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  })
  
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  })
  
  const [loginError, setLoginError] = useState("")
  const [registerError, setRegisterError] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    })
    setLoginError("") // Clear error on input change
  }

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    })
    setRegisterError("") // Clear error on input change
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!loginData.email || !loginData.password) {
      setLoginError("Please fill all login fields")
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(loginData.email)) {
      setLoginError("Please enter a valid email address")
      return
    }
    
    setLoginError("")
    
    // Call login from context
    const success = await login(loginData.email, loginData.password)
    
    if (success) {
      // Redirect to menu page after successful login
      navigate("/menu")
      
      // Reset form
      setLoginData({ email: "", password: "" })
    } else {
      setLoginError("Invalid email or password")
    }
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!registerData.name || !registerData.email || !registerData.password) {
      setRegisterError("Please fill all register fields")
      return
    }

    // Name validation
    if (registerData.name.length < 2) {
      setRegisterError("Name must be at least 2 characters long")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(registerData.email)) {
      setRegisterError("Please enter a valid email address")
      return
    }
    
    // Password validation
    if (registerData.password.length < 8) {
      setRegisterError("Password must be at least 8 characters long")
      return
    }
    
    setRegisterError("")
    
    // Call register from context
    const success = await register(
      registerData.name,
      registerData.email,
      registerData.password
    )
    
    if (success) {
      // Redirect to menu page after successful registration
      navigate("/menu")
      
      // Reset form
      setRegisterData({ name: "", email: "", password: "" })
    } else {
      setRegisterError("Registration failed. Please try again.")
    }
  }

  return (
    <section className="w-full max-w-4xl bg-white grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto py-8 relative px-4">
      {/* LOGIN */}
      <div>
        <h2 className="text-3xl font-serif font-semibold mb-6">Login</h2>
        <form className="space-y-6" onSubmit={handleLoginSubmit}>
          {loginError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
              <span className="block sm:inline">{loginError}</span>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleLoginChange}
              className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d] focus:border-transparent"
              disabled={loading}
              placeholder="your@email.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d] focus:border-transparent"
              disabled={loading}
              placeholder="Enter your password"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-gray-300 text-[#b09c6d] focus:ring-[#b09c6d]"
              />
              <span className="ml-2 text-sm text-gray-700">Remember me</span>
            </label>
            <span className="text-sm text-[#b39b69] hover:text-[#a07f38] font-semibold cursor-pointer">
              Lost your password?
            </span>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-6 py-3 rounded font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </span>
            ) : (
              "Log in"
            )}
          </button>
        </form>
      </div>

      {/* MOBILE */}
      <div className="flex items-center justify-center gap-4 text-gray-600 font-bold sm:hidden">
        <hr className="flex-grow border-t border-gray-300" />
        <span>Or</span>
        <hr className="flex-grow border-t border-gray-300" />
      </div>

      {/* DESKTOP DIVIDER */}
      <div className="absolute left-1/2 top-0 h-full border-l border-gray-200 hidden sm:block">
        <div className="absolute top-1/2 -translate-y-1/2 -left-2 text-sm font-bold bg-white px-2 text-gray-600">
          Or
        </div>
      </div>

      {/* REGISTER */}
      <div className="px-4">
        <h2 className="text-3xl font-serif font-semibold mb-6">Register</h2>
        <form className="space-y-6" onSubmit={handleRegisterSubmit}>
          {registerError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
              <span className="block sm:inline">{registerError}</span>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={registerData.name}
              onChange={handleRegisterChange}
              className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d] focus:border-transparent"
              disabled={loading}
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={registerData.email}
              onChange={handleRegisterChange}
              className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d] focus:border-transparent"
              disabled={loading}
              placeholder="your@email.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={registerData.password}
              onChange={handleRegisterChange}
              className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#b09c6d] focus:border-transparent"
              placeholder="Minimum 8 characters"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Password must be at least 8 characters long
            </p>
          </div>
          
          <p className="text-sm text-gray-600">
            Your personal data will be used to support your experience throughout
            this website, to manage access to your account, and for other purposes
            described in our{" "}
            <span className="text-[#b39b69] hover:text-[#a07f38] font-semibold cursor-pointer">
              privacy policy
            </span>.
          </p>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b09c6d] hover:bg-[#8e7d57] text-white px-6 py-3 rounded font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </span>
            ) : (
              "Register"
            )}
          </button>
        </form>
      </div>
    </section>
  )
}

export default AuthForm