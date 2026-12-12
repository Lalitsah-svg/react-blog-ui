
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const AuthContext = createContext(null);

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [authLoading, setAuthLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      if (!token) {
        if (active) setAuthLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE}/api/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Session expired");
        }

        if (active) {
          setUser(result.data);
          localStorage.setItem(
            "user",
            JSON.stringify(result.data)
          );
          localStorage.setItem("role", result.data.role);
        }
      } catch {
        if (active) logout();
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, [token]);

  const login = (loginToken, loginUser) => {
    localStorage.setItem("token", loginToken);
    localStorage.setItem("user", JSON.stringify(loginUser));
    localStorage.setItem("role", loginUser.role);

    setToken(loginToken);
    setUser(loginUser);
  };

  const value = {
    token,
    user,
    isAuthenticated: Boolean(token && user),
    isAdmin: user?.role === "admin",
    authLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
