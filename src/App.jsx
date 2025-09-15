import React from 'react';
import Navbar from './components/navbar';
import './index.css';
import './App.css';
import ProductCard from './components/ProductCard';
import Home from "./pages/Home.jsx";
import Contact from "./pages/contact.jsx";
import Cart from "./pages/Cart.jsx";
import Footer from './components/footer';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from './pages/About.jsx';


import { useState } from 'react';

function App() {
  const [cartCount, setCartCount] = useState(0);

  // Function to increment cart count
  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/men" element={<ProductCard category='men' />} />
        <Route path="/women" element={<ProductCard category='women' />} />
        <Route path="/kid" element={<ProductCard category='kid' />} />
        <Route path="/Cart" element={<Cart onAddToCart={handleAddToCart} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App; 