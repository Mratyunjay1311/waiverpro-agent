const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

app.set("view engine", "ejs");

app.set(
  "views",
  path.join(__dirname, "../../views")
);

app.get("/", (req, res) => {

  const data = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../../data/discrepancies.json"),
      "utf-8"
    )
  );

  res.render("report", {
    report: data   // IMPORTANT FIX
  });

});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});