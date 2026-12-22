const express = require("express");
const mongoose = require("mongoose");

const { FundModel } = require("../model/FundModel");
const { HoldingModel } = require("../model/HoldingModel");
const { PositionModel } = require("../model/PositionModel");
const { OrderModel } = require("../model/OrderModel");

const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

// Validate trade details
const validateTrade = (name, qty, price) => {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    Number.isInteger(Number(qty)) &&
    Number(qty) > 0 &&
    Number.isFinite(Number(price)) &&
    Number(price) > 0 &&
    Number(price) <= 100000000
  );
};

// Round currency to 2 decimal places
const roundMoney = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;


// Automatically create or update a position after buying.
const syncPosition = async (userId, holding, session) => {
  let position = await PositionModel.findOne({
    userId,
    name: holding.name,
  }).session(session);

  const profitPercentage =
    holding.avg > 0
      ? ((holding.price - holding.avg) / holding.avg) * 100
      : 0;

  const positionData = {
    userId,
    product: position?.product || "Equity",
    name: holding.name,
    qty: holding.qty,
    avg: holding.avg,
    price: holding.price,
    net: `${profitPercentage.toFixed(2)}%`,
    day: position?.day || "—",
    isLoss: holding.price < holding.avg,
  };

  if (position) {
    Object.assign(position, positionData);
    await position.save({ session });
  } else {
    position = new PositionModel(positionData);
    await position.save({ session });
  }

  return position;
};


// GET: Check whether the user owns a stock
router.get("/holding/:name", isAuthenticated, async (req, res) => {
  try {
    const holding = await HoldingModel.findOne({
      userId: req.user._id,
      name: req.params.name,
    });

    if (!holding || holding.qty <= 0) {
      return res.status(404).json({
        message: `You do not own ${req.params.name}. Buy this stock first.`,
      });
    }

    return res.status(200).json({
      holding: {
        name: holding.name,
        qty: holding.qty,
        avg: holding.avg,
        price: holding.price,
      },
    });
  } catch (error) {
    console.error("Holding check error:", error);

    return res.status(500).json({
      message: "Unable to check stock ownership.",
    });
  }
});


