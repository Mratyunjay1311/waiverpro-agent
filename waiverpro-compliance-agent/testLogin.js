const login = require(
  "./src/crawler/login"
);

async function run() {

  const result =
    await login();

  console.log(result);

}

run();