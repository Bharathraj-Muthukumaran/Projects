
import React, { useEffect, useState } from 'react';
import { useCart } from '../state/cart';
import { useAuth } from '../auth/AuthContext';
import { addOrder } from '../services/api'; 
import.meta.env.VITE_API_BASE;
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    if(!user) return;
    const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:4000";

     fetch(`${apiBase}/users?email=${user.email}`)
     .then(r=>r.json())
    .then(data=>{
      const u = data[0];
      if(u) setAddresses(u.addresses || []);
    });
  },[user]);

  const confirmOrder = async () => {
    const order = {
      userUid: user.uid,
      email: user.email,
      items,
      address: addresses.find(a=>a.id===Number(selectedAddress)) || null,
      status: 'On Process',
      createdAt: new Date().toISOString()
    };
    await addOrder(order);
    clearCart();
    alert('Order placed (simulation)');
  };

  return (
    <div className="container">
      <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Checkout</h2>
      <div style={{ marginBottom: 12 }}>
        <h3>Choose Address</h3>
        {addresses.length === 0 ? (
            <div>
              <p>No saved addresses.</p>
              <button
                onClick={() => navigate('/dashboard')} 
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#4f46e5',
                  color: 'white',
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                Add Address
              </button>
            </div>
          ) : (
          <select value={selectedAddress || ''} onChange={e=>setSelectedAddress(e.target.value)} style={{ padding:8, borderRadius:6, border:'1px solid #d1d5db' }}>
            <option value="">Select address</option>
            {addresses.map(a=> <option key={a.id} value={a.id}>{a.label} - {a.address}</option>)}
          </select>
        )}
      </div>
      <button disabled={!selectedAddress} onClick={confirmOrder} className={`btn ${selectedAddress ? 'primary' : ''}`} style={{ opacity: selectedAddress ? 1 : 0.6 }}>Confirm Order</button>
    </div>
  );
}
