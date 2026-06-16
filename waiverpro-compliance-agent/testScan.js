const login =
require(
"./src/crawler/login"
);

const scanRoutes =
require(
"./src/crawler/scanRoutes"
);

async function run() {

  const {
    browser,
    page
  } = await login();

  await scanRoutes(page);

  await browser.close();

}

run();