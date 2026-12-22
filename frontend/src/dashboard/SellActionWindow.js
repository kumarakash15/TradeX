import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const formatCurrency = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const SellActionWindow = ({ uid, initialPrice }) => {
  const generalContext = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice || 0);

  const [availableQuantity, setAvailableQuantity] = useState(0);

  const [checking, setChecking] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const totalPrice = Number(stockQuantity) * Number(stockPrice);

  // Check whether the user owns this stock.
  useEffect(() => {
    let active = true;

    const checkHolding = async () => {
      try {
        setChecking(true);

        const response = await axios.get(
          `${BACKEND_URL}/trade/holding/${encodeURIComponent(uid)}`,
          { withCredentials: true }
        );

        if (!active) return;

        setAvailableQuantity(response.data.holding.qty);

      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.message ||
          "You do not own this stock."
        );

      } finally {
        if (active) setChecking(false);
      }
    };

    checkHolding();

    return () => {
      active = false;
    };
  }, [uid]);

  const handleContinue = (e) => {
    e.preventDefault();

    setError("");

    if (!Number.isInteger(Number(stockQuantity)) || Number(stockQuantity) <= 0) {
      setError("Enter a valid quantity.");
      return;
    }

    if (Number(stockQuantity) > availableQuantity) {
      setError(
        `You own only ${availableQuantity} shares of ${uid}.`
      );
      return;
    }

    if (!Number.isFinite(Number(stockPrice)) || Number(stockPrice) <= 0) {
      setError("Enter a valid selling price.");
      return;
    }

    setConfirming(true);
  };

  const handleConfirmSell = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        `${BACKEND_URL}/trade/sell`,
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

      setTimeout(() => {
        generalContext.closeSellWindow();
        window.location.reload();
      }, 900);

    } catch (err) {
      setConfirming(false);

      setError(
        err.response?.data?.message ||
        "Unable to complete the sale."
      );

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
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-sm">
        <div className="modal-content border-0 shadow">

          <div className="modal-header bg-danger text-white">
            <div>
              <h5 className="modal-title fw-bold">
                Sell Stock
              </h5>
              <small>{uid}</small>
            </div>

            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={generalContext.closeSellWindow}
              aria-label="Close"
              disabled={loading}
            />
          </div>

          <div className="modal-body p-3 p-md-4">

            {checking ? (
              <div className="text-center py-4">
                <div className="spinner-border text-danger" />
                <p className="text-muted mt-2 mb-0">
                  Checking your holdings...
                </p>
              </div>
            ) : error && availableQuantity <= 0 ? (
              <div className="alert alert-danger mb-0">
                {error}
              </div>
            ) : (
              <>
                <div className="alert alert-info">
                  Available shares:{" "}
                  <strong>{availableQuantity}</strong>
                </div>

                {!confirming ? (
                  <form onSubmit={handleContinue}>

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
                        Selling Quantity
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        min="1"
                        max={availableQuantity}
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
                        Selling Price (₹)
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
                      <div className="d-flex justify-content-between">
                        <span className="text-secondary">
                          Total sale amount
                        </span>
                        <strong className="text-danger">
                          ₹{formatCurrency(totalPrice)}
                        </strong>
                      </div>
                    </div>

                    {error && (
                      <div className="alert alert-danger">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-danger w-100"
                    >
                      Continue to Confirmation
                    </button>

                  </form>
                ) : (
                  <div>
                    <div className="alert alert-warning">
                      <h6 className="fw-bold">
                        Confirm Your Sale
                      </h6>

                      Are you sure you want to sell{" "}
                      <strong>{stockQuantity}</strong> shares of{" "}
                      <strong>{uid}</strong>?

                      <hr />

                      <div className="d-flex justify-content-between">
                        <span>Total sale amount</span>
                        <strong>
                          ₹{formatCurrency(totalPrice)}
                        </strong>
                      </div>
                    </div>

                    <button
                      className="btn btn-danger w-100 mb-2"
                      onClick={handleConfirmSell}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Selling...
                        </>
                      ) : (
                        "Yes, Confirm Sell"
                      )}
                    </button>

                    <button
                      className="btn btn-outline-secondary w-100"
                      onClick={() => setConfirming(false)}
                      disabled={loading}
                    >
                      Go Back
                    </button>
                  </div>
                )}

                {success && (
                  <div className="alert alert-success mt-3 mb-0">
                    {success}
                  </div>
                )}
              </>
            )}

          </div>

          <div className="modal-footer">
            <button
              className="btn btn-light w-100"
              onClick={generalContext.closeSellWindow}
              disabled={loading}
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;