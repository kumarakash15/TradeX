
import React, { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  // Fetch positions from MongoDB
  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/allPositions`,
          {
            withCredentials: true,
          }
        );

        setAllPositions(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        console.error("Error fetching positions:", err);

        setError(
          err.response?.data?.message ||
          "Unable to fetch positions."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, [BACKEND_URL]);

  // Search positions
  const filteredPositions = allPositions.filter((stock) => {
    const search = searchTerm.toLowerCase();

    return (
      stock.name?.toLowerCase().includes(search) ||
      stock.product?.toLowerCase().includes(search)
    );
  });

  // Calculate portfolio values
  const totalInvestment = allPositions.reduce(
    (total, stock) =>
      total + Number(stock.avg || 0) * Number(stock.qty || 0),
    0
  );

  const currentValue = allPositions.reduce(
    (total, stock) =>
      total + Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  const totalQuantity = allPositions.reduce(
    (total, stock) => total + Number(stock.qty || 0),
    0
  );

  const formatCurrency = (value) =>
    `₹${value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Loading State
  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mt-2">Loading positions...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="container-fluid px-3 py-4">
        <div className="alert alert-danger" role="alert">
          <h5 className="alert-heading">Unable to load positions</h5>
          <p className="mb-0">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-2 px-md-3 py-3">

      {/* Page Heading */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">
            Positions ({allPositions.length})
          </h3>
          <p className="text-muted mb-0">
            Track your current trading positions.
          </p>
        </div>

        <span className="badge bg-light text-dark border p-2">
          Portfolio Overview
        </span>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Total Positions</p>
              <h4 className="fw-bold mb-0">
                {allPositions.length}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Total Quantity</p>
              <h4 className="fw-bold mb-0">
                {totalQuantity}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Current Value</p>
              <h4 className="fw-bold mb-0">
                {formatCurrency(currentValue)}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Profit & Loss</p>

              <h4
                className={`fw-bold mb-1 ${
                  profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {formatCurrency(profitLoss)}
              </h4>

              <small
                className={
                  profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                }
              >
                {profitPercentage.toFixed(2)}%
              </small>
            </div>
          </div>
        </div>

      </div>

      {/* Investment Summary */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Total Investment</p>
              <h5 className="fw-bold mb-0">
                {formatCurrency(totalInvestment)}
              </h5>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Current Market Value</p>
              <h5 className="fw-bold mb-0">
                {formatCurrency(currentValue)}
              </h5>
            </div>
          </div>
        </div>

      </div>

      {/* Positions Table */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-2 p-md-3">

          {/* Table Header */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">

            <h5 className="fw-bold mb-0">
              All Positions
            </h5>

            <div className="w-100 w-md-auto">
              <input
                type="search"
                className="form-control"
                placeholder="Search instrument or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

          </div>

          {/* Responsive Table */}
          {filteredPositions.length > 0 ? (

            <div className="table-responsive">

              <table className="table table-hover table-striped align-middle text-nowrap mb-0">

                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Instrument</th>
                    <th>Qty.</th>
                    <th>Avg.</th>
                    <th>LTP</th>
                    <th>Investment</th>
                    <th>Cur. Value</th>
                    <th>P&L</th>
                    <th>Chg.</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPositions.map((stock, index) => {
                    const qty = Number(stock.qty || 0);
                    const avg = Number(stock.avg || 0);
                    const price = Number(stock.price || 0);

                    const investment = avg * qty;
                    const curValue = price * qty;
                    const profit = curValue - investment;
                    const isProfit = profit >= 0;

                    return (
                      <tr key={stock._id || index}>

                        <td>{index + 1}</td>

                        <td>
                          <span className="badge bg-light text-dark border">
                            {stock.product || "N/A"}
                          </span>
                        </td>

                        <td className="fw-semibold">
                          {stock.name || "N/A"}
                        </td>

                        <td>{qty}</td>

                        <td>{avg.toFixed(2)}</td>

                        <td>{price.toFixed(2)}</td>

                        <td>{investment.toFixed(2)}</td>

                        <td>{curValue.toFixed(2)}</td>

                        <td
                          className={
                            isProfit
                              ? "text-success fw-semibold"
                              : "text-danger fw-semibold"
                          }
                        >
                          {profit.toFixed(2)}
                        </td>

                        <td
                          className={
                            stock.isLoss
                              ? "text-danger"
                              : "text-success"
                          }
                        >
                          {stock.day || "N/A"}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>

            </div>

          ) : (
            <div className="text-center py-5">
              <h5 className="text-secondary">
                {searchTerm
                  ? "No matching positions found."
                  : "No Positions Found!"}
              </h5>

              <p className="text-muted mb-0">
                {searchTerm
                  ? "Try searching with another stock name."
                  : "Your current positions will appear here."}
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <div className="d-flex flex-wrap justify-content-between gap-2 mt-3">
        <p className="text-muted mb-0">
          Showing {filteredPositions.length} of {allPositions.length} positions
        </p>

        <p className="fw-semibold mb-0">
          Total P&L:{" "}
          <span className={profitLoss >= 0 ? "text-success" : "text-danger"}>
            {formatCurrency(profitLoss)}
          </span>
        </p>
      </div>

    </div>
  );
};

export default Positions;