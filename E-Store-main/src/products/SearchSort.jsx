
import React from 'react';

export default function SearchSort({ categories, query, setQuery, sortBy, setSortBy, filterCategory, setFilterCategory }) {
  return (
    <div className="search-row">
      <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." />
      <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="">Sort</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="stock-desc">Stock: High to Low</option>
      </select>
    </div>
  );
}
