const mongoose = require("mongoose");
const { FundSchema } = require("../schema/FundSchema");

const FundModel = mongoose.model("Fund", FundSchema);

module.exports = { FundModel };