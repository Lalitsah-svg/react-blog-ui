import { Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import About from "./pages/About";

import "./App.css";

function AdminPage() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "admin") {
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
            This page is available only to users with the admin role.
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
        <Route path="/admin" element={<AdminPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;