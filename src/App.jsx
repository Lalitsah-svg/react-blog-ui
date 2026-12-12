
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { useAuth } from "./context/AuthContext";

import "./App.css";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

function AdminPage() {
  const { token, isAuthenticated, isAdmin, authLoading } = useAuth();

  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      if (!token || !isAuthenticated || !isAdmin) {
        if (active) {
          setVerified(false);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/api/auth/admin`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (active) {
          setVerified(response.ok);
        }
      } catch {
        if (active) setVerified(false);
      } finally {
        if (active) setLoading(false);
      }
    };

    if (!authLoading) verifyAdmin();

    return () => {
      active = false;
    };
  }, [token, isAuthenticated, isAdmin, authLoading]);

  if (authLoading || loading) {
    return (
      <main className="page-section">
        <div className="container">
          <p>Verifying admin access...</p>
        </div>
      </main>
    );
  }

  if (!verified) {
    return (
      <main className="page-section">
        <div className="container">
          <h1>Access Denied</h1>
          <p>You do not have permission to access the admin page.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-section">
      <div className="container">
        <h1>Admin Dashboard</h1>
        <p>Welcome, Admin.</p>

        <div className="admin-card">
          <h2>Admin Access</h2>
          <p>
            Your admin permissions have been verified by the server.
          </p>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
