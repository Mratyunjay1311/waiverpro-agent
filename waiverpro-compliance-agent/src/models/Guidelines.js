const mongoose = require("mongoose");

const guidelineSchema =
new mongoose.Schema({

  page_url: String,

  title: String,

  expected_elements: Array

})

module.exports =
mongoose.model(
  "Guideline",
  guidelineSchema
)