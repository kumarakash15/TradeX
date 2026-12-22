require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

const { HoldingModel } = require("./model/HoldingModel");
const { PositionModel } = require("./model/PositionModel");
const { OrderModel } = require("./model/OrderModel");
const { WatchListModel } = require("./model/WatchListModel");
const fundRoutes = require("./routes/fundRoutes");
const tradeRoutes = require("./routes/tradeRoutes");
const passport = require("./config/passport");

const authRoutes = require("./routes/authRoutes");
const isAuthenticated = require("./middleware/isAuthenticated");

const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.REACT_APP_FRONTEND_URL,
    credentials: true,
  }),
);

// Session configuration
app.use(
  session({
    name: "tradeX.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: new MongoStore({
      mongoUrl: MONGO_URL,
      collectionName: "sessions",
      ttl: 24 * 60 * 60,
    }),

    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  }),
);


app.use(passport.initialize());
app.use(passport.session());

// Authentication routes
app.use("/auth", authRoutes);
app.use("/funds", fundRoutes);
app.use("/trade", tradeRoutes);

// Protected dashboard APIs
app.get("/allWatchlist", isAuthenticated, async (req, res) => {
  try {
    const allWatchlist = await WatchListModel.find({});
    res.status(200).json(allWatchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/allHoldings", isAuthenticated, async (req, res) => {
  try {
    const allHoldings = await HoldingModel.find({
      userId: req.user._id,
    });

    res.status(200).json(allHoldings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/allPositions", isAuthenticated, async (req, res) => {
  try {
    const allPositions = await PositionModel.find({
      userId: req.user._id,
    });

    res.status(200).json(allPositions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/newOrder", isAuthenticated, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;

    if (
      !name ||
      !Number.isInteger(Number(qty)) ||
      Number(qty) <= 0 ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !["BUY", "SELL"].includes(mode)
    ) {
      return res.status(400).json({
        message: "Invalid order details",
      });
    }

    const newOrder = new OrderModel({
      name,
      qty,
      price,
      mode,
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order successfully created",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/allOrder", isAuthenticated, async (req, res) => {
  try {
    const allOrder = await OrderModel.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(allOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Connect MongoDB and start server
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
