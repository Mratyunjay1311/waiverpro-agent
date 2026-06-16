const fs = require("fs");
const Page = require("../models/Page");

async function savePages() {

  const pages = JSON.parse(
    fs.readFileSync(
      "./data/all-pages.json",
      "utf-8"
    )
  )

  await Page.deleteMany({});

  await Page.insertMany(
    pages
  )

  console.log(
    `${pages.length} page components saved`
  )

}

module.exports =
savePages