import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom'
import axios from 'axios'
import Home from './pages/Home.jsx'
import CartPage from './pages/CartPage.jsx'

function App() {
  const [backendStatus, setBackendStatus] = useState('Connecting...')
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/test')
      .then(res => setBackendStatus(res.data.message))
      .catch(err => setBackendStatus('Backend connection failed - check port 5000'))
  }, [])

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item._id === product._id)
      if (existing) {
        return prev.map(item => 
          item._id === product._id ? {...item, quantity: item.quantity + 1} : item
        )
      }
      return [...prev, {...product, quantity: 1}]
    })
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 p-4 text-white shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <NavLink to="/" className="text-2xl font-bold hover:text-blue-200">Ecommerce Store</NavLink>
            <div className="flex space-x-6">
              <NavLink to="/" className="hover:text-blue-200">Home</NavLink>
              <NavLink to="/products" className="hover:text-blue-200">Products</NavLink>
              <NavLink to="/cart" className="hover:text-blue-200 relative">
                Cart ({cartItems.length})
              </NavLink>
              <NavLink to="/account" className="hover:text-blue-200">Account</NavLink>
            </div>
          </div>
          <div className="container mx-auto mt-2 text-sm text-blue-100">
            Backend: {backendStatus}
          </div>
        </nav>
        
        <main className="container mx-auto p-8">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route path="/products" element={<Home addToCart={addToCart} />} />
            <Route path="/cart" element={<CartPage cartItems={cartItems} />} />
            <Route path="/account" element={
              <div className="bg-white p-8 rounded-lg shadow">
                <h2 className="text-3xl font-bold mb-6">Account</h2>
                <p>Login/Register coming soon (uses /api/users)</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

