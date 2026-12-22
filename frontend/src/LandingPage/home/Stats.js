
import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="fs-2 mb-5">Trust with confidence</h1>

          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh
            crores of equity investments, making us India's largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>

          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push
            notifications. High quality apps that you use at your pace,
            the way you like. Our philosophies.
          </p>

          <h2 className="fs-4">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in
            30+ fintech startups offer you tailored services specific
            to your needs.
          </p>

          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better
            with your money.
          </p>
        </div>

        <div className="col-lg-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="Trading and investment products in the ecosystem"
            className="img-fluid"
            style={{ width: "90%" }}
          />

          <div className="d-flex justify-content-center flex-wrap gap-4 mt-4">
            <Link
              to="/products"
              className="text-decoration-none"
            >
              Explore our products
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>

            <Link
              to="/dashboard"
              className="text-decoration-none"
            >
              Try trading demo
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;