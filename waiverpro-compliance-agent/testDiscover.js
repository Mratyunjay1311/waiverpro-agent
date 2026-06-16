const login =
require("./src/crawler/login");

const discoverRoutes =
require(
"./src/crawler/discoverRoutes"
);

async function run() {

  const {
    browser,
    page
  } = await login();

  const routes =
  await discoverRoutes(page);

  console.log(routes);

  await browser.close();

}

run();