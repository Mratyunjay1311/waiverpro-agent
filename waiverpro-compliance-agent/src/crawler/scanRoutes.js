const fs = require("fs")

const routes =
require("./routes")

const pageExtractor =
require("../extractor/pageExtractor");

async function scanRoutes(page) {

  const allPages = []

  for (const route of routes) {

    try {

      await page.goto(

        `${process.env.BASE_URL}${route}`,

        {
          waitUntil:
          "networkidle"
        }

      )

      console.log(
        `Scanning ${route}`
      )

      await page.screenshot({

        path:
        `./screenshots/${route
          .replaceAll("/","_")
        }.png`,

        fullPage:true

      })

      const data =
      await pageExtractor(page);

      allPages.push(...data);

    } catch (error) {

      console.log(
        `Failed: ${route}`
      )

    }

  }

  fs.writeFileSync(

    "./data/all-pages.json",

    JSON.stringify(
      allPages,
      null,
      2
    )

  )

  console.log(
    "All pages extracted"
  )

}

module.exports =
scanRoutes