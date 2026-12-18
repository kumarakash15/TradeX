import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import "./index.css";

import Navbar from "./LandingPage/Navbar";
import Footer from "./LandingPage/Footer";

import HomePage from "./LandingPage/home/HomePage";
import Signup from "./LandingPage/signup/Signup";
import Login from "./LandingPage/login/Login";
import About from "./LandingPage/about/AboutPage";
import Product from "./LandingPage/products/ProductsPage";
import Pricing from "./LandingPage/pricing/PricePage";
import Support from "./LandingPage/support/SupportPage";
import NotFound from "./LandingPage/NotFound";

import ProtectedDashboard from "./dashboard/ProtectedDashboard";

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <BrowserRouter>
    <Routes>
      {/* Public pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Dashboard - without public Navbar and Footer */}
      <Route
        path="/dashboard/*"
        element={<ProtectedDashboard />}
      />
    </Routes>
  </BrowserRouter>
);