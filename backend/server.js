require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Basic routes
app.get('/', (req, res) => {
  res.send('Ecommerce Backend Ready for Render! http://localhost:5000/api/test');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'API working! Add MONGODB_URI for full features.' });
});

// MongoDB Connection (graceful)
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.log('❌ DB connect error:', err.message));
} else {
  console.log('ℹ️ No MONGODB_URI - Basic API running without DB. Add to .env for auth/products.');
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Test: http://localhost:${PORT}/api/test`);
  console.log(`👤 Auth: http://localhost:${PORT}/api/users (POST register/login)`);
  console.log(`📦 Products: http://localhost:${PORT}/api/products`);
});

