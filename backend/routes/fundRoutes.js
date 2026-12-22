
const express = require("express");
const mongoose = require("mongoose");

const { FundModel } = require("../model/FundModel");
const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

// Get user's funds
router.get("/", isAuthenticated, async (req, res) => {
  try {
    let fund = await FundModel.findOne({
      userId: req.user._id,
    });

    if (!fund) {
      fund = await FundModel.create({
        userId: req.user._id,
        availableBalance: 0,
        usedMargin: 0,
        openingBalance: 0,
        totalDeposits: 0,
        totalWithdrawals: 0,
      });
    }

    res.status(200).json(fund);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add demo funds
router.post("/deposit", isAuthenticated, async (req, res) => {
  try {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
      return res.status(400).json({
        message: "Enter a valid amount greater than 0 and at most ₹1 crore.",
      });
    }

    const userId = req.user._id;

    const funds = await FundModel.findOneAndUpdate(
      { userId },
      {
        $inc: {
          availableBalance: amount,
          totalDeposits: amount,
        },
        $push: {
          transactions: {
            type: "DEPOSIT",
            amount,
            description: "Demo funds added",
          },
        },
        $setOnInsert: {
          userId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Demo funds added successfully",
      funds,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Withdraw funds
router.post("/withdraw", isAuthenticated, async (req, res) => {
  try {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
      return res.status(400).json({
        message: "Enter a valid withdrawal amount.",
      });
    }

    const userId = req.user._id;

    // Only withdraw if sufficient balance exists.
    const funds = await FundModel.findOneAndUpdate(
      {
        userId,
        availableBalance: { $gte: amount },
      },
      {
        $inc: {
          availableBalance: -amount,
          totalWithdrawals: amount,
        },
        $push: {
          transactions: {
            type: "WITHDRAWAL",
            amount,
            description: "Demo withdrawal",
          },
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!funds) {
      const existingFunds = await FundModel.findOne({ userId });

      if (!existingFunds) {
        return res.status(400).json({
          message: "No funds available to withdraw.",
        });
      }

      return res.status(400).json({
        message: "Insufficient available balance.",
      });
    }

    res.status(200).json({
      message: "Withdrawal completed successfully",
      funds,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;