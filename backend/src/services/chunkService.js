export const chunkTextWithPositions = (text, size = 1000, overlap = 100) => {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    const end = start + size;

    chunks.push({
      text: text.slice(start, end),
      start,
      end
    });

    start += size - overlap;
  }

  return chunks;
};