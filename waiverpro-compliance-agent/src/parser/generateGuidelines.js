const fs = require("fs");

const rawText = fs.readFileSync(
  "./data/rawText.txt",
  "utf-8"
)

const matches = [
  ...rawText.matchAll(
    /SE\s*C\s*TION\s*\d+[\s\S]*?(?=SE\s*C\s*TION\s*\d+|APPE\s*N\s*DIX|$)/gi
  )
]
const guidelines = []

matches.forEach((match) => {

  const sectionText = match[0];

  const titleMatch = sectionText.match(
    /SE\s*C\s*TION\s*\d+\s*\n([\s\S]*?)\nURL/i
  )

  const urlMatch = sectionText.match(
    /URL\s+([^\n]+)/i
  )

  guidelines.push({
    title: titleMatch
      ? titleMatch[1].trim()
      : "Unknown",

    url: urlMatch
      ? urlMatch[1].trim()
      : "Not Found",

    content: sectionText.trim()
  })

})

fs.writeFileSync(
  "./data/guidelines.json",
  JSON.stringify(
    guidelines,
    null,
    2
  )
)

console.log(
  "guidelines.json generated"
)