import React from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  return (
    <div className="container-fluid p-0 min-vh-100">
      <TopBar />
      <Dashboard />
    </div>
  );
};

export default Home;