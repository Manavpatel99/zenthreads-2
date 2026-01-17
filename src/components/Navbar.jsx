import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItemsCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  const navbarClasses = `navbar ${isScrolled || !isHome ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`;

  return (
    <nav className={navbarClasses}>
      <div className="container nav-content">
        <div className="nav-left">
          <button className="menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <ul className="nav-links">
            <li><Link to="/collection?category=Bras">Bras</Link></li>
            <li><Link to="/collection?category=Panties">Panties</Link></li>
            <li><Link to="/collection">Collections</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="nav-center">
          <Link to="/" className="logo">ZENTHREADS</Link>
        </div>

        <div className="nav-right">
          <button className="nav-icon"><Search size={20} /></button>
          <button className="nav-icon"><User size={20} /></button>
          <button className="nav-icon cart-icon">
            <ShoppingBag size={20} />
            {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><Link to="/collection?category=Bras" onClick={() => setIsMobileMenuOpen(false)}>Bras</Link></li>
          <li><Link to="/collection?category=Panties" onClick={() => setIsMobileMenuOpen(false)}>Panties</Link></li>
          <li><Link to="/collection" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link></li>
          <li><Link to="/account" onClick={() => setIsMobileMenuOpen(false)}>Account</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
