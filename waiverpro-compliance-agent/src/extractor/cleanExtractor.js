const fs = require("fs");

async function cleanExtract(page) {

  const components = await page.evaluate(() => {

    const result = [];

    // Sirf useful UI elements
    const selectors = [
      "button",
      "a",
      "input",
      "h1",
      "h2",
      "h3",
      "table",
      "select",
      "textarea"
    ];

    document
      .querySelectorAll(
        selectors.join(",")
      )
      .forEach((element) => {

        result.push({

          component_type:
            element.tagName.toLowerCase(),

          text:
            element.innerText ||
            element.placeholder ||
            "",

          selector:
            element.id
              ? `#${element.id}`
              : "",

          page_url:
            window.location.pathname

        });

      });

    return result;

  });

  fs.writeFileSync(
    "./data/clean-ui.json",
    JSON.stringify(
      components,
      null,
      2
    )
  );

  console.log(
    `Extracted ${components.length} components`
  );

  return components;
}

module.exports = cleanExtract;