const { Schema } = require("mongoose");

const PositionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    qty: {
      type: Number,
      required: true,
    },

    avg: {
      type: Number,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    net: String,
    day: String,
    isLoss: Boolean,
  },
  {
    timestamps: true,
  }
);

PositionSchema.index({ userId: 1, name: 1 });

module.exports = { PositionSchema };