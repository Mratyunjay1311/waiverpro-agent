const mongoose = require("mongoose");

const discrepancySchema = new mongoose.Schema({

  page_url: String,

  expected_text: String,

  discrepancy_flag: Boolean,

  discrepancy_reason: String,

  screenshot_path: String,

  created_at: {
    type: Date,
    default: Date.now
  }

});

module.exports =
  mongoose.models.Discrepancy ||
  mongoose.model(
    "Discrepancy",
    discrepancySchema
  );