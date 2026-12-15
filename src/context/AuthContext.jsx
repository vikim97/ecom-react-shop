import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_USERS } from '../data/products';
import { storage } from '../lib/storage';
import { setSessionAttributes } from '../lib/truetest';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get('ecom_user', null));

  useEffect(() => {
    storage.set('ecom_user', user);
    // Tag every TrueTest session with the role, so maps can be filtered by userRole.
    setSessionAttributes({ userRole: user ? user.role : 'guest' });
  }, [user]);

  const login = (email, password) => {
    const found = DEMO_USERS[email.trim().toLowerCase()];
    if (!found || found.password !== password) return false;
    setUser({ email: email.trim().toLowerCase(), role: found.role });
    return true;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
