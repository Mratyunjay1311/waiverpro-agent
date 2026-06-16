const mongoose = require("mongoose");

const pageSchema =
new mongoose.Schema({

  page_url: String,

  component_type: String,

  component_selector: String,

  actual_text_content: String,

  retrieved_at: {
    type: Date,
    default: Date.now
  }

});

module.exports =
mongoose.model(
  "Page",
  pageSchema
);