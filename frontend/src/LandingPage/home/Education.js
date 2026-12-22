
import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-lg-6 text-center">
          <img
            src="media/images/education.svg"
            alt="Online stock market education and learning"
            className="img-fluid"
            style={{ width: "70%" }}
          />
        </div>

        <div className="col-lg-6 mt-5">
          <h1 className="mb-3 fs-2">
            Free and open market education
          </h1>

          <p className="mt-5">
            Varsity, the largest online stock market education book in the
            world covering everything from the basics to advanced trading.
          </p>

          <a
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            Varsity <i className="fa-solid fa-arrow-right"></i>
          </a>

          <p className="mt-5">
            TradingQ&A, the most active trading and investment community
            in India for all your market-related queries.
          </p>

          <a
            href="https://tradingqna.com/"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            TradingQ&A <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;