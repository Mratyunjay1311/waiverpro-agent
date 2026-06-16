const fs = require("fs");

async function pageExtractor(page) {

  const pageData = await page.evaluate(() => {

    const components = []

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
    ]

    document
      .querySelectorAll(selectors.join(","))
      .forEach((element) => {

        components.push({

          page_url:
            window.location.pathname,

          component_type:
            element.tagName.toLowerCase(),

          component_selector:
            element.id
              ? `#${element.id}`
              : "",

          actual_text_content:
            element.innerText ||
            element.placeholder ||
            ""

        })

      })

    return components

  });

  return pageData
}

module.exports = pageExtractor