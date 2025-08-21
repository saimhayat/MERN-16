// src/pages/ProductDetail.jsx
import { useParams } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const { wishlistItems, addToWishlist, removeFromWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isInWishlist = wishlistItems.some(item => item.id === parseInt(id));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError('Product not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  const handleWishlistClick = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalf = rate % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) stars.push(<span key={i}>★</span>);
    if (hasHalf) stars.push(<span key="half">☆</span>);
    while (stars.length < 5) stars.push(<span key={stars.length}>☆</span>);

    return <span className="rating-stars">{stars}</span>;
  };

  if (loading) return <div className="product-loading">Loading...</div>;
  if (error) return <div className="product-error">{error}</div>;
  if (!product) return <div className="product-not-found">Product not found.</div>;

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-image-wrapper">
          <img src={product.image} alt={product.title} className="product-detail-image" />
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-name">{product.title}</h1>

          <div className="product-detail-rating">
            {renderStars(product.rating?.rate)}
            <span className="rating-count">({product.rating?.count} reviews)</span>
          </div>

          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-price">Price : ${product.price.toFixed(2)}</p>

          {/* Quantity */}
          <div className="quantity-selector">
            <button onClick={decrementQty} className="qty-btn">−</button>
            <span className="qty-value">{quantity}</span>
            <button onClick={incrementQty} className="qty-btn">+</button>
          </div>

          {/* Buttons */}
          <div className="product-detail-actions">
            <button onClick={handleAddToCart} className="product-detail-add-to-cart-btn">
              Add {quantity} to Cart
            </button>
            <button
              onClick={handleWishlistClick}
              className={`product-detail-wishlist-btn ${isInWishlist ? 'in-wishlist' : ''}`}
            >
              {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
