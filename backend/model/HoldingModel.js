const { model } = require('mongoose');
const { HoldingSchema } = require('../schema/HoldingSchema.js');

const HoldingModel = model("Holding", HoldingSchema);

module.exports = { HoldingModel };