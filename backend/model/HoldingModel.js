const mongoose = require("mongoose");
const { HoldingSchema } = require("../schema/HoldingSchema");

const HoldingModel =
  mongoose.models.Holding ||
  mongoose.model("Holding", HoldingSchema);

module.exports = { HoldingModel };