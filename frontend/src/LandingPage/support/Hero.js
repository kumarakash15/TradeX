
import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="bg-primary text-white py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-7">
            <h2 className="fw-semibold mb-4">
              Support Portal
            </h2>

            <div className="input-group input-group-lg mb-4">
              <input
                type="text"
                className="form-control"
                placeholder="Eg: How do I activate F&O..."
                aria-label="Search support topics"
              />

              <button
                type="button"
                className="btn btn-light text-primary"
              >
                <i className="bi bi-search"></i> Search
              </button>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/support" className="text-white text-decoration-none">
                Track account opening
              </Link>

              <Link to="/support" className="text-white text-decoration-none">
                Track segment activation
              </Link>

              <Link to="/support" className="text-white text-decoration-none">
                Intraday margins
              </Link>
            </div>
          </div>

          <div className="col-md-5 mt-4 mt-md-0 text-md-end">
            <h5 className="fw-semibold">
              Featured
            </h5>

            <Link
              to="/support"
              className="text-white d-block mb-2 text-decoration-none"
            >
              1. Latest updates and announcements
            </Link>

            <Link
              to="/support"
              className="text-white d-block mb-2 text-decoration-none"
            >
              2. Important information for investors
            </Link>

            <Link
              to="/support"
              className="text-white d-block text-decoration-none"
            >
              3. Trading and account related updates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;