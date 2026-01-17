import React from 'react';
import './About.css';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <motion.h1
                        className="serif"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        The Art of Intimacy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 1 }}
                    >
                        Crafting timeless pieces for the modern woman.
                    </motion.p>
                </div>
            </section>

            <section className="about-content container">
                <div className="about-story">
                    <div className="story-image">
                        <img src="/assets/hero.png" alt="Our Studio" />
                    </div>
                    <div className="story-text">
                        <h2 className="serif">Our Story</h2>
                        <p>ZenThreads began with a simple vision: to redefine what it feels like to wear something truly intimate. In a world of fast fashion, we chose slow craftsmanship. We chose materials that breathe, designs that empower, and a philosophy that respects both the wearer and the planet.</p>
                        <p>Every stitch in a ZenThreads garment is a testament to our commitment to excellence. We work with small-scale artisans who share our passion for detail and our dedication to sustainable practices.</p>
                    </div>
                </div>

                <div className="about-values">
                    <div className="value-item">
                        <h3>Sustainability</h3>
                        <p>We source only the finest eco-friendly silks and organic cottons, ensuring our footprint is as light as our fabrics.</p>
                    </div>
                    <div className="value-item">
                        <h3>Empowerment</h3>
                        <p>Intimacy is personal. Our designs are created to celebrate every curve and boost confidence from the inside out.</p>
                    </div>
                    <div className="value-item">
                        <h3>Craftsmanship</h3>
                        <p>Quality is non-negotiable. Each piece undergoes rigorous inspection to ensure it meets our high standards of durability and beauty.</p>
                    </div>
                </div>
            </section>

            <section className="about-cta">
                <div className="container">
                    <h2 className="serif">Experience ZenThreads</h2>
                    <a href="/collection" className="btn btn-primary">Shop the Collection</a>
                </div>
            </section>
        </div>
    );
};

export default About;
