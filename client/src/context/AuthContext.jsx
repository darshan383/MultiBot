
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether user is logged in
  const checkAuth = async () => {
    try {
      const { data } = await api.get("/auth/me");

      setUser(data.user);

    } catch (error) {
      setUser(null);

    } finally {
      setLoading(false);
    }
  };

  // Check authentication when app loads
  useEffect(() => {
    checkAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    const { data } = await api.post(
      "/auth/login",
      credentials
    );

    setUser(data.user);

    return data;
  };

  // Logout function
 const logout = async () => {
  await api.post("/auth/logout");
  setUser(null);
};


  const value = {
    user,
    loading,
    login,
    logout,
    checkAuth
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
