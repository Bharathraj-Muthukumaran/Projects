
import React from 'react';
import { useCart } from '../state/cart';
import { Link, useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { items, removeFromCart } = useCart();
  const navigate = useNavigate();
  const total = items.reduce((s,i)=>s + i.price * i.qty, 0);

  return (
    <div className="container">
      <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Shop now</Link></p>
      ) : (
        <div className="card">
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {items.map(i => (
              <li key={i.id} className="list-item">
                <div>{i.title} x {i.qty}</div>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <div>₹ {i.price * i.qty}</div>
                  <button onClick={() => removeFromCart(i.id)} className="btn" style={{ color:'#ef4444', background:'transparent', padding:'4px 8px' }}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="total">Total: ₹ {total}</div>
          <button onClick={() => navigate('/checkout')} className="btn primary" style={{ marginTop: 12 }}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}
