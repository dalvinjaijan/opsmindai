import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);

const pdfParse = require("pdf-parse");

export const extractPagesFromPDF = async (filePath) => {
  const buffer = fs.readFileSync(filePath);

  const pages = [];

  await pdfParse(buffer, {
    pagerender: async (pageData) => {
      const textContent = await pageData.getTextContent();
      const text = textContent.items.map(item => item.str).join(" ");
      pages.push(text);
      return text;
    }
  });

  return pages;
};