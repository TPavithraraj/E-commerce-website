import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import axios from 'axios'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    axios.get('http://localhost:5000/api/test')
      .then(res => setMessage(res.data.message))
      .catch(err => setMessage('Backend connection failed'))
  }, [])

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 p-4 text-white">
          <h1 className="text-2xl font-bold">Ecommerce Store</h1>
        </nav>
        <main className="container mx-auto p-8">
          <h2 className="text-3xl font-bold mb-8">Home</h2>
          <p className="text-xl mb-4">Backend Status: {message}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">Products</h3>
              <p>Coming soon...</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">Cart</h3>
              <p>Coming soon...</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">Account</h3>
              <p>Coming soon...</p>
            </div>
          </div>
        </main>
      </div>
    </Router>
  )
}

export default App

