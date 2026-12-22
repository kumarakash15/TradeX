import React from "react";

function Hero() {
  return (
    <div className="container text-center mt-5">
      <h1>Charges</h1>
      <p className="text-muted fs-4 p-3">List of all charges and taxes</p>
      <div className="row">
        <div className="col">
          <img src="media/images/pricing0.svg" alt="zero" className="img-fluid" />
          <h1 className="fs-3 text-muted">Free equity delivery</h1>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE),
            <br />
            are absolutely free — ₹ 0 brokerage.
          </p>
        </div>
        <div className="col">
          <img src="media/images/pricing20.svg" alt="zero" className="img-fluid" />
          <h1 className="fs-3 text-muted">Intraday and F&O trades</h1>
          <p className="text-muted">
            Flat ₹ 20 or 0.03% (whichever is lower) per
            <br /> executed order on intraday trades across
            <br /> equity, currency, and commodity trades. Flat
            <br /> ₹20 on all option trades.
          </p>
        </div>
        <div className="col">
          <img src="media/images/pricing0.svg" alt="Twenty" className="img-fluid" />
          <h1 className="fs-3 text-muted">Free direct MF</h1>
          <p className="text-muted">
            All direct mutual fund investments are
            <br /> absolutely free — ₹ 0 commissions & DP
            <br /> charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
