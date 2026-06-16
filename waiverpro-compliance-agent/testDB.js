require("dotenv").config();

const connectDB =
require("./src/config/mongo");

const saveGuidelines =
require("./src/db/saveGuidelines");

const savePages =
require("./src/db/savePages");

const saveDiscrepancies =
require("./src/db/saveDiscrepancies");

async function run() {

  await connectDB();

  await saveGuidelines();

  await savePages();

  await saveDiscrepancies();

  process.exit();

}

run();