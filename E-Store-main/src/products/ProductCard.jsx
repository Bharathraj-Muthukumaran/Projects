
import React from 'react';
import { useCart } from '../state/cart';
import { useWishlist } from "../state/wishlist";
import { useAuth } from "../auth/AuthContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist();
  const { user } = useAuth();
  const canAdd = product.stock > 0;

  const handleAddToWishlist = () => {
    if (!user) {
      alert("Please log in to add items to your wishlist.");
      return;
    }
    const alreadyAdded = wishlist.find(p => p.id === product.id);
    if (alreadyAdded) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const isInWishlist = wishlist.some(p => p.id === product.id);

  return (
    <div className="card product-card">
      <img src={product.image} alt={product.title} />
      <div>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">₹ {product.price}</p>
        <p className="product-stock">Stock: {product.stock}</p>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <button
          onClick={() => canAdd ? addToCart(product) : null}
          disabled={!canAdd}
          className={`btn ${canAdd ? 'primary' : 'disabled'}`}
        >
          Add to Cart
        </button>

        <button
          onClick={handleAddToWishlist}
          className={`btn ${isInWishlist ? 'secondary' : 'primary'}`}
        >
          {isInWishlist ? "💖 Added" : "🤍 Add to Wishlist"}
        </button>
      </div>
    </div>
  );
}
