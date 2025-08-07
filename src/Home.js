import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiStar, FiCpu, FiMonitor, FiHardDrive, FiHeadphones } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import ProductCard from './ProductCard';
import './index.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate(); // Initialize the navigate function

  useEffect(() => {
    // Simulate API fetch
    const fetchProducts = async () => {
      try {
        const mockProducts = [
          // ... (your existing mock products data)
        ];
        
        setProducts(mockProducts);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    alert(`${product.name} added to cart!`);
  };

  const featuredCategories = [
    // ... (your existing categories data)
  ];

  // Function to handle Shop Now click
  const handleShopNow = () => {
    navigate('/services'); // Navigate to Services page
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Premium Computer Hardware & Accessories</h1>
          <p>Shop the latest tech at unbeatable prices with fast shipping and excellent support</p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary" 
              onClick={handleShopNow} // Add onClick handler
            >
              Shop Now
            </button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>
      </section>

      {/* Rest of your existing components */}
      {/* ... */}
    </div>
  );
};

export default Home;