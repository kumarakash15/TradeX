import React, { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;

const ProtectedDashboard = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/auth/me`, {
          method: "GET",
          credentials: "include",
        });

        if (response.ok) {
          setAuthenticated(true);
        } else {
          window.location.replace(`${FRONTEND_URL}/login`);
        }
      } catch (error) {
        console.error("Authentication error:", error);
        window.location.replace(`${FRONTEND_URL}/login`);
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
        <h4>Checking authentication...</h4>
      </div>
    );
  }

  return authenticated ? (
    <>
      <TopBar />
      <Dashboard />
    </>
  ) : null;
};

export default ProtectedDashboard;