import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import ProductCard from '../components/ProductCard';
import HeroSlideshow from '../components/HeroSlideshow';
import ProductShowcase from '../components/ProductShowcase';
import { motion } from 'framer-motion';
import { shopifyClient, GET_PRODUCTS_QUERY } from '../shopifyClient';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            setLoading(true);
            try {
                const data = await shopifyClient.request(GET_PRODUCTS_QUERY);
                const transformed = data.products.edges.slice(0, 3).map(({ node }) => ({
                    id: node.id,
                    name: node.title,
                    price: node.variants.edges[0]?.node.price.amount,
                    image: node.images.edges[0]?.node.url,
                    category: node.title.toLowerCase().includes('bra') ? 'Bras' : 'Panties'
                }));
                setFeaturedProducts(transformed);
            } catch (error) {
                console.error('Error fetching featured products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);
    return (
        <div className="home-page">
            {/* Hero Section with Slideshow */}
            <HeroSlideshow />

            {/* Featured Collections */}
            <section className="featured-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">The Seasonal Edit</h2>
                        <p className="section-subtitle">A curated selection of our finest pieces.</p>
                    </div>

                    <div className="product-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Bra Showcase */}
            <ProductShowcase
                title="Midnight Noir Lace"
                subtitle="Signature Piece"
                description="Our Midnight Noir collection is a celebration of sophistication. Crafted from premium Chantilly lace and soft Italian silk, this piece offers an unparalleled fusion of comfort and allure."
                features={[
                    "Intricate floral embroidery",
                    "Soft-touch silk lining",
                    "Signature gold hardware"
                ]}
                price={95}
                image="/assets/bra-black.png"
                link="/product/3"
            />

            {/* Panty Showcase (Mirrored) */}
            <ProductShowcase
                title="Rose Silk Essential"
                subtitle="Ultimate Comfort"
                description="A staple of our sustainable collection. These rose silk panties are designed to feel like a second skin, offering effortless elegance and a perfect fit for every day."
                features={[
                    "100% organic mulberry silk",
                    "Delicate lace trimming",
                    "Seamless finish for visibility"
                ]}
                price={45}
                image="/assets/panty-pink.png"
                link="/product/2"
                reverse={true}
            />

            {/* Philosophy Section Linked to About */}
            <section className="philosophy-section">
                <div className="container">
                    <div className="philosophy-content">
                        <h2 className="serif">Beyond the Surface</h2>
                        <p>At ZenThreads, we believe that what you wear closest to your skin should be as beautiful as it is ethical. Our pieces are crafted with premium sustainable materials designed to empower and endure.</p>
                        <Link to="/about" className="link-arrow">Our Philosophy →</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
