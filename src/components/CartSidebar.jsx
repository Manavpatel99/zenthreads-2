import React from 'react';
import './CartSidebar.css';
import { X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const CartSidebar = () => {
    const { isCartOpen, setIsCartOpen, cartItemsCount } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        className="cart-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                    />
                    <motion.div
                        className="cart-sidebar"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <div className="cart-header">
                            <h2 className="serif">Your Bag ({cartItemsCount})</h2>
                            <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="cart-content">
                            {cartItemsCount === 0 ? (
                                <div className="empty-cart">
                                    <ShoppingBag size={48} />
                                    <p>Your bag is currently empty.</p>
                                    <a href="/collection" className="btn btn-primary" onClick={() => setIsCartOpen(false)}>
                                        Continue Shopping
                                    </a>
                                </div>
                            ) : (
                                <div className="cart-items">
                                    <p className="cart-notice">Items added to your Shopify cart!</p>
                                    {/* Item list would go here with real API data */}
                                </div>
                            )}
                        </div>

                        {cartItemsCount > 0 && (
                            <div className="cart-footer">
                                <button className="btn btn-primary btn-block">
                                    Continue to Checkout
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;
