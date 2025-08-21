// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext'; 
import logo from '../assets/ZappyMartLogo.png';

function Navbar({ theme, toggleTheme }) {
  const { cart } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);

  // ✅ Count only unique products in cart (not total quantity)
  const cartItemCount = cart.length;

  // ✅ Wishlist counter (already unique since duplicates aren’t added)
  const wishlistItemCount = wishlistItems.length;

  return (
    <nav className="navbar">
      {/* Left Section: Logo & Brand */}
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="Zappy Mart Logo" className="navbar-logo" />
        </Link>
      </div>

      {/* Center Section: Main Navigation Links */}
      <div className="navbar-center">
        <Link to="/" className="navbar-link">Home</Link>
        <Link to="/about" className="navbar-link">About</Link>
        <Link to="/services" className="navbar-link">Services</Link>
        <Link to="/contact" className="navbar-link">Contact Us</Link>
      </div>

      {/* Right Section: Search, Wishlist, Cart, Login, & Theme Toggle */}
<div className="navbar-right">
  {/* Search Icon */}
  <Link to="/search" className="navbar-link">
    <i className="bi bi-search nav-icon"></i>
  </Link>

  {/* Wishlist Link */}
  <Link to="/wishlist" className="navbar-wishlist-link">
    <i className="bi bi-heart-fill nav-icon"></i>
    {wishlistItemCount > 0 && (
      <span className="cart-count wishlist-count">{wishlistItemCount}</span>
    )}
  </Link>

 <Link to="/cart" className="navbar-cart-link">
  <i className="bi bi-cart3 nav-icon"></i>
  {cartItemCount > 0 && (
    <span className="cart-count">{cartItemCount}</span>
  )}
</Link>


  {/* Login Icon */}
<Link to="/Login" className="navbar-link login-link">
  <i className="bi bi-person-circle nav-icon"></i>
</Link>


  {/* Theme Toggle Button */}
  <button onClick={toggleTheme} className="theme-toggle-btn nav-icon-btn">
    {theme === 'light' ? (
      <i className="bi bi-moon-fill theme-icon"></i>
    ) : (
      <i className="bi bi-sun-fill theme-icon"></i>
    )}
  </button>
</div>

    </nav>
  );
}

export default Navbar;
