const fs = require("fs");
const pdf = require("pdf-parse");

async function parsePDF() {

  try {

    const buffer = fs.readFileSync(
      "./pdf/WaiverPro-User-Guidelines.pdf"
    );

    const data = await pdf(buffer);

    const text = data.text;

    fs.writeFileSync(
      "./data/rawText.txt",
      text
    );

    console.log("PDF text extracted");

  } catch (error) {

    console.log(error);

  }

}

parsePDF();