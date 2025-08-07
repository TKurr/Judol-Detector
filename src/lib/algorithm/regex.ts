export function regexMatch(text: string): boolean {
  const pattern = /\b[a-zA-Z]+\d{2,3}\b/g;
  const noSpacePattern = /^[^\s]+$/;
  try {
    const re = new RegExp(pattern, 'g');
    const matches = text.match(re);
    if (!matches) return false;

    return matches.some(m => /^[^\s]+$/.test(m));
  } catch (e) {
    return false;
  }
}
