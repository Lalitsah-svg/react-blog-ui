import { NavLink } from "react-router";

function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdmin = token && role === "admin";

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="logo">
          <span className="logo-mark">B</span>
          <span>Briefly</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>

          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className="nav-status">
          <span className="status-dot"></span>
          {isAdmin ? "Admin mode" : "Fresh stories"}
        </div>
      </div>
    </header>
  );
}

export default Navbar;