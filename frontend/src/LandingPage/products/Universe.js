
import React from "react";

function Universe() {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h1>The Trade X Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further
          with our partner platforms
        </p>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 text-center">

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/zerodhaFundhouse.png"
              className="img-fluid mb-3"
              alt="Trade X Fund House"
            />
            <p className="text-muted">
              Our asset management venture that is creating
              simple and transparent index funds to help
              you save for your goals.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/streakLogo.png"
              className="img-fluid mb-3"
              alt="Streak Logo"
            />
            <p className="text-muted">
              Systematic trading platform that allows you
              to create and backtest strategies without coding.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/sensibullLogo.svg"
              className="img-fluid mb-3"
              alt="Sensibull Logo"
            />
            <p className="text-muted">
              Options trading platform that lets you create
              strategies, analyze positions, and examine
              data points like open interest, FII/DII, and more.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/smallcaseLogo.png"
              className="img-fluid mb-3"
              alt="Smallcase Logo"
            />
            <p className="text-muted">
              Thematic investing platform that helps you
              invest in diversified baskets of stocks or ETFs.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/tijori.svg"
              className="img-fluid mb-3"
              alt="Tijori Logo"
            />
            <p className="text-muted">
              Investment research platform that offers
              detailed insights on stocks, sectors,
              supply chains, and more.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="p-3 h-100">
            <img
              src="media/images/dittoLogo.png"
              className="img-fluid mb-3"
              alt="Ditto Logo"
            />
            <p className="text-muted">
              Personalized advice on life and health insurance.
              No spam and no mis-selling.
            </p>
          </div>
        </div>
        <button type="button" style={{width:"50%",margin:"0 auto"}} className='p-2 btn btn-primary mt-5'>Sign up for free</button>
      </div>
    </div>
  );
}

export default Universe;