import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("smartwaste_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
    // Default logged in demo admin user
    return { username: "admin", role: "Admin" };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("smartwaste_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("smartwaste_user");
    }
  }, [user]);

  const login = (role, username, password) => {
    const newUser = { username: username || "User", role: role || "Admin" };
    setUser(newUser);
  };

  const register = (role, username, password, name, email) => {
    const newUser = { username: username || "User", role: role || "Admin", name, email };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
