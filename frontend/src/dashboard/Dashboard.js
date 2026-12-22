import React from "react";
import { Routes, Route } from "react-router-dom";

import Funds from "../dashboard/Funds";
import Holdings from "../dashboard/Holdings";
import Orders from "../dashboard/Orders";
import Positions from "../dashboard/Positions";
import Summary from "../dashboard/Summary";
import WatchList from "../dashboard/WatchList";

import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  return (
    <GeneralContextProvider>
      <div className="container-fluid px-2 px-md-3 py-3">
        <div className="row g-3">
          {/* Watchlist */}
          <div className="col-12 col-lg-4 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-2 p-md-3">
                <WatchList />
              </div>
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="col-12 col-lg-8 col-xl-9">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-2 p-md-4">
                <Routes>
                  <Route index element={<Summary />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="holdings" element={<Holdings />} />
                  <Route path="positions" element={<Positions />} />
                  <Route path="funds" element={<Funds />} />
                </Routes>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;
