import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from '../components/ProductList';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => {
        // Seed demo products if no DB
        const demoProducts = [
          { _id: '1', name: 'Demo Product 1', description: 'Sample product', price: 29.99 },
          { _id: '2', name: 'Demo Product 2', description: 'Sample product 2', price: 49.99 },
        ];
        setProducts(demoProducts);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    // Add to cart logic
    console.log('Added to cart:', product);
  };

  if (loading) return <div className="text-center py-8">Loading products...</div>;

  return (
    <div>
      <ProductList products={products} addToCart={addToCart} />
    </div>
  );
};

export default Home;

