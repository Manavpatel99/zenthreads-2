import { Link } from 'react-router-dom';
import './ProductCard.css';
import { ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            className="product-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Link to={`/product/${encodeURIComponent(product.id)}`} className="product-card-link">
                <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <div className="product-overlay">
                        <span className="overlay-btn"><ShoppingBag size={18} /> Quick Add</span>
                    </div>
                    <button className="wishlist-btn" onClick={(e) => { e.preventDefault(); }}><Heart size={18} /></button>
                </div>
                <div className="product-info">
                    <p className="product-category">{product.category}</p>
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
