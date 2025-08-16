import { useCart } from '../context/CartContext';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, addToHistory } = useCart();

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart({ id });
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const order = {
      id: Date.now(),
      items: [...cartItems],
      total: total,
      date: new Date().toLocaleDateString(),
      status: 'Completed'
    };

    addToHistory(order);
    clearCart();
    alert('Order placed successfully! Check your order history.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart to see them here</p>
          <a href="/shop" className="btn btn-primary">
            <span>🛍️</span>
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Shopping Cart</h1>
      
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr' }}>
        <div>
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img 
                src={item.image} 
                alt={item.name}
                className="cart-item-image"
              />
              
              <div className="cart-item-details">
                <h3 className="cart-item-title">{item.name}</h3>
                <p className="cart-item-price">₹{item.price}</p>
                
                <div className="quantity-controls">
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <p style={{ fontWeight: '600', color: '#2563eb', marginTop: '0.5rem' }}>
                  Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              
              <button 
                onClick={() => removeFromCart(item)}
                className="btn btn-danger"
              >
                <span>🗑️</span>
                Remove
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-total">
          <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
          <div style={{ marginBottom: '1rem' }}>
            <p>Items: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
            <p className="total-amount">Total: ₹{total.toFixed(2)}</p>
          </div>
          
          <button 
            onClick={handleCheckout}
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '1rem' }}
          >
            <span>💳</span>
            Checkout
          </button>
          
          <button 
            onClick={clearCart}
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            <span>🗑️</span>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;