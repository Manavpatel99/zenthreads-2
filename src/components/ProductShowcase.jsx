import React from 'react';
import './ProductShowcase.css';
import { motion } from 'framer-motion';

const ProductShowcase = ({
    title,
    subtitle,
    description,
    features,
    price,
    image,
    link,
    reverse = false
}) => {
    return (
        <section className={`product-showcase ${reverse ? 'reverse' : ''}`}>
            <div className="container showcase-grid">
                <motion.div
                    className="showcase-image"
                    initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <img src={image} alt={title} />
                </motion.div>

                <motion.div
                    className="showcase-details"
                    initial={{ opacity: 0, x: reverse ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <p className="subtitle">{subtitle}</p>
                    <h2 className="serif">{title}</h2>
                    <p className="description">{description}</p>
                    <ul className="features">
                        {features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                    <div className="showcase-actions">
                        <a href={link} className="btn btn-primary">Discover More</a>
                        <span className="price-tag">${price}.00</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProductShowcase;
