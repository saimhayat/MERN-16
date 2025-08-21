// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const Home = () => {
  /* ──────────────────────────────
     1️⃣  STATE
  ────────────────────────────── */
  const [products, setProducts] = useState([]);           // all fetched items
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('none');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ──────────────────────────────
     2️⃣  FETCH PRODUCTS ONCE
  ────────────────────────────── */
  useEffect(() => {
    const getProductsFromAPI = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProducts(data);            // save to state
      } catch (err) {
        console.error(err);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    getProductsFromAPI();
  }, []);

  /* ──────────────────────────────
     3️⃣  DERIVE CATEGORIES (+ "All")
  ────────────────────────────── */
  const uniqueCategories = useMemo(
    () => ['All', ...new Set(products.map(p => p.category))],
    [products]
  );

  /* ──────────────────────────────
     4️⃣  FILTER + SORT PRODUCTS
  ────────────────────────────── */
  const displayedProducts = useMemo(() => {
    let filtered = selectedCategory === 'All'
      ? products
      : products.filter(p => p.category === selectedCategory);

    switch (sortOption) {
      case 'priceAsc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'nameAsc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break; // 'none'
    }
    return filtered;
  }, [products, selectedCategory, sortOption]);

  /* ──────────────────────────────
     5️⃣  HERO BANNER DATA
  ────────────────────────────── */
  const bannerImages = [
    {
      id: 1,
      src: 'https://bonanzasatrangi.com/cdn/shop/files/web_8df9a74f-a55b-42ef-9c23-08e033141d4c.webp?v=1750143962&width=5000',
      alt: 'Welcome to ShopEasy',
      title: 'Welcome to ShopEasy',
      subtitle: 'Discover amazing products at unbeatable prices',
      link: '/shop'
    },
    {
      id: 2,
      src: 'https://bonanzasatrangi.com/cdn/shop/files/HeroBanner_Web_2aba27aa-4a4b-44d4-948b-87ca148a1112.webp?v=1750066466',
      alt: 'New Arrivals',
      title: 'New Arrivals',
      subtitle: 'Stay ahead with the latest trends',
      link: '/shop'
    },
    {
      id: 3,
      src: 'https://bonanzasatrangi.com/cdn/shop/files/Sale_1.webp?v=1749633390&width=2000',
      alt: 'Limited Time Offers',
      title: 'Limited Time Offers',
      subtitle: 'Don\'t miss out on incredible deals',
      link: '/shop'
    }
  ];

  /* ──────────────────────────────
     6️⃣  RENDER
  ────────────────────────────── */
  if (loading) return <p className="text-center py-10">Loading products…</p>;
  if (error)   return <p className="text-center py-10 text-red-600">{error}</p>;

  return (
    <div>
      {/* ─── Hero Section ─────────────────────────── */}
<div className="hero-swiper-container">
  <Swiper
    modules={[Navigation, Pagination, Autoplay]}
    spaceBetween={0}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    autoplay={{ delay: 3000, disableOnInteraction: false }}
    loop
    effect="slide"
  >
    {bannerImages.map(banner => (
      <SwiperSlide key={banner.id}>
        <div
          className="hero-slide"
          style={{ backgroundImage: `url(${banner.src})` }}
          aria-label={banner.alt}
        />
      </SwiperSlide>
    ))}
  </Swiper>
</div>


      {/* ─── Products Section ─────────────────────── */}
      <div className="container all-products-section">
        <h2 className="section-title">Our Products</h2>

        {/* Filters */}
        <div className="filters-and-sort-container">
          {/* Category Filter */}
          <div className="filter-group">
            <label htmlFor="category-select" className="filter-label">Category:</label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {uniqueCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label htmlFor="sort-select" className="filter-label">Sort by:</label>
            <select
              id="sort-select"
              value={sortOption}
              onChange={e => setSortOption(e.target.value)}
              className="filter-select"
            >
              <option value="none">Default</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="nameAsc">Name: A‑Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {displayedProducts.length ? (
            displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-products-message">
              No products found for the selected criteria.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
