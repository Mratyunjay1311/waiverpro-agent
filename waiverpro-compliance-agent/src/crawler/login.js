const { chromium } = require("playwright");
require("dotenv").config();

async function login() {

  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage();

  try {

    await page.goto(
      process.env.BASE_URL,
      {
        waitUntil: "networkidle"
      }
    );

    console.log(
      "Website Loaded"
    );

    await page.screenshot({
      path:
      "./screenshots/landing-page.png",
      fullPage: true
    });

    await page.click(
      "text=Getting Started"
    );

    await page.waitForLoadState(
      "networkidle"
    );

    console.log(
      "Login Page Opened"
    );

    await page.fill(
      'input[type="email"]',
      process.env.LOGIN_EMAIL
    );

    await page.fill(
      'input[type="password"]',
      process.env.LOGIN_PASSWORD
    );

    await page.screenshot({
      path:
      "./screenshots/login-page.png",
      fullPage: true
    });

    await page.click(
      'button[type="submit"]'
    );

    await page.waitForLoadState(
      "networkidle"
    );

    console.log(
      "Login Successful"
    );

    await page.screenshot({
      path:
      "./screenshots/dashboard.png",
      fullPage: true
    });

    return {
      browser,
      page
    };

  } catch (error) {

    console.log(error);

    await browser.close();

  }
}

module.exports = login;