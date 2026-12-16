
import React, { useEffect, useState } from "react";
import Home from "./Home";

const ProtectedDashboard = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(
          "http://localhost:3002/auth/me",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (response.ok) {
          setAuthenticated(true);
        } else {
          window.location.replace("http://localhost:3000/login");
        }
      } catch (error) {
        console.error("Authentication error:", error);
        window.location.replace("http://localhost:3000/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  if (loading) {
    return <h2>Checking authentication...</h2>;
  }

  return authenticated ? <Home /> : null;
};

export default ProtectedDashboard;