const mongoose = require("mongoose");
const { OrderSchema } = require("../schema/OrderSchema");

const OrderModel =
  mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);

module.exports = { OrderModel };