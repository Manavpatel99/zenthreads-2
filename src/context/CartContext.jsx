import React, { createContext, useContext, useState, useEffect } from 'react';
import { shopifyClient, CREATE_CART_MUTATION, ADD_TO_CART_MUTATION } from '../shopifyClient';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartId, setCartId] = useState(localStorage.getItem('shopify_cart_id'));
    const [cartItemsCount, setCartItemsCount] = useState(0);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        if (!cartId) {
            createCart();
        }
    }, [cartId]);

    const createCart = async () => {
        try {
            const data = await shopifyClient.request(CREATE_CART_MUTATION);
            const newCartId = data.cartCreate.cart.id;
            setCartId(newCartId);
            localStorage.setItem('shopify_cart_id', newCartId);
        } catch (error) {
            console.error('Error creating cart:', error);
        }
    };

    const addToCart = async (variantId, quantity = 1) => {
        if (!cartId) return;

        try {
            const data = await shopifyClient.request(ADD_TO_CART_MUTATION, {
                cartId: cartId,
                lines: [{ merchandiseId: variantId, quantity: quantity }]
            });

            // Update local count (this is a simplified implementation)
            const lines = data.cartLinesAdd.cart.lines.edges;
            const totalCount = lines.reduce((acc, line) => acc + line.node.quantity, 0);
            setCartItemsCount(totalCount);
            setIsCartOpen(true);
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    return (
        <CartContext.Provider value={{
            cartId,
            cartItemsCount,
            isCartOpen,
            setIsCartOpen,
            addToCart
        }}>
            {children}
        </CartContext.Provider>
    );
};
