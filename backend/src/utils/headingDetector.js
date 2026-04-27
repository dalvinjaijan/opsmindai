export const detectHeadingsWithPositions = (text) => {
  const lines = text.split("\n");

  const headings = [];
  let charIndex = 0;

  const regex = /^(\d+(\.\d+)*)\s+([A-Za-z ].+)/;

  for (let line of lines) {
    const match = line.match(regex);

    if (match) {
      headings.push({
        sectionNumber: match[1],
        sectionTitle: match[3],
        position: charIndex
      });
    }

    charIndex += line.length + 1;
  }

  return headings;
};