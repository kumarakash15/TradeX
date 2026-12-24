require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");

const MongoStoreModule = require("connect-mongo");
const MongoStore = MongoStoreModule.default || MongoStoreModule;

const passport = require("./config/passport");

const authRoutes = require("./routes/authRoutes");
const fundRoutes = require("./routes/fundRoutes");
const tradeRoutes = require("./routes/tradeRoutes");
const isAuthenticated = require("./middleware/isAuthenticated");

const { HoldingModel } = require("./model/HoldingModel");
const { PositionModel } = require("./model/PositionModel");
const { OrderModel } = require("./model/OrderModel");
const { WatchListModel } = require("./model/WatchListModel");

const app = express();

// Environment variables
const PORT = process.env.PORT || 3001;
const MONGO_URL = process.env.MONGO_URL;
const SESSION_SECRET = process.env.SESSION_SECRET;

// Support both frontend variable names.
const allowedOrigins = [
  ...(process.env.REACT_APP_FRONTEND_URL || "").split(","),
]
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

if (allowedOrigins.length === 0) {
  console.error("Missing REACT_APP_FRONTEND_URL");
  process.exit(1);
}

// Validate environment variables
const missingVariables = [];

if (!MONGO_URL) missingVariables.push("MONGO_URL");
if (!SESSION_SECRET) missingVariables.push("SESSION_SECRET");

if (missingVariables.length > 0) {
  console.error(
    "Missing required environment variables:",
    missingVariables.join(", ")
  );
  process.exit(1);
}

// Render proxy configuration
app.set("trust proxy", 1);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("Blocked CORS origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// MongoDB session store
const sessionStore =
  typeof MongoStore.create === "function"
    ? MongoStore.create({
        mongoUrl: MONGO_URL,
        collectionName: "sessions",
        ttl: 24 * 60 * 60,
      })
    : new MongoStore({
        mongoUrl: MONGO_URL,
        collectionName: "sessions",
        ttl: 24 * 60 * 60,
      });

// Session configuration
const isProduction = process.env.NODE_ENV === "production";

app.use(
  session({
    name: "tradeX.sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);
// Passport
app.use(passport.initialize());
app.use(passport.session());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Trade X backend is running",
  });
});

// Authentication
app.use("/auth", authRoutes);

// Funds and trading
app.use("/funds", fundRoutes);
app.use("/trade", tradeRoutes);

// Watchlist
app.get("/allWatchlist", isAuthenticated, async (req, res) => {
  try {
    const allWatchlist = await WatchListModel.find({});

    return res.status(200).json(allWatchlist);
  } catch (error) {
    console.error("Watchlist error:", error);

    return res.status(500).json({
      message: "Unable to fetch watchlist",
    });
  }
});

// Holdings
app.get("/allHoldings", isAuthenticated, async (req, res) => {
  try {
    const allHoldings = await HoldingModel.find({
      userId: req.user._id,
    });

    return res.status(200).json(allHoldings);
  } catch (error) {
    console.error("Holdings error:", error);

    return res.status(500).json({
      message: "Unable to fetch holdings",
    });
  }
});

// Positions
app.get("/allPositions", isAuthenticated, async (req, res) => {
  try {
    const allPositions = await PositionModel.find({
      userId: req.user._id,
    });

    return res.status(200).json(allPositions);
  } catch (error) {
    console.error("Positions error:", error);

    return res.status(500).json({
      message: "Unable to fetch positions",
    });
  }
});

// Orders
app.get("/allOrder", isAuthenticated, async (req, res) => {
  try {
    const allOrder = await OrderModel.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json(allOrder);
  } catch (error) {
    console.error("Orders error:", error);

    return res.status(500).json({
      message: "Unable to fetch orders",
    });
  }
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({
    message: "Something went wrong on the server",
  });
});

// Connect MongoDB and start server
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Trade X backend running on port ${PORT}`);
      console.log("Allowed frontend origins:", allowedOrigins);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });