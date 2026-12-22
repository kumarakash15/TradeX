
import React, { useEffect, useState } from "react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [transactionType, setTransactionType] = useState("DEPOSIT");
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch user's funds
  const fetchFunds = async () => {
    try {
      setError("");

      const response = await axios.get(`${BACKEND_URL}/funds`, {
        withCredentials: true,
      });

      setFunds(response.data);
    } catch (err) {
      console.error("Error fetching funds:", err);

      setError(
        err.response?.data?.message || "Unable to fetch funds."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  // Open deposit / withdrawal form
  const openTransactionModal = (type) => {
    setTransactionType(type);
    setAmount("");
    setMessage("");
    setShowModal(true);
  };

  // Add or withdraw funds
  const handleTransaction = async (e) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setMessage("Please enter a valid amount.");
      return;
    }

    if (numericAmount > 10000000) {
      setMessage("Maximum transaction amount is ₹1 crore.");
      return;
    }

    if (
      transactionType === "WITHDRAWAL" &&
      numericAmount > Number(funds?.availableBalance || 0)
    ) {
      setMessage("Insufficient available balance.");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const endpoint =
        transactionType === "DEPOSIT"
          ? "/funds/deposit"
          : "/funds/withdraw";

      const response = await axios.post(
        `${BACKEND_URL}${endpoint}`,
        { amount: numericAmount },
        { withCredentials: true }
      );

      setFunds(response.data.funds);

      setShowModal(false);
      setAmount("");
      setMessage("");
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Transaction failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mt-2">Loading funds...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container-fluid p-3">
        <div className="alert alert-danger">{error}</div>

        <button
          className="btn btn-primary"
          onClick={fetchFunds}
        >
          Retry
        </button>
      </div>
    );
  }

  const availableBalance = Number(funds?.availableBalance || 0);
  const usedMargin = Number(funds?.usedMargin || 0);
  const openingBalance = Number(funds?.openingBalance || 0);
  const totalDeposits = Number(funds?.totalDeposits || 0);
  const totalWithdrawals = Number(funds?.totalWithdrawals || 0);

  const totalCollateral = 0;
  const totalBalance = availableBalance + usedMargin;

  return (
    <div className="container-fluid px-2 px-md-3 py-3">

      {/* Page Heading */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Funds</h3>
          <p className="text-muted mb-0">
            Manage your trading account balance.
          </p>
        </div>

        <span className="badge bg-light text-dark border p-2">
          Account Overview
        </span>
      </div>

      {/* Deposit / Withdraw Banner */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3 p-md-4">
          <div className="row align-items-center g-3">

            <div className="col-12 col-lg-7">
              <h5 className="fw-bold mb-2">
                Manage Your Funds
              </h5>

              <p className="text-muted mb-0">
                Add demo funds or withdraw from your available balance.
              </p>
            </div>

            <div className="col-12 col-lg-5">
              <div className="d-flex flex-wrap gap-2 justify-content-lg-end">

                <button
                  className="btn btn-success px-4"
                  onClick={() => openTransactionModal("DEPOSIT")}
                >
                  <i className="fa fa-plus me-2"></i>
                  Add Funds
                </button>

                <button
                  className="btn btn-outline-primary px-4"
                  onClick={() => openTransactionModal("WITHDRAWAL")}
                  disabled={availableBalance <= 0}
                >
                  <i className="fa fa-arrow-up me-2"></i>
                  Withdraw
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Available Balance</p>
              <h4 className="fw-bold text-success mb-0">
                {formatCurrency(availableBalance)}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Used Margin</p>
              <h4 className="fw-bold mb-0">
                {formatCurrency(usedMargin)}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <p className="text-muted mb-2">Total Balance</p>
              <h4 className="fw-bold mb-0">
                {formatCurrency(totalBalance)}
              </h4>
            </div>
          </div>
        </div>

      </div>

      {/* Equity Details */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-3 p-md-4">

          <h5 className="fw-bold mb-4">Equity Details</h5>

          <div className="row g-3">

            <div className="col-12 col-md-6">
              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Available margin</span>
                <strong className="text-success">
                  {formatCurrency(availableBalance)}
                </strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Used margin</span>
                <strong>{formatCurrency(usedMargin)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Available cash</span>
                <strong>{formatCurrency(availableBalance)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Opening balance</span>
                <strong>{formatCurrency(openingBalance)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Total deposits</span>
                <strong className="text-success">
                  {formatCurrency(totalDeposits)}
                </strong>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Total withdrawals</span>
                <strong className="text-danger">
                  {formatCurrency(totalWithdrawals)}
                </strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">SPAN</span>
                <strong>{formatCurrency(0)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Delivery margin</span>
                <strong>{formatCurrency(0)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Exposure</span>
                <strong>{formatCurrency(0)}</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3 gap-2">
                <span className="text-muted">Total collateral</span>
                <strong>{formatCurrency(totalCollateral)}</strong>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-2 p-md-3">

          <h5 className="fw-bold mb-3">Transaction History</h5>

          {funds?.transactions?.length > 0 ? (

            <div className="table-responsive">

              <table className="table table-hover table-striped align-middle text-nowrap mb-0">

                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Transaction</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {[...funds.transactions].reverse().map((transaction, index) => (
                    <tr key={transaction._id || index}>
                      <td>{index + 1}</td>

                      <td>
                        <span
                          className={`badge ${
                            transaction.type === "DEPOSIT"
                              ? "bg-success"
                              : "bg-danger"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>

                      <td className="fw-semibold">
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td>{transaction.description}</td>

                      <td>
                        {new Date(transaction.date).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

          ) : (
            <div className="text-center py-4">
              <p className="text-muted mb-0">
                No transactions available.
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Add / Withdraw Modal */}
      {showModal && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
              <div className="modal-content border-0 shadow">

                <div className="modal-header">
                  <h5 className="modal-title fw-bold">
                    {transactionType === "DEPOSIT"
                      ? "Add Funds"
                      : "Withdraw Funds"}
                  </h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                    disabled={submitting}
                    aria-label="Close"
                  ></button>
                </div>

                <form onSubmit={handleTransaction}>

                  <div className="modal-body">

                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        Enter Amount (₹)
                      </label>

                      <input
                        type="number"
                        className="form-control form-control-lg"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0.01"
                        max="10000000"
                        step="0.01"
                        required
                        autoFocus
                      />
                    </div>

                    <div className="alert alert-light border">
                      <div className="d-flex justify-content-between gap-2">
                        <span className="text-muted">
                          Available balance
                        </span>

                        <strong>
                          {formatCurrency(availableBalance)}
                        </strong>
                      </div>

                      {transactionType === "WITHDRAWAL" && (
                        <small className="text-muted">
                          You cannot withdraw more than your available balance.
                        </small>
                      )}
                    </div>

                    {message && (
                      <div className="alert alert-danger py-2">
                        {message}
                      </div>
                    )}

                    <small className="text-muted">
                      Demo wallet transaction. No real payment or bank transfer is made.
                    </small>

                  </div>

                  <div className="modal-footer">

                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() => setShowModal(false)}
                      disabled={submitting}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className={`btn ${
                        transactionType === "DEPOSIT"
                          ? "btn-success"
                          : "btn-primary"
                      }`}
                      disabled={submitting || !amount || Number(amount) <= 0}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Processing...
                        </>
                      ) : transactionType === "DEPOSIT" ? (
                        "Add Funds"
                      ) : (
                        "Withdraw"
                      )}
                    </button>

                  </div>

                </form>

              </div>
            </div>
          </div>

          <div
            className="modal-backdrop fade show"
            onClick={() => {
              if (!submitting) setShowModal(false);
            }}
          ></div>
        </>
      )}

    </div>
  );
};

export default Funds;