import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import Dashboard from './pages/Dashboard';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import OrdersPage from './pages/OrdersPage';
import AdminPanel from './pages/AdminPanel';
import AdminRoute from './components/AdminRoute';
import { CartProvider } from './state/cart';
import { WishlistProvider } from './state/wishlist';
import LandingPage from './components/LandingPage';
import Footer from './components/Footer';
import Wishlist from './pages/Wishlist';
import './App.css';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="container mx-auto p-4">
              <Routes>
                
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
                <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/orders" element={<PrivateRoute><OrdersPage /></PrivateRoute>} />
                {/* <Route path="/admin" element={<PrivateRoute><AdminPanel /></PrivateRoute>} /> */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>}/>
              </Routes>
            </main>
          </div>
        </WishlistProvider>
      </CartProvider>
      <Footer />
    </AuthProvider>
    
  );
}
