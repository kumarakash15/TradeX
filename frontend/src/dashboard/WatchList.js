
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Close,
} from "@mui/icons-material";

import { DoughnutChart } from "./DoughnoutChart";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// Check whether the device is mobile or desktop
const isMobileDevice = () =>
  window.matchMedia("(max-width: 767.98px)").matches;


// Line chart component
const PriceLineChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const width = 600;
  const height = 260;

  const leftPadding = 75;
  const rightPadding = 20;
  const topPadding = 25;
  const bottomPadding = 25;

  const prices = data.map((item) => item.price);

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const range = maxPrice - minPrice || 1;
  const chartHeight = height - topPadding - bottomPadding;
  const chartWidth = width - leftPadding - rightPadding;

  const points = data.map((item, index) => {
    const x =
      leftPadding +
      (index / (data.length - 1 || 1)) * chartWidth;

    const y =
      height -
      bottomPadding -
      ((item.price - minPrice) / range) * chartHeight;

    return { x, y, price: item.price };
  });

  const linePoints = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const gridLines = Array.from({ length: 5 }, (_, index) => {
    const y = topPadding + (index / 4) * chartHeight;
    const price = maxPrice - (index / 4) * range;

    return { y, price };
  });

  return (
    <div className="w-100">
      <div className="w-100" style={{ overflow: "hidden" }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          role="img"
          aria-label="Illustrative upward stock price line chart"
        >
          {gridLines.map((line, index) => (
            <g key={index}>
              <line
                x1={leftPadding}
                y1={line.y}
                x2={width - rightPadding}
                y2={line.y}
                stroke="#e9ecef"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              <text
                x={leftPadding - 10}
                y={line.y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#6c757d"
              >
                ₹{line.price.toFixed(0)}
              </text>
            </g>
          ))}

          <polyline
            points={linePoints}
            fill="none"
            stroke="#198754"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={index === points.length - 1 ? 7 : 4}
              fill={
                index === points.length - 1
                  ? "#198754"
                  : "#ffffff"
              }
              stroke="#198754"
              strokeWidth="2"
            >
              <title>₹{point.price.toFixed(2)}</title>
            </circle>
          ))}
        </svg>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-2">
        <small className="text-muted">Price trend</small>

        <small className="text-success fw-semibold">
          <KeyboardArrowUp fontSize="small" />
          Uptrend
        </small>
      </div>
    </div>
  );
};


// Main WatchList Component
const WatchList = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeStock, setActiveStock] = useState(null);

  const [selectedAnalytics, setSelectedAnalytics] = useState(null);
  const [analyticsData, setAnalyticsData] = useState([]);

  const generalContext = useContext(GeneralContext);


  // Fetch watchlist
  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/allWatchlist`,
          { withCredentials: true }
        );

        setWatchlist(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load watchlist."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, []);


  // Filter stocks
  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // Doughnut chart data
  const chartData = {
    labels: watchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Stock Price",
        data: watchlist.map((stock) => Number(stock.price || 0)),
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)",
          "rgba(153, 102, 255, 0.7)",
          "rgba(255, 159, 64, 0.7)",
        ],
        borderWidth: 1,
      },
    ],
  };


  // Open analytics popup
  const openAnalytics = (stock) => {
    const currentPrice = Number(stock.price || 0);

    const trendFactors = [
      0.86,
      0.88,
      0.895,
      0.92,
      0.935,
      0.96,
      0.975,
      1,
    ];

    const data = trendFactors.map((factor) => ({
      price: Number((currentPrice * factor).toFixed(2)),
    }));

    setAnalyticsData(data);
    setSelectedAnalytics(stock);
  };


  // Close analytics popup
  const closeAnalytics = () => {
    setSelectedAnalytics(null);
    setAnalyticsData([]);
  };


  // Loading
  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="text-muted mt-2">
          Loading watchlist...
        </p>
      </div>
    );
  }


  // Error
  if (error) {
    return (
      <div className="container-fluid p-3">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }


  return (
    <>
      <div className="container-fluid p-0">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
          <h5 className="fw-bold mb-0">My Watchlist</h5>

          <span className="badge bg-primary">
            {watchlist.length} / 50
          </span>
        </div>


        {/* Search */}
        <div className="mb-3">
          <input
            type="search"
            className="form-control"
            placeholder="Search stocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>


        {/* Stock List */}
        <div className="card border-0 shadow-sm">
          <ul className="list-group list-group-flush">

            {filteredWatchlist.length > 0 ? (
              filteredWatchlist.map((stock) => (
                <WatchListItem
                  stock={stock}
                  key={stock._id || stock.name}
                  isActive={activeStock === stock.name}

                  onActivate={() => setActiveStock(stock.name)}

                  onDeactivate={() => setActiveStock(null)}

                  onAnalytics={() => openAnalytics(stock)}

                  onBuy={() =>
                    generalContext.openBuyWindow(
                      stock.name,
                      stock.price
                    )
                  }

                  onSell={() =>
                    generalContext.openSellWindow(
                      stock.name,
                      stock.price
                    )
                  }
                />
              ))
            ) : (
              <li className="list-group-item text-center py-4 text-muted">
                No stocks found.
              </li>
            )}

          </ul>
        </div>


        {/* Watchlist Overview */}
        {watchlist.length > 0 && (
          <div className="card border-0 shadow-sm mt-4">
            <div className="card-body p-3">
              <h6 className="fw-bold mb-3">
                Watchlist Overview
              </h6>

              <DoughnutChart data={chartData} />
            </div>
          </div>
        )}

      </div>


      {/* Analytics Popup */}
      {selectedAnalytics && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center p-3"
          style={{
            backgroundColor: "rgba(0,0,0,0.55)",
            zIndex: 2000,
          }}
          onClick={closeAnalytics}
        >
          <div
            className="bg-white rounded-3 shadow-lg w-100"
            style={{
              maxWidth: "650px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedAnalytics.name} analytics`}
            onClick={(e) => e.stopPropagation()}
          >

            {/* Popup Header */}
            <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
              <div>
                <h5 className="fw-bold mb-1">
                  {selectedAnalytics.name} Analytics
                </h5>

                <small className="text-muted">
                  Stock price overview
                </small>
              </div>

              <button
                type="button"
                className="btn btn-light btn-sm"
                onClick={closeAnalytics}
                aria-label="Close analytics"
              >
                <Close fontSize="small" />
              </button>
            </div>


            {/* Current Price */}
            <div className="p-3">
              <small className="text-muted">
                Current Listed Price
              </small>

              <h2 className="fw-bold text-dark mb-0">
                ₹
                {Number(selectedAnalytics.price || 0).toLocaleString(
                  "en-IN",
                  {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }
                )}
              </h2>

              <span className="badge bg-success mt-2">
                Latest Price
              </span>
            </div>


            {/* Line Chart */}
            <div className="px-3 pb-3">
              <h6 className="fw-bold mb-3">
                Price Chart
              </h6>

              <PriceLineChart data={analyticsData} />
            </div>


            {/* Footer */}
            <div className="border-top p-3 d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeAnalytics}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default WatchList;


