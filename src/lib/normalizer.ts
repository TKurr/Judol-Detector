export function normalizeUnicodeFonts(text: string): string {
  let normalized = '';

  for (let char of text) {
    const code = char.codePointAt(0)!;

    // Fullwidth: FF01–FF5E → map to 21–7E
    if (code >= 0xFF01 && code <= 0xFF5E) {
      normalized += String.fromCharCode(code - 0xFF00 + 0x20);
    }
    // Mathematical Italic: 1D434–1D44D (A–Z)
    else if (code >= 0x1D434 && code <= 0x1D44D) {
      normalized += String.fromCharCode(code - 0x1D434 + 0x41);
    }
    // Mathematical Italic: 1D44E–1D467 (a–z)
    else if (code >= 0x1D44E && code <= 0x1D467) {
      normalized += String.fromCharCode(code - 0x1D44E + 0x61);
    }
    // Sans-Serif Bold: 1D5D4–1D5ED (A–Z)
    else if (code >= 0x1D5D4 && code <= 0x1D5ED) {
      normalized += String.fromCharCode(code - 0x1D5D4 + 0x41);
    }
    // Sans-Serif Bold: 1D5EE–1D607 (a–z)
    else if (code >= 0x1D5EE && code <= 0x1D607) {
      normalized += String.fromCharCode(code - 0x1D5EE + 0x61);
    }
    // Sans-Serif Bold Italic: 1D63C–1D655 (A–Z)
    else if (code >= 0x1D63C && code <= 0x1D655) {
      normalized += String.fromCharCode(code - 0x1D63C + 0x41);
    }
    // Sans-Serif Bold Italic: 1D656–1D66F (a–z)
    else if (code >= 0x1D656 && code <= 0x1D66F) {
      normalized += String.fromCharCode(code - 0x1D656 + 0x61);
    }
    // Monospace: 1D670–1D689 (A–Z)
    else if (code >= 0x1D670 && code <= 0x1D689) {
      normalized += String.fromCharCode(code - 0x1D670 + 0x41);
    }
    // Monospace: 1D68A–1D6A3 (a–z)
    else if (code >= 0x1D68A && code <= 0x1D6A3) {
      normalized += String.fromCharCode(code - 0x1D68A + 0x61);
    }
    else {
      normalized += char;
    }
  }

  return normalized;
}
