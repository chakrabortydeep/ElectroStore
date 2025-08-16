import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist</p>
          <button onClick={() => navigate('/shop')} className="btn btn-primary">
            <span>🛍️</span>
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert('Product added to cart!');
  };

  return (
    <div className="container">
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-secondary"
        style={{ marginBottom: '2rem' }}
      >
        <span>←</span>
        Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
        <div>
          <img 
            src={product.image} 
            alt={product.name}
            style={{ 
              width: '100%', 
              height: '400px', 
              objectFit: 'cover', 
              borderRadius: '12px',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
            }}
          />
        </div>

        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem', color: '#1f2937' }}>
            {product.name}
          </h1>
          
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#2563eb', marginBottom: '1.5rem' }}>
            ${product.price}
          </p>
          
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#6b7280', marginBottom: '2rem' }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
              Key Features:
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {product.features.map((feature, index) => (
                <li key={index} style={{ 
                  padding: '0.5rem 0', 
                  borderBottom: '1px solid #e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ color: '#10b981' }}>✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleAddToCart}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              <span>🛒</span>
              Add to Cart
            </button>
            <button 
              onClick={() => navigate('/cart')}
              className="btn btn-secondary"
            >
              <span>🛒</span>
              View Cart
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section style={{ marginTop: '4rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', textAlign: 'center' }}>
          Related Products
        </h2>
        <div className="products-grid">
          {products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 3)
            .map(relatedProduct => (
              <div key={relatedProduct.id} className="product-card">
                <img 
                  src={relatedProduct.image} 
                  alt={relatedProduct.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-title">{relatedProduct.name}</h3>
                  <p className="product-price">${relatedProduct.price}</p>
                  <button 
                    onClick={() => navigate(`/product/${relatedProduct.id}`)}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <span>👁️</span>
                    View Details
                  </button>
                </div>
              </div>
            ))
          }
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;