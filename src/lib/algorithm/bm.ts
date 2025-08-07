function buildBadChar(pat: string) {
  const bad: Record<string, number> = {};
  for (let i = 0; i < pat.length; i++) bad[pat[i]] = i;
  return bad;
}
export function bmSearch(text: string, pat: string): boolean {
  const m = pat.length, n = text.length;
  if (m === 0 || m > n) return false;
  const bad = buildBadChar(pat);
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && pat[j] === text[s + j]) j--;
    if (j < 0) return true;
    const badIndex = bad[text[s + j]];
    s += Math.max(1, j - (badIndex ?? -1));
  }
  return false;
}
