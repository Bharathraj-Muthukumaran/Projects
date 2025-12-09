
import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import "../App.css";

export default function Dashboard() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [label, setLabel] = useState("");
  const [addr, setAddr] = useState("");

  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

 
  useEffect(() => {
    if (!user) return;

    
    fetch(`${API_BASE}/users?email=${user.email}`)
      .then((r) => r.json())
      .then((data) => {
        const u = data[0];
        if (u) setAddresses(u.addresses || []);
      });

    
    fetch(`${API_BASE}/orders?userEmail=${user.email}`)
      .then((r) => r.json())
      .then(setOrders);

    
    fetch(`${API_BASE}/wishlist?userEmail=${user.email}`)
      .then((r) => r.json())
      .then(setWishlist);
  }, [user]);

  const addAddress = async () => {
    if (!label || !addr) return alert("Please fill both fields");

    const resp = await fetch(`${API_BASE}/users?email=${user.email}`).then((r) => r.json());
    const u = resp[0];

    if (!u) {
      const newUser = {
        email: user.email,
        uid: user.uid,
        addresses: [{ id: Date.now(), label, address: addr }],
        role: "user",
      };
      await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      setAddresses(newUser.addresses);
    } else {
      const newAdd = { id: Date.now(), label, address: addr };
      const updated = { ...u, addresses: [...(u.addresses || []), newAdd] };
      await fetch(`${API_BASE}/users/${u.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      setAddresses(updated.addresses);
    }

    setLabel("");
    setAddr("");
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user?.email || "User"}</h2>

      <div className="dashboard-grid">
        
        <div className="dashboard-card">
          <h3>Profile</h3>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> User</p>
        </div>

        
        <div className="dashboard-card">
          <h3>My Orders</h3>
          {orders.length === 0 ? (
            <p>No orders placed yet.</p>
          ) : (
            <ul className="order-list">
              {orders.map((o) => (
                <li key={o.id}>
                  <span className="order-item">{o.title}</span> –{" "}
                </li>
              ))}
            </ul>
          )}
        </div>

      
        
        <div className="dashboard-card">
          <h3>My Addresses</h3>
          <ul className="address-list">
            {addresses.length === 0 ? (
              <p>No addresses added yet.</p>
            ) : (
              addresses.map((a) => (
                <li key={a.id}>
                  <span className="address-label">{a.label}</span>{" "}
                  <span className="address-text">{a.address}</span>
                </li>
              ))
            )}
          </ul>

          <div className="address-form">
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Label (Home, Work)"
            />
            <input
              value={addr}
              onChange={(e) => setAddr(e.target.value)}
              placeholder="Address"
            />
            <button onClick={addAddress} className="btn primary">
              Add Address
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
