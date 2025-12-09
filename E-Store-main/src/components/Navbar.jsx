
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, signInWithGoogle, logout } = useAuth();
  return (
    <nav className="navbar">
      <div className="inner">
        <Link to="/" className="brand" style={{ color: "#ffde59" }} >MiniStore</Link>
        <div className="nav-links">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          {user ? (
            <>
              <Link to="/dashboard">My Account</Link>
              <Link to="/wishlist">Wishlist</Link>
              {user.role === "admin" && <Link to="/admin">Admin Panel</Link>}
              <button onClick={logout} className="btn danger">Logout</button>
            </>
          ) : (
            <button onClick={signInWithGoogle} className="btn primary">Login with Google</button>
          )}
        </div>
      </div>
    </nav>
  );
}
