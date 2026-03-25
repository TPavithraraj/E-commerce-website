import { useState, useEffect } from 'react';
import axios from 'axios';

const ProductList = ({ products, addToCart }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {products.map((product) => (
      <div key={product._id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
);

export default ProductList;

