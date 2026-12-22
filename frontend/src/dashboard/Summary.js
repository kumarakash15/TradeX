
import React, { useEffect, useState } from "react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Summary = () => {
  const [userName, setUserName] = useState("");
  const [fund, setFund] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSummaryData = async () => {
      try {
        setLoading(true);
        setError("");

        const [userResponse, fundResponse, holdingsResponse] =
          await Promise.all([
            fetch(`${BACKEND_URL}/auth/me`, {
              credentials: "include",
            }),
            fetch(`${BACKEND_URL}/funds`, {
              credentials: "include",
            }),
            fetch(`${BACKEND_URL}/allHoldings`, {
              credentials: "include",
            }),
          ]);

        if (!userResponse.ok || !fundResponse.ok || !holdingsResponse.ok) {
          throw new Error("Unable to load dashboard data. Please log in again.");
        }

        const userData = await userResponse.json();
        const fundData = await fundResponse.json();
        const holdingsData = await holdingsResponse.json();

        setUserName(userData.user?.name || userData.name || "User");

        // Supports either a direct fund object or { fund: {...} }.
        setFund(fundData.fund || fundData);

        setHoldings(
          Array.isArray(holdingsData) ? holdingsData : []
        );
      } catch (err) {
        console.error("Summary fetch error:", err);
        setError(err.message || "Unable to load summary.");
      } finally {
        setLoading(false);
      }
    };

    fetchSummaryData();
  }, []);

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const availableBalance = Number(fund?.availableBalance || 0);
  const usedMargin = Number(fund?.usedMargin || 0);
  const openingBalance = Number(fund?.openingBalance || 0);

  const totalInvestment = holdings.reduce(
    (total, stock) =>
      total + Number(stock.avg || 0) * Number(stock.qty || 0),
    0
  );

  const currentValue = holdings.reduce(
    (total, stock) =>
      total + Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  const totalQuantity = holdings.reduce(
    (total, stock) => total + Number(stock.qty || 0),
    0
  );

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mt-2 mb-0">Loading your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid px-3 py-4">
        <div className="alert alert-danger mb-0" role="alert">
          <h6 className="alert-heading">Unable to load summary</h6>
          <p className="mb-0">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-2 px-md-3 py-3">
      {/* Welcome */}
      <div className="mb-4">
        <h5 className="fw-bold mb-2">
          Hi, {userName}!
        </h5>
        <p className="text-muted small mb-2">
          Here's an overview of your trading account.
        </p>
        <hr className="text-secondary" />
      </div>

      {/* Account and Holdings Cards */}
      <div className="row g-3">
        {/* Equity */}
        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3 p-md-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="text-secondary fw-semibold mb-0">
                  Equity
                </h6>
                <span className="badge bg-primary-subtle text-primary">
                  Account Balance
                </span>
              </div>

              <div className="row align-items-center">
                <div className="col-12 col-sm-5 mb-3 mb-sm-0">
                  <h3 className="fw-bold text-dark mb-1">
                    {formatCurrency(availableBalance)}
                  </h3>
                  <p className="text-secondary small mb-0">
                    Available balance
                  </p>
                </div>

                <div className="col-12 col-sm-7">
                  <div className="d-flex justify-content-between gap-2 mb-3">
                    <span className="text-secondary small">
                      Margins used
                    </span>
                    <span className="fw-semibold text-nowrap">
                      {formatCurrency(usedMargin)}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between gap-2">
                    <span className="text-secondary small">
                      Opening balance
                    </span>
                    <span className="fw-semibold text-nowrap">
                      {formatCurrency(openingBalance)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3 p-md-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="text-secondary fw-semibold mb-0">
                  Holdings ({holdings.length})
                </h6>
                <span className="badge bg-light text-dark border">
                  {totalQuantity} shares
                </span>
              </div>

              <div className="row align-items-center">
                <div className="col-12 col-sm-5 mb-3 mb-sm-0">
                  <h3
                    className={`fw-bold mb-1 ${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    }`}
                  >
                    {formatCurrency(profitLoss)}
                  </h3>
                  <p className="text-secondary small mb-0">
                    Profit &amp; Loss
                  </p>
                  <small
                    className={
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    }
                  >
                    {profitPercentage.toFixed(2)}%
                  </small>
                </div>

                <div className="col-12 col-sm-7">
                  <div className="d-flex justify-content-between gap-2 mb-3">
                    <span className="text-secondary small">
                      Current value
                    </span>
                    <span className="fw-semibold text-nowrap">
                      {formatCurrency(currentValue)}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between gap-2">
                    <span className="text-secondary small">
                      Investment
                    </span>
                    <span className="fw-semibold text-nowrap">
                      {formatCurrency(totalInvestment)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Portfolio Details */}
      <div className="row g-3 mt-1">
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted small mb-2">Total holdings</p>
              <h5 className="fw-bold mb-0">{holdings.length}</h5>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted small mb-2">Total quantity</p>
              <h5 className="fw-bold mb-0">{totalQuantity}</h5>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted small mb-2">Current portfolio value</p>
              <h5 className="fw-bold mb-0">
                {formatCurrency(currentValue)}
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;