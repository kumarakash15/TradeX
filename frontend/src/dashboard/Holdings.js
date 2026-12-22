import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/allHoldings`, {
        withCredentials: true,
      })
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.error("Error fetching holdings:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [BACKEND_URL]);

  // Chart labels
  const labels = allHoldings.map((stock) => stock.name);

  // Chart data
  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Calculate total investment
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Calculate current value
  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  // Calculate profit and loss
  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mt-2">Loading holdings...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid px-2 px-md-3">

      {/* Page Heading */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-bold mb-0">
          Holdings ({allHoldings.length})
        </h3>

        <span className="badge bg-light text-dark border">
          Portfolio Overview
        </span>
      </div>

      {/* Holdings Table */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-2 p-md-3">

          <h6 className="fw-semibold mb-3">
            Your Investments
          </h6>

          <div className="table-responsive">

            <table className="table table-hover table-striped align-middle text-nowrap mb-0">

              <thead className="table-light">
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. cost</th>
                  <th>LTP</th>
                  <th>Cur. val</th>
                  <th>P&L</th>
                  <th>Net chg.</th>
                  <th>Day chg.</th>
                </tr>
              </thead>

              <tbody>

                {allHoldings.length > 0 ? (
                  allHoldings.map((stock, index) => {

                    const curValue = stock.price * stock.qty;

                    const profit =
                      curValue - stock.avg * stock.qty;

                    const isProfit = profit >= 0;

                    return (
                      <tr key={stock._id || index}>

                        <td className="fw-semibold">
                          {stock.name}
                        </td>

                        <td>{stock.qty}</td>

                        <td>{Number(stock.avg).toFixed(2)}</td>

                        <td>{Number(stock.price).toFixed(2)}</td>

                        <td>{curValue.toFixed(2)}</td>

                        <td className={isProfit ? "text-success fw-semibold" : "text-danger fw-semibold"}>
                          {profit.toFixed(2)}
                        </td>

                        <td className={isProfit ? "text-success" : "text-danger"}>
                          {stock.net}
                        </td>

                        <td className={stock.isLoss ? "text-danger" : "text-success"}>
                          {stock.day}
                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4 text-muted">
                      No holdings available.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="row g-3 mb-4">

        {/* Total Investment */}
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">

              <p className="text-muted mb-2">
                Total Investment
              </p>

              <h4 className="fw-bold mb-0">
                ₹{totalInvestment.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>

            </div>
          </div>
        </div>

        {/* Current Value */}
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">

              <p className="text-muted mb-2">
                Current Value
              </p>

              <h4 className="fw-bold mb-0">
                ₹{currentValue.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>

            </div>
          </div>
        </div>

        {/* Profit & Loss */}
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">

              <p className="text-muted mb-2">
                Profit & Loss
              </p>

              <h4 className={`fw-bold mb-0 ${profitLoss >= 0 ? "text-success" : "text-danger"}`}>
                ₹{profitLoss.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>

              <small className={profitLoss >= 0 ? "text-success" : "text-danger"}>
                {profitPercentage.toFixed(2)}%
              </small>

            </div>
          </div>
        </div>

      </div>

      {/* Holdings Chart */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-2 p-md-4">

          <h5 className="fw-bold mb-3">
            Holdings Analytics
          </h5>

          {allHoldings.length > 0 ? (
            <VerticalGraph data={data} />
          ) : (
            <p className="text-center text-muted py-4">
              No chart data available.
            </p>
          )}

        </div>

      </div>

    </div>
  );
};

export default Holdings;