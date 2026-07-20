import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { email, role }
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("folio_token");
    const storedUser = localStorage.getItem("folio_user");
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("folio_token");
        localStorage.removeItem("folio_user");
      }
    }
    setReady(true);
  }, []);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    const { token, email: userEmail, role } = res.data;
    localStorage.setItem("folio_token", token);
    const userObj = { email: userEmail, role };
    localStorage.setItem("folio_user", JSON.stringify(userObj));
    setUser(userObj);
    return userObj;
  };

  const register = async (name, email, password) => {
    await registerUser({ name, email, password });
  };

  const logout = () => {
    localStorage.removeItem("folio_token");
    localStorage.removeItem("folio_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        ready,
        isAuthenticated: !!user,
        isAdmin: user?.role === "ADMIN",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
