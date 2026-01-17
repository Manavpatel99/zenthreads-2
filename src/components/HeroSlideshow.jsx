import React, { useState, useEffect } from 'react';
import './HeroSlideshow.css';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        id: 1,
        image: '/assets/hero.png',
        title: 'Timeless Intimacy',
        subtitle: 'Sustainable luxury designed for the modern woman.'
    },
    {
        id: 2,
        image: '/assets/slide2.png',
        title: 'Serene Elegance',
        subtitle: 'Silky textures and ethereal designs for every day.'
    },
    {
        id: 3,
        image: '/assets/slide3.png',
        title: 'Midnight Allure',
        subtitle: 'Sophisticated lace and moody highlights.'
    }
];

const HeroSlideshow = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="hero-slideshow">
            <AnimatePresence mode="wait">
                <motion.div
                    key={slides[current].id}
                    className="slide"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    <img src={slides[current].image} alt={slides[current].title} className="hero-image" />
                    <div className="hero-overlay">
                        <div className="container">
                            <motion.div
                                className="hero-content"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.5 }}
                            >
                                <h1 className="hero-title">{slides[current].title}</h1>
                                <p className="hero-subtitle">{slides[current].subtitle}</p>
                                <div className="hero-actions">
                                    <a href="/collection" className="btn btn-primary">Shop Bras</a>
                                    <a href="/collection" className="btn btn-outline">Shop Panties</a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            <div className="slide-indicators">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`indicator ${index === current ? 'active' : ''}`}
                        onClick={() => setCurrent(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlideshow;
