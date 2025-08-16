import { Link } from 'react-router-dom';
import { products } from '../data/products';

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Welcome to ElectroStore</h1>
          <p className="hero-subtitle">
            Your trusted destination for premium electronics, where innovation, affordability, and reliability come together to bring you technology that transforms the way you live, work, and play.
          </p>
          <Link to="/shop" className="btn btn-primary">
            <span>🛍️</span>
            Shop Now
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
        <h2 className="page-title">Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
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
                <Link 
                  to={`/product/₹{product.id}`} 
                  className="btn btn-primary"
                >
                  <span>👁️</span>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all-section">
          <Link to="/shop" className="btn btn-secondary">
            <span>🛍️</span>
            View All Products
          </Link>
        </div>
        </div>
      </section>
    </div>
  );
}

export default Home;