// BUY STOCK
router.post("/buy", isAuthenticated, async (req, res) => {
  const { name, qty, price } = req.body;

  if (!validateTrade(name, qty, price)) {
    return res.status(400).json({
      message: "Enter a valid stock, quantity and price.",
    });
  }

  const stockName = name.trim();
  const quantity = Number(qty);
  const stockPrice = Number(price);

  const totalAmount = roundMoney(quantity * stockPrice);
  const userId = req.user._id;

  let session;

  try {
    session = await mongoose.startSession();
    session.startTransaction();

    // Find or create user's funds
    let fund = await FundModel.findOne({ userId }).session(session);

    if (!fund) {
      fund = new FundModel({
        userId,
        availableBalance: 0,
        usedMargin: 0,
        openingBalance: 0,
        totalDeposits: 0,
        totalWithdrawals: 0,
      });

      await fund.save({ session });
    }

    // Check available balance
    if (fund.availableBalance < totalAmount) {
      await session.abortTransaction();

      return res.status(400).json({
        code: "INSUFFICIENT_FUNDS",
        message: "Insufficient funds to complete this purchase.",
        required: totalAmount,
        available: fund.availableBalance,
        shortfall: roundMoney(
          totalAmount - fund.availableBalance
        ),
      });
    }

    // Deduct available balance
    fund.availableBalance = roundMoney(
      fund.availableBalance - totalAmount
    );

    fund.usedMargin = roundMoney(
      fund.usedMargin + totalAmount
    );

    await fund.save({ session });

    // Find existing holding
    let holding = await HoldingModel.findOne({
      userId,
      name: stockName,
    }).session(session);

    if (holding) {
      // Calculate weighted average purchase price
      const oldInvestment = holding.avg * holding.qty;
      const newInvestment = oldInvestment + totalAmount;
      const newQuantity = holding.qty + quantity;

      holding.avg = newInvestment / newQuantity;
      holding.qty = newQuantity;
      holding.price = stockPrice;

      await holding.save({ session });
    } else {
      // Create new holding
      holding = new HoldingModel({
        userId,
        name: stockName,
        qty: quantity,
        avg: stockPrice,
        price: stockPrice,
        net: "0%",
        day: "—",
      });

      await holding.save({ session });
    }

    // Automatically create or update position
    const position = await syncPosition(
      userId,
      holding,
      session
    );

    // Save BUY order
    const [order] = await OrderModel.create(
      [
        {
          userId,
          name: stockName,
          qty: quantity,
          price: stockPrice,
          mode: "BUY",
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return res.status(201).json({
      message: "Stock purchased successfully!",
      order,
      holding,
      position,
      funds: {
        availableBalance: fund.availableBalance,
        usedMargin: fund.usedMargin,
      },
    });

  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }

    console.error("Buy transaction error:", error);

    return res.status(500).json({
      message: "Purchase failed. No changes were saved.",
    });

  } finally {
    if (session) {
      await session.endSession();
    }
  }
});


// SELL STOCK
router.post("/sell", isAuthenticated, async (req, res) => {
  const { name, qty, price } = req.body;

  if (!validateTrade(name, qty, price)) {
    return res.status(400).json({
      message: "Enter a valid stock, quantity and selling price.",
    });
  }

  const stockName = name.trim();
  const quantity = Number(qty);
  const stockPrice = Number(price);

  const saleAmount = roundMoney(quantity * stockPrice);
  const userId = req.user._id;

  let session;

  try {
    session = await mongoose.startSession();
    session.startTransaction();

    // Check user's holding
    const holding = await HoldingModel.findOne({
      userId,
      name: stockName,
    }).session(session);

    if (!holding || holding.qty <= 0) {
      await session.abortTransaction();

      return res.status(404).json({
        code: "STOCK_NOT_OWNED",
        message: `You do not own ${stockName}. You cannot sell this stock.`,
      });
    }

    // Check available quantity
    if (holding.qty < quantity) {
      await session.abortTransaction();

      return res.status(400).json({
        code: "INSUFFICIENT_QUANTITY",
        message: `You own only ${holding.qty} shares of ${stockName}.`,
        availableQuantity: holding.qty,
      });
    }

    // Find user's fund account
    const fund = await FundModel.findOne({
      userId,
    }).session(session);

    if (!fund) {
      await session.abortTransaction();

      return res.status(400).json({
        message: "Your funds account was not found.",
      });
    }

    // Calculate original purchase cost of sold shares
    const releasedMargin = roundMoney(
      holding.avg * quantity
    );

    // Add sale proceeds to available balance
    fund.availableBalance = roundMoney(
      fund.availableBalance + saleAmount
    );

    // Release used margin
    fund.usedMargin = Math.max(
      0,
      roundMoney(fund.usedMargin - releasedMargin)
    );

    await fund.save({ session });

    // Reduce holding quantity
    holding.qty -= quantity;
    holding.price = stockPrice;

    let position = null;

    if (holding.qty === 0) {
      // All shares sold: delete holding and open position
      await HoldingModel.deleteOne(
        { _id: holding._id },
        { session }
      );

      await PositionModel.deleteOne({
        userId,
        name: stockName,
      }).session(session);
    } else {
      // Partial sale: update remaining holding
      await holding.save({ session });

      // Update remaining position
      position = await syncPosition(
        userId,
        holding,
        session
      );
    }

    // Save SELL order
    const [order] = await OrderModel.create(
      [
        {
          userId,
          name: stockName,
          qty: quantity,
          price: stockPrice,
          mode: "SELL",
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return res.status(201).json({
      message: "Stock sold successfully!",
      order,
      holding: holding.qty > 0 ? holding : null,
      position,
      funds: {
        availableBalance: fund.availableBalance,
        usedMargin: fund.usedMargin,
      },
    });

  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }

    console.error("Sell transaction error:", error);

    return res.status(500).json({
      message: "Sale failed. No changes were saved.",
    });

  } finally {
    if (session) {
      await session.endSession();
    }
  }
});

module.exports = router;