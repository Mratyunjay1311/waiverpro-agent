const { GoogleGenerativeAI } =
require("@google/generative-ai")

const Guideline =
require("../models/Guidelines")

const Page =
require("../models/Page")

const Discrepancy =
require("../models/Discrepancy")

const genAI =
new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
)

async function askAgent(question) {

  const guidelines =
  await Guideline.find();

  const pages =
  await Page.find();

  const discrepancies =
  await Discrepancy.find();

const model = genAI.getGenerativeModel({
  model: "models/gemini-1.5-flash"
});

  const prompt = `
Question:
${question}

Guidelines:
${JSON.stringify(guidelines)}

Pages:
${JSON.stringify(pages)}

Discrepancies:
${JSON.stringify(discrepancies)}

Give:
1. Answer
2. Reasoning
3. Guideline citation
4. Disclaimer
`;

  const result =
  await model.generateContent(
    prompt
  );

  return result.response.text();

}

module.exports =
askAgent;