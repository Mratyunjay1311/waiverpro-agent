const fs = require("fs");
const Discrepancy =
require("../models/Discrepancy");

async function saveDiscrepancies() {

  const discrepancies =
  JSON.parse(

    fs.readFileSync(
      "./data/discrepancies.json",
      "utf-8"
    )

  )

  await Discrepancy.deleteMany({});

  await Discrepancy.insertMany(
    discrepancies
  )

  console.log(
    `${discrepancies.length} discrepancies saved`
  )

}

module.exports =
saveDiscrepancies