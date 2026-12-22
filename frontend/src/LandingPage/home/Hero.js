
import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container mb-5">
      <div className="row text-center">
        <img
          src="media/images/homeHero.png"
          alt="Trade X online stock trading platform"
          className="img-fluid mb-5"
        />

        <h1 className="mb-3">Invest in everything</h1>

        <p className="mb-3 fs-4">
          Online platform to invest in stocks, IPOs, derivatives,
          mutual funds, ETFs, bonds, and more.
        </p>

        <Link
          to="/signup"
          className="p-2 btn btn-primary mx-auto"
          style={{ width: "50%" }}
        >
          Sign up for free
        </Link>
      </div>
    </div>
  );
}

export default Hero;