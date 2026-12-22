const { model } = require("mongoose");
const { PositionSchema } = require("../schema/PositionSchema.js");

const PositionModel = model("Position", PositionSchema);

module.exports = { PositionModel };