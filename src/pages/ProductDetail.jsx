import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { shopifyClient, GET_PRODUCT_BY_ID_QUERY } from '../shopifyClient';
import './ProductDetail.css';
import { ShoppingBag, Heart, ChevronRight, Share2 } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('S');
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProductDetail = async () => {
            if (!id) return;
            setLoading(true);
            try {
                // Decode or use the ID directly if it's already a Gid
                const gid = id.startsWith('gid://') ? id : decodeURIComponent(id);
                const data = await shopifyClient.request(GET_PRODUCT_BY_ID_QUERY, { id: gid });

                if (data.product) {
                    const node = data.product;
                    const transformedProduct = {
                        id: node.id,
                        name: node.title,
                        price: node.variants.edges[0]?.node.price.amount,
                        description: node.description,
                        details: ['Premium quality', 'Designed for comfort'], // Shopify description usually contains this
                        images: node.images.edges.map(img => img.node.url),
                        variants: node.variants.edges.map(v => ({
                            id: v.node.id,
                            title: v.node.title,
                            price: v.node.price.amount
                        }))
                    };
                    setProduct(transformedProduct);
                }
            } catch (error) {
                console.error('Error fetching product details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProductDetail();
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        const variantId = product.variants[0]?.id; // Defaulting to first variant for now
        addToCart(variantId, quantity);
    };

    if (loading) return <div className="product-detail-page container"><div className="loading-state serif">Loading product details...</div></div>;
    if (!product) return <div className="product-detail-page container"><div className="loading-state serif">Product not found.</div></div>;

    return (
        <div className="product-detail-page container">
            <div className="breadcrumb">
                <a href="/">Home</a> <ChevronRight size={12} /> <a href="/collection">Collections</a> <ChevronRight size={12} /> <span>{product.name}</span>
            </div>

            <div className="product-layout">
                <div className="product-gallery">
                    {product.images.map((img, index) => (
                        <div key={index} className="gallery-item">
                            <img src={img} alt={`${product.name} view ${index + 1}`} />
                        </div>
                    ))}
                </div>

                <div className="product-essentials">
                    <div className="product-header">
                        <h1 className="serif">{product.name}</h1>
                        <p className="price">${product.price}</p>
                    </div>

                    <div className="product-description">
                        <p>{product.description}</p>
                    </div>

                    <div className="product-options">
                        <div className="option-group">
                            <div className="option-label">
                                <span>Select Size</span>
                                <a href="#size-guide" className="size-guide-link">Size Guide</a>
                            </div>
                            <div className="size-selector">
                                {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                                    <button
                                        key={size}
                                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="purchase-group">
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)}>+</button>
                            </div>
                            <button className="add-to-cart-btn btn-primary" onClick={handleAddToCart}>
                                Add to Bag
                            </button>
                        </div>

                        <button className="wishlist-action">
                            <Heart size={20} /> Add to Wishlist
                        </button>
                    </div>

                    <div className="product-details-accordion">
                        <h3>Details & Care</h3>
                        <ul>
                            {product.details.map((detail, i) => (
                                <li key={i}>{detail}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="product-share">
                        <button><Share2 size={18} /> Share product</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
