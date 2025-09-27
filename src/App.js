import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Login from './components/Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleLogin = (username, password) => {
    if (username === 'user' && password === '1234') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials. Try user / 1234');
    }
  };

  const addToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item, index) => index !== id));
  };

  return (
    <div>
      <Navbar cartCount={cartItems.length} />
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <ProductList addToCart={addToCart} />
          <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
        </>
      )}
    </div>
  );
}

export default App;
