import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const CREDENTIALS = { email: 'maya@arku.edu', password: 'scholar2026' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (email === CREDENTIALS.email && password === CREDENTIALS.password) {
      setUser({ name: 'Maya Noor', initials: 'MN', email, id: 'ARK-2024-2381', year: 3 });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, credentials: CREDENTIALS }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
