
const mongoose = require("mongoose");

const WatchListSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    percent: {
      type: String,
      required: true,
    },

    isDown: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = { WatchListSchema };