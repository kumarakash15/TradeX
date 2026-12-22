
import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container mb-5 mt-5">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="mb-3 fs-2">Unbeatable pricing</h1>

          <p>
            We pioneered the concept of discount broking and price
            transparency in India. Flat fees and no hidden charges.
          </p>

          <Link
            to="/pricing"
            className="text-decoration-none"
          >
            See pricing <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

        <div className="col-lg-6 mt-5">
          <div className="row text-center">
            <div className="col">
              <img
                src="media/images/pricing0.svg"
                alt="Zero account opening charges"
                className="img-fluid"
                style={{ width: "60%" }}
              />
              <p>Free account <br />opening</p>
            </div>

            <div className="col">
              <img
                src="media/images/pricing0.svg"
                alt="Zero equity delivery charges"
                className="img-fluid"
                style={{ width: "60%" }}
              />
              <p>
                Free equity delivery <br />
                and direct mutual funds
              </p>
            </div>

            <div className="col">
              <img
                src="media/images/pricing20.svg"
                alt="Twenty rupee brokerage charges"
                className="img-fluid"
                style={{ width: "60%" }}
              />
              <p>Intraday and<br />F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;