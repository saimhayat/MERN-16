// src/pages/SearchPage.jsx
import React, { useState, useEffect } from 'react';
import '../styles.css';
import { ProductCard } from '../components/ProductCard';

export const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSort, setSelectedSort] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  // Fetch products from Fake Store API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched products:", data); // 👀 Debugging
        setAllProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Handle filtering + sorting
  useEffect(() => {
    let currentProducts = [...allProducts];

    // 1. Search filter
    if (searchTerm) {
      currentProducts = currentProducts.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Category filter
    if (selectedCategory) {
      currentProducts = currentProducts.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 3. Sorting
    if (selectedSort) {
      currentProducts.sort((a, b) => {
        if (selectedSort === 'price-asc') return a.price - b.price;
        if (selectedSort === 'price-desc') return b.price - a.price;
        if (selectedSort === 'name-asc') return a.title.localeCompare(b.title);
        return 0;
      });
    }

    setFilteredProducts(currentProducts);
  }, [searchTerm, selectedCategory, selectedSort, allProducts]);

  // Extract categories from API products
  const categories = [...new Set(allProducts.map((p) => p.category))];

  return (
    <div className="main-content-page search-page-container">
      <h1 className="page-title">Search Products</h1>
      <p className="page-description">Find exactly what you're looking for!</p>

      {/* Search + Filters */}
      <div className="search-controls-wrapper">
        {/* Search input */}
        <div className="search-bar-and-input">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input-page"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="search-filters-page">
          {/* Category filter */}
          <div className="search-filter-item-page">
            <i className="bi bi-grid-fill filter-icon-page"></i>
            <select
              className="filter-select-page"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort filter */}
          <div className="search-filter-item-page">
            <i className="bi bi-sort-alpha-down filter-icon-page"></i>
            <select
              className="filter-select-page"
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
            >
              <option value="">Default Sort</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Results */}
      <div className="search-results-area product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products-message">
            No products found matching your criteria.
          </p>
        )}
      </div>
    </div>
  );
};
