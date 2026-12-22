const mongoose = require("mongoose");
const { WatchListSchema } = require("../schema/WatchListSchema");

const WatchListModel = mongoose.model(
  "WatchList",
  WatchListSchema
);

module.exports = { WatchListModel };