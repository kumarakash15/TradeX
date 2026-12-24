
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const BACKEND_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:3001"
    : "https://tradex-rwli.onrender.com";

const ProtectedDashboard = () => {
  const navigate = useNavigate();

  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAuthentication = useCallback(async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/auth/me`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        setAuthenticated(false);
        navigate("/login", { replace: true });
        return;
      }

      const data = await response.json();

      if (data.authenticated) {
        setAuthenticated(true);
      } else {
        setAuthenticated(false);
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Authentication error:", error);

      setAuthenticated(false);
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    checkAuthentication();

    // Recheck authentication when browser restores this page
    const handlePageShow = (event) => {
      if (event.persisted) {
        setLoading(true);
        checkAuthentication();
      }
    };

    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [checkAuthentication]);

  if (loading) {
    return (
      <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
        <h4>Checking authentication...</h4>
      </div>
    );
  }

  if (!authenticated) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default ProtectedDashboard;