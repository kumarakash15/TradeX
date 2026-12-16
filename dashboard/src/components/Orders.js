import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("http://localhost:3002/allOrder", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="container text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">My Orders</h2>
        <Link to="/" className="btn btn-primary">
          + Place New Order
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="text-center bg-light rounded shadow-sm">
          <h4 className="text-secondary">No Orders Found!</h4>
          <p className="text-muted">You haven't placed any orders yet.</p>
          <Link to="/" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total Price</th>
              <th>Payment Mode</th>
            </tr>

            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{order.name}</td>
                  <td>{order.qty}</td>
                  <td>₹{order.price}</td>
                  <td className="fw-bold text-success">
                    ₹{order.qty * order.price}
                  </td>
                  <td>
                    <span className="badge bg-success">{order.mode}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="text-muted mt-3">
        Total Orders: <strong>{orders.length}</strong>
      </div>
    </div>
  );
};

export default Orders;
