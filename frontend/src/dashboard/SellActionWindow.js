
import React, { useState } from "react";
import axios from "axios";

import { GeneralContext } from "./GeneralContext";

const SellActionWindow = ({ uid }) => {

  const GeneralContextData = React.useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const totalPrice = stockQuantity * stockPrice;

  const handleSellClick = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (stockQuantity <= 0 || stockPrice <= 0) {
      setError("Quantity and price must be greater than zero.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3002/newOrder",
        {
          name: uid,
          qty: Number(stockQuantity),
          price: Number(stockPrice),
          mode: "SELL",
        },
        {
          withCredentials: true,
        }
      );

      setSuccess(response.data.message || "Sell order placed successfully!");

      setStockQuantity(1);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to place sell order. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-3">

      <div className="card border-0 shadow-sm">

        {/* Header */}
        <div className="card-header bg-danger text-white py-3">
          <h5 className="mb-0">
            <i className="bi bi-graph-down-arrow me-2"></i>
            Sell Stock
          </h5>
        </div>

        <div className="card-body p-4">

          <form onSubmit={handleSellClick}>

            {/* Stock Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Stock Name
              </label>

              <input
                type="text"
                className="form-control form-control-lg bg-light"
                value={uid || ""}
                readOnly
              />
            </div>

            {/* Stock Price */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Selling Price (₹)
              </label>

              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Enter stock price"
                value={stockPrice}
                onChange={(e) =>
                  setStockPrice(Number(e.target.value))
                }
                min="0.01"
                step="0.01"
                required
              />
            </div>

            {/* Quantity */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Quantity
              </label>

              <input
                type="number"
                className="form-control form-control-lg"
                value={stockQuantity}
                onChange={(e) =>
                  setStockQuantity(Number(e.target.value))
                }
                min="1"
                step="1"
                required
              />
            </div>

            {/* Total Amount */}
            <div className="bg-light rounded p-3 mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-secondary">
                  Total Selling Amount
                </span>

                <h4 className="text-danger mb-0">
                  ₹{totalPrice.toFixed(2)}
                </h4>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="alert alert-success" role="alert">
                {success}
              </div>
            )}

            {/* Sell Button */}
            <button
              type="submit"
              className="btn btn-danger btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Processing...
                </>
              ) : (
                "Sell Stock"
              )}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default SellActionWindow;