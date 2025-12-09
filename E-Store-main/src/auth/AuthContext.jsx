import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider} from '../firebaseConfig';
import { signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const un = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => un();
  }, []);


   const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const u = result.user;
      const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
      const resp = await fetch(`${API_BASE}/users?email=${u.email}`);
      const data = await resp.json();

      if (data.length === 0) {
        
        const newUser = { email: u.email, uid: u.uid, role: "user", addresses: [] };
        await fetch(`${API_BASE}/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        });
        setUser(newUser);
      } else {
        setUser(data[0]);
      }
    } catch (err) {
      console.error("Google Sign-in error:", err);
    }
  };


  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
