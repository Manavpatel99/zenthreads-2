import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { shopifyClient, GET_PRODUCTS_QUERY } from '../shopifyClient';
import './Collection.css';

const Collection = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const initialFilter = searchParams.get('category') || 'All';
    const [filter, setFilter] = useState(initialFilter);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const data = await shopifyClient.request(GET_PRODUCTS_QUERY);
                const transformedProducts = data.products.edges.map(({ node }) => ({
                    id: node.id,
                    name: node.title,
                    price: node.variants.edges[0]?.node.price.amount,
                    image: node.images.edges[0]?.node.url,
                    category: node.title.toLowerCase().includes('bra') ? 'Bras' : 'Panties' // Simplified category logic
                }));
                setProducts(transformedProducts);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        const category = searchParams.get('category') || 'All';
        setFilter(category);
    }, [searchParams]);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        if (newFilter === 'All') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', newFilter);
        }
        setSearchParams(searchParams);
    };

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="collection-page">
            <header className="collection-header">
                <div className="container">
                    <h1 className="serif">Shop All</h1>
                    <div className="collection-filters">
                        <button className={filter === 'All' ? 'active' : ''} onClick={() => handleFilterChange('All')}>All</button>
                        <button className={filter === 'Bras' ? 'active' : ''} onClick={() => handleFilterChange('Bras')}>Bras</button>
                        <button className={filter === 'Panties' ? 'active' : ''} onClick={() => handleFilterChange('Panties')}>Panties</button>
                    </div>
                </div>
            </header>

            <div className="container">
                {loading ? (
                    <div className="loading-state serif">Loading collection...</div>
                ) : (
                    <div className="product-grid">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Collection;
