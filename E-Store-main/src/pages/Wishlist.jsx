
import React from 'react';
import { useWishlist } from '../state/wishlist';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) return <h3 style={{ padding: '20px' }}>Your wishlist is empty!</h3>;

  return (
    <div className="wishlist-container" style={{ padding: '20px' }}>
      <h2>My Wishlist</h2>
      <div className="grid cols-3" style={{ gap: '12px', marginTop: '12px' }}>
        {wishlist.map(item => (
          <div key={item.id} className="card product-card">
            <img src={item.image} alt={item.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>
            <button
              className="btn danger"
              onClick={() => removeFromWishlist(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
