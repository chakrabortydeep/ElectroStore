import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cartItems.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.id !== action.payload.id)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cartItems: state.cartItems.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0)
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: []
      };

    case 'ADD_TO_HISTORY':
      return {
        ...state,
        orderHistory: [...state.orderHistory, action.payload]
      };

    default:
      return state;
  }
};

const initialState = {
  cartItems: [],
  orderHistory: []
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedHistory = localStorage.getItem('orderHistory');
    
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      cartItems.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }));
    }
    
    if (savedHistory) {
      const history = JSON.parse(savedHistory);
      history.forEach(order => dispatch({ type: 'ADD_TO_HISTORY', payload: order }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cartItems));
  }, [state.cartItems]);

  useEffect(() => {
    localStorage.setItem('orderHistory', JSON.stringify(state.orderHistory));
  }, [state.orderHistory]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (product) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: product });
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const addToHistory = (order) => {
    dispatch({ type: 'ADD_TO_HISTORY', payload: order });
  };

  const value = {
    cartItems: state.cartItems,
    orderHistory: state.orderHistory,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToHistory
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}