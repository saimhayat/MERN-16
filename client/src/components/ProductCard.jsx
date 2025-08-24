import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { wishlistItems, addToWishlist, removeFromWishlist } = useContext(WishlistContext);

  const isInWishlist = wishlistItems.some(item => item._id === product._id);

  const handleWishlistClick = () => {
    if (isInWishlist) {
      removeFromWishlist(product._id);
      console.log('Removed from wishlist:', product.title);
    } else {
      addToWishlist(product);
      console.log('Added to wishlist:', product.title);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </Link>

        {/* Hover Buttons */}
        <div className="hover-buttons">
          <button onClick={() => addToCart(product)} className="btn cart-btn">
            Add to Cart
          </button>
          <button
            onClick={handleWishlistClick}
            className={`btn wishlist-btn ${isInWishlist ? 'in-wishlist' : ''}`}
          >
            {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>

      {/* ✅ Product Info */}
      <div className="product-info">
        <h3 className="product-name" title={product.title}>
          <Link to={`/product/${product._id}`} className="product-name-link">
            {product.title}
          </Link>
        </h3>
        <span className="product-price">Price : ${product.price.toFixed(2)}</span>

        {/* ✅ Rating & Count */}
        {product.rating && (
          <div className="product-rating">
            <span className="stars">⭐ {product.rating.rate}</span>
            <span className="rating-count">({product.rating.count} reviews)</span>
          </div>
        )}
      </div>
    </div>
  );
};
