const mongoose = require("mongoose");

const HoldingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    qty: {
      type: Number,
      required: true,
      min: 0,
    },
    avg: {
      type: Number,
      required: true,
      min: 0,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    net: {
      type: String,
      default: "0%",
    },
    day: {
      type: String,
      default: "0%",
    },
  },
  { timestamps: true }
);
HoldingSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = { HoldingSchema };