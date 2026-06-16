const fs = require("fs")

const guidelines = JSON.parse(
  fs.readFileSync(
    "./data/guidelines.json",
    "utf-8"
  )
);

const rules = []

guidelines.forEach((section) => {

  const expectedElements = [];

  const content = section.content;

  if (content.includes("Email")) {
    expectedElements.push({
      component_type: "input",
      expected_text: "Email"
    })
  }

  if (content.includes("Password")) {
    expectedElements.push({
      component_type: "input",
      expected_text: "Password"
    })
  }

  if (content.includes("Login")) {
    expectedElements.push({
      component_type: "button",
      expected_text: "Login"
    })
  }

  if (
    content.includes(
      "Forgot your password?"
    )
  ) {
    expectedElements.push({
      component_type: "link",
      expected_text:
        "Forgot your password?"
    })
  }

  rules.push({
    page_url: section.url,
    title: section.title,
    expected_elements:
      expectedElements
  })

})

fs.writeFileSync(
  "./data/rules.json",
  JSON.stringify(
    rules,
    null,
    2
  )
)

console.log(
  "rules.json generated"
)