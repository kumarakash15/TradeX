
import React from "react";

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
              />
              <button className="btn btn-light text-primary">
                <i className="bi bi-search"></i> Search
              </button>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <a href="#" className="text-white" style={{textDecoration:"none"}}>
                Track account opening
              </a>
              <a href="#" className="text-white" style={{textDecoration:"none"}}>
                Track segment activation
              </a>
              <a href="#" className="text-white" style={{textDecoration:"none"}}>
                Intraday margins
              </a>
            </div>
          </div>

          <div className="col-md-5 mt-4 mt-md-0 text-md-end">
            <h5 className="fw-semibold">
              Featured
            </h5>
            <a href="#" className="text-white d-block mb-2" style={{textDecoration:"none"}}>
              1. Latest updates and announcements
            </a>
            <a href="#" className="text-white d-block mb-2" style={{textDecoration:"none"}}>
              2. Important information for investors
            </a>
            <a href="#" className="text-white d-block" style={{textDecoration:"none"}}>
              3. Trading and account related updates
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;