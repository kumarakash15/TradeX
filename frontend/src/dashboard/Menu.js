import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
const BACKEND_URL = (process.env.REACT_APP_BACKEND_URL || "").replace(
  /\/+$/,
  "",
);
const Menu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("");

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_BACKEND_URL}/auth/me`,
          {
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();
        setUserName(data.user.name);
      } catch (error) {
        console.error("User fetch error:", error);
      }
    };

    fetchUser();
  }, []);

  // User initials
  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
  };

  // Navigation items
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Orders", path: "/dashboard/orders" },
    { name: "Holdings", path: "/dashboard/holdings" },
    { name: "Positions", path: "/dashboard/positions" },
    { name: "Funds", path: "/dashboard/funds" },
  ];

  // Logout
  const handleLogout = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        setIsMenuOpen(false);
        setIsProfileDropdownOpen(false);

        // Replace dashboard history with login
        navigate("/login", { replace: true });
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="navbar navbar-light navbar-expand-lg bg-white w-100">
      <div className="container-fluid px-2">
        {/* Logo */}
        <Link
          to="/dashboard"
          className="navbar-brand me-auto"
          onClick={() => setIsMenuOpen(false)}
        >
          <img src="/media/images/kiteLogo.png" alt="Kite Logo" width="45" />
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler ms-auto border-dark"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-controls="mainNavbar"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div
          id="mainNavbar"
          className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {/* Navigation Links */}
            {menuItems.map((item) => (
              <li className="nav-item" key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsProfileDropdownOpen(false);
                  }}
                  className={`nav-link px-3 ${
                    location.pathname === item.path
                      ? "active fw-bold text-primary"
                      : "text-dark"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {/* User Profile */}
            <li className="nav-item dropdown position-relative">
              <button
                type="button"
                className="btn btn-light rounded-pill d-flex align-items-center gap-2 my-2 my-lg-0"
                onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                aria-expanded={isProfileDropdownOpen}
              >
                <span className="badge bg-secondary rounded-circle p-2">
                  {getInitials(userName)}
                </span>

                <span className="text-dark">{userName || "Loading..."}</span>

                <span className="ms-1">▾</span>
              </button>

              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show position-absolute end-0 mt-2 shadow border-0"
                  style={{ zIndex: 1050 }}
                >
                  <button
                    type="button"
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Menu;
