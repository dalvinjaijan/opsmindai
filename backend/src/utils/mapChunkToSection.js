export const mapChunkToSection = (chunkStart, headings) => {
  let current = null;

  for (let h of headings) {
    if (chunkStart >= h.position) current = h;
    else break;
  }

  return current;
};