// Individual Watchlist Item
const WatchListItem = ({
  stock,
  isActive,
  onActivate,
  onDeactivate,
  onAnalytics,
  onBuy,
  onSell,
}) => {

  // Desktop: show buttons on hover
  const handleMouseEnter = () => {
    if (!isMobileDevice()) {
      onActivate();
    }
  };

  // Desktop: hide buttons when mouse leaves
  const handleMouseLeave = () => {
    if (!isMobileDevice()) {
      onDeactivate();
    }
  };

  // Mobile: toggle buttons when stock is clicked
  const handleStockClick = () => {
    if (isMobileDevice()) {
      if (isActive) {
        onDeactivate();
      } else {
        onActivate();
      }
    }
  };

  // Keyboard accessibility on desktop
  const handleFocus = () => {
    if (!isMobileDevice()) {
      onActivate();
    }
  };

  const handleBlur = (e) => {
    if (
      !isMobileDevice() &&
      !e.currentTarget.contains(e.relatedTarget)
    ) {
      onDeactivate();
    }
  };

  return (
    <li
      className="list-group-item px-2 px-md-3 py-3"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">

        {/* Stock Information */}
        <button
          type="button"
          className="btn btn-link text-decoration-none text-start p-0 d-flex justify-content-between align-items-center flex-grow-1"
          onClick={handleStockClick}
          aria-expanded={isActive}
          aria-label={`${stock.name}, ₹${stock.price}. ${
            isActive ? "Hide" : "Show"
          } stock actions`}
        >

          <div>
            <p
              className={`mb-1 fw-semibold ${
                stock.isDown
                  ? "text-danger"
                  : "text-success"
              }`}
            >
              {stock.name}
            </p>

            <small className="text-muted">
              Stock
            </small>
          </div>

          <div className="text-end">
            <div
              className={`small ${
                stock.isDown
                  ? "text-danger"
                  : "text-success"
              }`}
            >
              {stock.percent}

              {stock.isDown ? (
                <KeyboardArrowDown fontSize="small" />
              ) : (
                <KeyboardArrowUp fontSize="small" />
              )}
            </div>

            <strong className="text-dark">
              ₹
              {Number(stock.price || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>

        </button>


        {/* Action Buttons */}
        <div
          className={`flex-wrap gap-2 ${
            isActive ? "d-flex" : "d-none"
          }`}
        >

          <button
            type="button"
            className="btn btn-sm btn-success"
            onClick={onBuy}
          >
            Buy
          </button>

          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={onSell}
          >
            Sell
          </button>

          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={onAnalytics}
            title="Analytics"
            aria-label={`View ${stock.name} analytics`}
          >
            <BarChartOutlined fontSize="small" />
          </button>

        </div>

      </div>
    </li>
  );
};