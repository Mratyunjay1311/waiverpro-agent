const fs = require("fs");

async function extractUI(page) {

  const elements = await page.evaluate(() => {

    const allElements = [];

    document
      .querySelectorAll("*")
      .forEach((el) => {

        const text =
          el.innerText?.trim();

        if (!text) return;

        allElements.push({

          tag:
            el.tagName,

          text,

          id:
            el.id || "",

          className:
            el.className || ""

        })

      })

    return allElements;

  })

  fs.writeFileSync(
    "./data/ui-data.json",
    JSON.stringify(
      elements,
      null,
      2
    )
  )

  console.log(
    "UI Data Saved"
  )

  return elements
}

module.exports =
  extractUI;