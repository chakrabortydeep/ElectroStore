import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

function Shop() {
  const [filter, setFilter] = useState('all');
  const { addToCart } = useCart();

  const categories = ['all', 'smartphones', 'laptops', 'audio', 'tv', 'tablets', 'gaming', 'accessories', 'wearables'];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="container">
      <h1 className="page-title">Our Products</h1>
      
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`btn ${filter === category ? 'btn-primary' : 'btn-secondary'}`}
              style={{ textTransform: 'capitalize' }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img 
              src={product.image} 
              alt={product.name}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-price">₹{product.price}</p>
              <p className="product-description">{product.description}</p>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <Link 
                  to={`/product/${product.id}`} 
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  <span>👁️</span>
                  Details
                </Link>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  <span>🛒</span>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try selecting a different category</p>
        </div>
      )}
    </div>
  );
}

export default Shop;