export const buildContext = (chunks) => {

  return chunks.map((chunk, index) => {

    return `
SOURCE ${index + 1}

Document ID:
${chunk.documentId}

Page:
${chunk.page}

Section:
${chunk.sectionTitle}

Content:
${chunk.text}
`;
  }).join("\n\n");
};