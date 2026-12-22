
import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div>
      <div className="container pb-5 border-bottom">
        <div className="text-center mt-5">
          <h1>Trade X Products</h1>

          <h3 className="text-muted mt-3">
            Sleek, modern, and intuitive trading platforms
          </h3>

          <p className="text-muted mt-3">
            Check out our{" "}
            <Link to="/products" className="text-decoration-none">
              investment offerings{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;