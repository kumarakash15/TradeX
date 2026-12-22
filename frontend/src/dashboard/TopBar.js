import React from "react";
import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="container-fluid bg-white border-bottom shadow-sm">

      <div className="row align-items-center">

        {/* Market Indices */}
        <div className="col-12 col-lg-3 py-2">
          <div className="d-flex justify-content-center justify-content-lg-start gap-4">

            <div className="d-flex align-items-center gap-2">
              <span className="fw-bold">NIFTY 50</span>
              <span className="text-success">100.2</span>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="fw-bold">SENSEX</span>
              <span className="text-success">100.2</span>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <div className="col-12 col-lg-9">
          <Menu />
        </div>

      </div>

    </div>
  );
};

export default TopBar;