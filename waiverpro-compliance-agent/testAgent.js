require("dotenv").config();

const connectDB =
require("./src/config/mongo");

const askAgent =
require(
"./src/agent/complianceAgent"
);

async function run() {

  await connectDB();

  const answer =
  await askAgent(

    "Does the login page match the guidelines?"

  );

  console.log(answer);

  process.exit();

}

run();