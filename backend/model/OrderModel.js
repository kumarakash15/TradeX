const { model } = require('mongoose');
const { OrderSchema } = require('../schema/OrderSchema.js');

const OrderModel = model("Order", OrderSchema);

module.exports = { OrderModel };