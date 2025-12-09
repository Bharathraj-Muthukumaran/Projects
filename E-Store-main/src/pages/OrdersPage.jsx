import React, { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { fetchOrdersByUser } from '../services/api';

export default function OrdersPage(){
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(()=>{
    if(!user) return;
    fetchOrdersByUser(user.uid).then(setOrders);
  },[user]);

  useEffect(() => {
  const loadOrders = async () => {
    const data = await fetchOrdersByUser(user.uid);
    setOrders(data);
  };
  loadOrders();
}, [user]);


  return (
    <div className="container">
      <h2 style={{ fontSize: '20px', marginBottom: 12 }}>Order History</h2>
      {orders.length===0 ? <p>No orders yet.</p> : (
        <ul>
          {orders.map(o=> (
            <li key={o.id} className="order" style={{ marginBottom: '12px', padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}>
              <div>Order #{o.id} — {new Date(o.createdAt).toLocaleString()}</div>
              <div>Status: {o.status}</div>
              <div>Items:
                <ul>
                  {o.items.map(it=> <li key={it.id}>{it.title} x {it.qty}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
