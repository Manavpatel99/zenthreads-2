import React from 'react';
import './Footer.css';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h2 className="logo">ZENTHREADS</h2>
                        <p>Elevating the intimate experience through sustainable luxury and timeless design.</p>
                        <div className="social-links">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-nav">
                        <h3>Shop</h3>
                        <ul>
                            <li><a href="#bras">Bras</a></li>
                            <li><a href="#panties">Panties</a></li>
                            <li><a href="#collections">Collections</a></li>
                            <li><a href="#new">New Arrivals</a></li>
                        </ul>
                    </div>

                    <div className="footer-nav">
                        <h3>Support</h3>
                        <ul>
                            <li><a href="#shipping">Shipping</a></li>
                            <li><a href="#returns">Returns</a></li>
                            <li><a href="#faq">FAQ</a></li>
                            <li><a href="#contact">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h3>Join the Circle</h3>
                        <p>Subscribe for exclusive updates and early access.</p>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Your email address" />
                            <button type="submit">Join</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 ZenThreads. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
