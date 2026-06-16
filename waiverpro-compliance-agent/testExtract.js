const login = require("./src/crawler/login");
const cleanExtract = require("./src/extractor/cleanExtractor");

async function run() {
  const { browser, page } = await login();

  await cleanExtract(page);

  await browser.close();
}

run();