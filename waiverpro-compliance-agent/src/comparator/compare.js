const fs = require("fs");

function compareData() {

  const rules = JSON.parse(
    fs.readFileSync(
      "./data/rules.json",
      "utf-8"
    )
  )

  const actualData = JSON.parse(
    fs.readFileSync(
      "./data/all-pages.json",
      "utf-8"
    )
  )

  const discrepancies = [];

  rules.forEach((rule) => {

    rule.expected_elements.forEach(
      (expected) => {

        const found =
          actualData.find(
            (actual) =>
              actual.actual_text_content
                ?.toLowerCase()
                .includes(
                  expected.expected_text
                    .toLowerCase()
                )
          )

        if (!found) {

          discrepancies.push({

            page_url:
              rule.page_url,

            expected:
              expected.expected_text,

            discrepancy_flag:
              true,

            discrepancy_reason:
              `${expected.expected_text} not found on page`

          });

        }

      }
    )

  })

  fs.writeFileSync(

    "./data/discrepancies.json",

    JSON.stringify(
      discrepancies,
      null,
      2
    )

  )

  console.log(
    `Found ${discrepancies.length} discrepancies`
  )

}

module.exports =
compareData;