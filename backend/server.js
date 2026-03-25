require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Basic routes
app.get('/', (req, res) => {
  res.send('Ecommerce Backend Ready for Render!');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'API working!' });
});

// TODO: Add ecommerce routes (products, users, orders, cart, auth)

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

