
import { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const login = (email, password) => {
    if (email && password.length >= 6) {
      const u = { id: 1, name: email.split('@')[0], email, avatar: email[0].toUpperCase() };
      setUser(u); return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };
  const register = (name, email, password) => {
    if (name && email && password.length >= 6) {
      const u = { id: 1, name, email, avatar: name[0].toUpperCase() };
      setUser(u); return { success: true };
    }
    return { success: false, error: 'Please fill all fields correctly' };
  };
  const logout = () => setUser(null);
  const toggleWishlist = (id) => setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  return <AuthContext.Provider value={{ user, login, register, logout, wishlist, toggleWishlist }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
