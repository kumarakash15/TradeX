
import React, { useContext, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import GeneralContext from "./GeneralContext";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const formatCurrency = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const BuyActionWindow = ({ uid, initialPrice }) => {
  const generalContext = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shortfall, setShortfall] = useState(0);
  const [success, setSuccess] = useState("");

  const totalPrice = Number(stockQuantity) * Number(stockPrice);

  const handleBuyClick = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setShortfall(0);

    if (
      !Number.isInteger(Number(stockQuantity)) ||
      Number(stockQuantity) <= 0 ||
      !Number.isFinite(Number(stockPrice)) ||
      Number(stockPrice) <= 0
    ) {
      setError("Enter a valid quantity and stock price.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${BACKEND_URL}/trade/buy`,
        {
          name: uid,
          qty: Number(stockQuantity),
          price: Number(stockPrice),
        },
        {
          withCredentials: true,
        }
      );

      setSuccess(response.data.message);

      // Close after a successful transaction.
      setTimeout(() => {
        generalContext.closeBuyWindow();
        window.location.reload();
      }, 900);

    } catch (err) {
      const data = err.response?.data;

      setError(
        data?.message || "Unable to complete purchase."
      );

      if (data?.code === "INSUFFICIENT_FUNDS") {
        setShortfall(Number(data.shortfall || 0));
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      style={{ backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-sm modal-md-dialog">
        <div className="modal-content border-0 shadow">

          <div className="modal-header bg-success text-white">
            <div>
              <h5 className="modal-title fw-bold">Buy Stock</h5>
              <small>{uid}</small>
            </div>

            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={generalContext.closeBuyWindow}
              aria-label="Close"
            />
          </div>

          <form onSubmit={handleBuyClick}>
            <div className="modal-body p-3 p-md-4">

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Stock Name
                </label>
                <input
                  className="form-control bg-light"
                  value={uid}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Quantity
                </label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  step="1"
                  value={stockQuantity}
                  onChange={(e) =>
                    setStockQuantity(e.target.value)
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Price per share (₹)
                </label>
                <input
                  type="number"
                  className="form-control"
                  min="0.01"
                  step="0.01"
                  value={stockPrice}
                  onChange={(e) =>
                    setStockPrice(e.target.value)
                  }
                  required
                />
              </div>

              <div className="bg-light rounded p-3 mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-secondary">Quantity</span>
                  <strong>{stockQuantity}</strong>
                </div>

                <div className="d-flex justify-content-between">
                  <span className="text-secondary">
                    Total amount
                  </span>
                  <h5 className="fw-bold text-success mb-0">
                    ₹{formatCurrency(totalPrice)}
                  </h5>
                </div>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                  {shortfall > 0 && (
                    <>
                      <hr />
                      <p className="mb-2">
                        Additional amount required:{" "}
                        <strong>₹{formatCurrency(shortfall)}</strong>
                      </p>

                      <Link
                        to="/dashboard/funds"
                        className="btn btn-warning btn-sm"
                        onClick={generalContext.closeBuyWindow}
                      >
                        <i className="fa fa-wallet me-2" />
                        Add Funds
                      </Link>
                    </>
                  )}
                </div>
              )}

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

            </div>

            <div className="modal-footer d-flex flex-column flex-sm-row">
              <button
                type="button"
                className="btn btn-outline-secondary w-100 w-sm-auto"
                onClick={generalContext.closeBuyWindow}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-success w-100 w-sm-auto"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Processing...
                  </>
                ) : (
                  "Confirm Buy"
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;