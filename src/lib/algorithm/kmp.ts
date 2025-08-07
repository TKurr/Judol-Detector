function buildLPS(pat: string) {
  const lps = new Array(pat.length).fill(0);
  let len = 0;
  let i = 1;
  while (i < pat.length) {
    if (pat[i] === pat[len]) {
      len++;
      lps[i++] = len;
    } else {
      if (len !== 0) len = lps[len - 1];
      else lps[i++] = 0;
    }
  }
  return lps;
}
export function kmpSearch(text: string, pat: string): boolean {
  if (pat.length === 0) return false;
  const lps = buildLPS(pat);
  let i = 0, j = 0;
  while (i < text.length) {
    if (text[i] === pat[j]) { i++; j++; if (j === pat.length) return true; }
    else {
      if (j !== 0) j = lps[j - 1];
      else i++;
    }
  }
  return false;
}