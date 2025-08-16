import { useCart } from '../context/CartContext';

function History() {
  const { orderHistory } = useCart();

  if (orderHistory.length === 0) {
    return (
      <div className="container">
        <h1 className="page-title">Order History</h1>
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>Your order history will appear here after you make a purchase</p>
          <a href="/shop" className="btn btn-primary">
            <span>🛍️</span>
            Start Shopping
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Order History</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {orderHistory.map(order => (
          <div key={order.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Order #{order.id}
                </h3>
                <p style={{ color: '#6b7280' }}>Date: {order.date}</p>
                <p style={{ color: '#10b981', fontWeight: '600' }}>Status: {order.status}</p>
              </div>
              <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#2563eb' }}>
                ${order.total.toFixed(2)}
              </p>
            </div>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Items:</h4>
              {order.items.map(item => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '6px' }}>
                  <img 
                    src={item.image} 
                    alt={item.name}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }}
                  />
                  <div style={{ flex: '1' }}>
                    <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</h5>
                    <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                      Quantity: {item.quantity} × ${item.price} = ${(item.quantity * item.price).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;