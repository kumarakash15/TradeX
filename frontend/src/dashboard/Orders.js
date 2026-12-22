import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const formatCurrency = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(
          `${BACKEND_URL}/allOrder`,
          { credentials: "include" }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch orders (${response.status})`);
        }

        const data = await response.json();

        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const totalBuyAmount = orders
    .filter((order) => order.mode === "BUY")
    .reduce(
      (total, order) =>
        total + Number(order.qty) * Number(order.price),
      0
    );

  const totalSellAmount = orders
    .filter((order) => order.mode === "SELL")
    .reduce(
      (total, order) =>
        total + Number(order.qty) * Number(order.price),
      0
    );

  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <div className="spinner-border text-primary" />
        <p className="text-muted mt-2">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid p-3">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-2 px-md-3 py-3">

      {/* Heading */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">My Orders</h3>
          <p className="text-muted mb-0">
            View your complete trading history.
          </p>
        </div>

        <Link to="/dashboard" className="btn btn-primary">
          <i className="fa fa-plus me-2" />
          Place New Order
        </Link>
      </div>

      {/* Summary */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-2">Total Orders</p>
              <h3 className="fw-bold mb-0">{orders.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-2">Total Buy Value</p>
              <h4 className="fw-bold text-danger mb-0">
                ₹{formatCurrency(totalBuyAmount)}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-2">Total Sell Value</p>
              <h4 className="fw-bold text-success mb-0">
                ₹{formatCurrency(totalSellAmount)}
              </h4>
            </div>
          </div>
        </div>

      </div>

      {/* Order History */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-2 p-md-3">

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h5 className="fw-bold mb-0">Order History</h5>

            <span className="badge bg-light text-dark border">
              {orders.length} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-5">
              <i className="fa fa-shopping-bag fa-3x text-secondary mb-3" />

              <h5 className="text-secondary">No Orders Found!</h5>

              <p className="text-muted">
                You haven't placed any orders yet.
              </p>

              <Link to="/dashboard" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover table-striped align-middle text-nowrap mb-0">

                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Stock</th>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order, index) => {
                    const total =
                      Number(order.qty) * Number(order.price);

                    return (
                      <tr key={order._id || index}>
                        <td>{index + 1}</td>

                        <td className="fw-semibold">
                          {order.name}
                        </td>

                        <td>
                          <span
                            className={`badge ${
                              order.mode === "BUY"
                                ? "bg-success"
                                : "bg-danger"
                            }`}
                          >
                            {order.mode}
                          </span>
                        </td>

                        <td>{order.qty}</td>

                        <td>₹{formatCurrency(order.price)}</td>

                        <td className="fw-semibold">
                          ₹{formatCurrency(total)}
                        </td>

                        <td>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleString(
                                "en-IN"
                              )
                            : "N/A"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </div>

      <div className="d-flex flex-wrap justify-content-between gap-2 mt-3">
        <span className="text-muted">
          Showing {orders.length} order(s)
        </span>

        <span className="fw-semibold">
          Buy: ₹{formatCurrency(totalBuyAmount)}
          {" | "}
          Sell: ₹{formatCurrency(totalSellAmount)}
        </span>
      </div>

    </div>
  );
};

export default Orders;