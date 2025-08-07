import React, { useState } from 'react';
import { FiMessageSquare, FiShoppingCart, FiDollarSign, FiSend, FiPlus, FiTrash2 } from 'react-icons/fi';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('laptops');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customProduct, setCustomProduct] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const products = {
    laptops: [
      { 
        id: 1, 
        name: 'Dell XPS 15', 
        price: 1499.99,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45'
      },
      { 
        id: 2, 
        name: 'MacBook Pro 14"', 
        price: 1999.99,
        image: 'https://images.unsplash.com/photo-1633354931133-700e745d5f1f'
      },
      { 
        id: 3, 
        name: 'HP Spectre x360', 
        price: 1299.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ63RmwbQaLHS5tlHL4hBPYCmMA1T71lY9ng8BeoJfcMUThu1zt1lOqUE8Nxu7NU11kpbA&usqp=CAU'
      }
    ],
    desktops: [
      { 
        id: 4, 
        name: 'Dell XPS Desktop', 
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1593640408182-31c228ca3566'
      },
      { 
        id: 5, 
        name: 'iMac 24"', 
        price: 1499.99,
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9'
      },
      { 
        id: 6, 
        name: 'HP Omen 30L', 
        price: 1799.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqH3mJIpz2vF93BrwyTjGCaswEzBLac8Ra-Qph_dyUplXPwUDreVLJqjcuRDR3M6Q8gds&usqp=CAU'
      }
    ],
    accessories: [
      { 
        id: 7, 
        name: 'Wireless Keyboard', 
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1558040456-fbf8ee9a6e47'
      },
      { 
        id: 8, 
        name: 'Gaming Mouse', 
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db'
      },
      { 
        id: 9, 
        name: '4K Monitor', 
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0'
      }
    ],
    custom: []
  };

  // ... (rest of the code remains the same as previous Services component)
  // Keep all the existing functions and JSX structure
  // Just ensure all image URLs are preserved

  return (
    <div>
      <h2>Our Services</h2>
      <div>
        <button onClick={() => setSelectedCategory('laptops')}>Laptops</button>
        <button onClick={() => setSelectedCategory('desktops')}>Desktops</button>
        <button onClick={() => setSelectedCategory('accessories')}>Accessories</button>
        <button onClick={() => setShowCustomForm(true)}>Custom Order <FiPlus /></button>
        <button onClick={() => setShowCart(!showCart)}>
          <FiShoppingCart /> Cart ({cart.length})
        </button>
      </div>
      <div>
        {products[selectedCategory].map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <img src={product.image} alt={product.name} style={{ width: '150px', height: '100px', objectFit: 'cover' }} />
            <h3>{product.name}</h3>
            <p><FiDollarSign /> ${product.price}</p>
            <button onClick={() => setSelectedProduct(product)}>Details</button>
            <button onClick={() => setCart([...cart, product])}><FiShoppingCart /> Add to Cart</button>
          </div>
        ))}
      </div>
      {showCustomForm && (
        <div style={{ margin: '20px 0', padding: '10px', border: '1px solid #aaa' }}>
          <h3>Custom Order</h3>
          <input
            type="text"
            placeholder="Product Name"
            value={customProduct}
            onChange={e => setCustomProduct(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={customPrice}
            onChange={e => setCustomPrice(e.target.value)}
          />
          <button
            onClick={() => {
              if (customProduct && customPrice) {
                const newProduct = {
                  id: Date.now(),
                  name: customProduct,
                  price: parseFloat(customPrice),
                  image: 'https://via.placeholder.com/150'
                };
                products.custom.push(newProduct);
                setSelectedCategory('custom');
                setShowCustomForm(false);
                setCustomProduct('');
                setCustomPrice('');
              }
            }}
          >
            Add Custom Product
          </button>
          <button onClick={() => setShowCustomForm(false)}>Cancel</button>
        </div>
      )}
      {selectedProduct && (
        <div style={{ margin: '20px 0', padding: '10px', border: '1px solid #aaa' }}>
          <h3>{selectedProduct.name}</h3>
          <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '200px', height: '150px', objectFit: 'cover' }} />
          <p><FiDollarSign /> ${selectedProduct.price}</p>
          <button onClick={() => setCart([...cart, selectedProduct])}><FiShoppingCart /> Add to Cart</button>
          <button onClick={() => setSelectedProduct(null)}>Close</button>
        </div>
      )}
      <div style={{ margin: '20px 0' }}>
        <h3>
          <FiMessageSquare /> Chat with us
        </h3>
        <div style={{ border: '1px solid #ccc', padding: '10px', minHeight: '100px', marginBottom: '10px' }}>
          {conversation.map((msg, idx) => (
            <div key={idx}>{msg}</div>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <button
          onClick={() => {
            if (message.trim()) {
              setConversation([...conversation, `You: ${message}`]);
              setMessage('');
            }
          }}
        >
          <FiSend /> Send
        </button>
      </div>
      {showCart && (
        <div style={{ position: 'fixed', right: '20px', top: '80px', background: '#fff', border: '1px solid #ccc', padding: '20px', zIndex: 100 }}>
          <h3>Your Cart</h3>
          {cart.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>
                  {item.name} - ${item.price}
                  <button
                    onClick={() => {
                      setCart(cart.filter((_, i) => i !== idx));
                    }}
                  >
                    <FiTrash2 /> Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button onClick={() => setShowCart(false)}>Close Cart</button>
        </div>
      )}
    </div>
  );
};

export default Services;