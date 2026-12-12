
import React from "react";
import { NavLink } from "react-router-dom";
import { Collapse } from "bootstrap";

function Navbar() {

  const closeNavbar = () => {
    const navbar = document.getElementById("navbarSupportedContent");

    if (navbar && navbar.classList.contains("show")) {
      const bsCollapse = Collapse.getOrCreateInstance(navbar);
      bsCollapse.hide();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand" to="/" onClick={closeNavbar}>
          <img
            src="media/images/logo.svg"
            alt="logo"
            style={{ width: "150px" }}
          />
        </NavLink>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link" to="/signup" onClick={closeNavbar}>
                Signup
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={closeNavbar}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/product" onClick={closeNavbar}>
                Product
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/pricing" onClick={closeNavbar}>
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/support" onClick={closeNavbar}>
                Support
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;