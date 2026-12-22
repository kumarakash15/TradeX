
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BACKEND_URL = (
  process.env.REACT_APP_BACKEND_URL || ""
).replace(/\/+$/, "");

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!BACKEND_URL) {
      setMessage("Backend URL is not configured.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || `Login failed (${response.status})`
        );
      }

      // Verify that the browser received and can use the session.
      const sessionResponse = await fetch(`${BACKEND_URL}/auth/me`, {
        method: "GET",
        credentials: "include",
      });

      const sessionData = await sessionResponse.json().catch(() => ({}));

      if (!sessionResponse.ok || !sessionData.authenticated) {
        throw new Error(
          "Login response received, but the session was not saved. Please try again."
        );
      }

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        error.message === "Failed to fetch"
          ? "Cannot connect to the server. Please try again in a moment."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center align-items-center py-5">
        <div className="col-lg-5 col-md-7">
          <div className="card border-0 shadow-sm p-4 p-md-5">
            <div className="text-center mb-4">
              <h2 className="fw-normal">Welcome back</h2>
              <p className="text-secondary">
                Login to your Trade X account
              </p>
            </div>

            {message && (
              <div className="alert alert-danger" role="alert">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  className="form-control form-control-lg"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>

                <div className="input-group input-group-lg">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="input-group-text bg-white"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <i
                      className={
                        showPassword
                          ? "fa-solid fa-eye-slash"
                          : "fa-solid fa-eye"
                      }
                    ></i>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <hr className="my-4" />

            <p className="text-center mb-0">
              Don't have an account?{" "}
              <Link to="/signup">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;