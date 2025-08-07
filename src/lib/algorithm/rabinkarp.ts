export function rabinKarpSearch(text: string, pat: string): boolean {
  const m = pat.length, n = text.length;
  if (m === 0 || m > n) return false;
  const base = 256;
  const mod = 101_926_081; 
  let patHash = 0, txtHash = 0, h = 1;
  for (let i = 0; i < m - 1; i++) h = (h * base) % mod;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * base + pat.charCodeAt(i)) % mod;
    txtHash = (txtHash * base + text.charCodeAt(i)) % mod;
  }
  for (let i = 0; i <= n - m; i++) {
    if (patHash === txtHash) {
      if (text.substring(i, i + m) === pat) return true;
    }
    if (i < n - m) {
      txtHash = (txtHash - text.charCodeAt(i) * h) % mod;
      txtHash = (txtHash * base + text.charCodeAt(i + m)) % mod;
      if (txtHash < 0) txtHash += mod;
    }
  }
  return false;
}