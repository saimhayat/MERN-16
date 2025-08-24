import React, { createContext, useState, useEffect } from 'react';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  // Initialize wishlist state from localStorage or an empty array
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const storedWishlist = localStorage.getItem('wishlistItems');
      return storedWishlist ? JSON.parse(storedWishlist) : [];
    } catch (error) {
      console.error("Failed to load wishlist from localStorage:", error);
      return []; // Return an empty array if there's an error parsing
    }
  });

  // Save wishlist to localStorage whenever the wishlist state changes
  useEffect(() => {
    try {
      localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    } catch (error) {
      console.error("Failed to save wishlist to localStorage:", error);
    }
  }, [wishlistItems]); // The effect runs whenever 'wishlistItems' state changes

  // ✅ Add product to wishlist (only if not already in)
  const addToWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const existingItem = prevItems.find(item => item._id === product._id);
      if (existingItem) {
        console.log('Item already in wishlist:', product.title);
        return prevItems; // No change
      }
      return [...prevItems, product];
    });
  };

  // ✅ Remove product by _id
  const removeFromWishlist = (productId) => {
    setWishlistItems((prevItems) =>
      prevItems.filter(item => item._id !== productId)
    );
  };

  // ✅ Clear entire wishlist
  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
