
import React, { useEffect, useMemo, useState } from "react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../products/ProductCard";
import SearchSort from "../products/SearchSort";
import "../App.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  
  useEffect(() => {
    getProducts().then(setProducts);
    getCategories().then(setCategories);
  }, []);

  
  const filtered = useMemo(() => {
    let list = [...products];
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    if (filterCategory)
      list = list.filter(
        (p) => String(p.categoryId) === String(filterCategory)
      );
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "stock-desc") list.sort((a, b) => b.stock - a.stock);
    return list;
  }, [products, query, sortBy, filterCategory]);

  const addToWishlist = (product) => {
    const alreadyAdded = wishlist.some((item) => item.id === product.id);
    if (alreadyAdded) {
      alert("This product is already in your wishlist!");
      return;
    }

    const updatedWishlist = [...wishlist, product];
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    alert(`${product.title} added to wishlist!`);
  };

  return (
    <div className="container">
      <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>Products</h2>
      <SearchSort
        categories={categories}
        query={query}
        setQuery={setQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

      <div className="grid cols-3" style={{ marginTop: 12 }}>
        {filtered.map((p) => (
          <div key={p.id} className="product-card">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
