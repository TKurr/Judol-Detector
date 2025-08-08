export function normalizeUnicodeFonts(text: string): string {
  let normalized = '';

  for (const char of text) {
    const code = char.charCodeAt(0);

    // ----------- Fullwidth (FF01–FF5E) ---------------
    if (code >= 0xFF01 && code <= 0xFF5E) {
      normalized += String.fromCharCode(code - 0xFF00 + 0x20);

    // ----------- Mathematical Bold (Uppercase) ---------------
    } else if (code >= 0x1D400 && code <= 0x1D419) {
      normalized += String.fromCharCode(code - 0x1D400 + 'A'.charCodeAt(0));

    // ----------- Mathematical Bold (Lowercase) ---------------
    } else if (code >= 0x1D41A && code <= 0x1D433) {
      normalized += String.fromCharCode(code - 0x1D41A + 'a'.charCodeAt(0));

    // ----------- Mathematical Italic (Uppercase) ---------------
    } else if (code >= 0x1D434 && code <= 0x1D44D) {
      normalized += String.fromCharCode(code - 0x1D434 + 'A'.charCodeAt(0));

    // ----------- Mathematical Italic (Lowercase) ---------------
    } else if (code >= 0x1D44E && code <= 0x1D467) {
      normalized += String.fromCharCode(code - 0x1D44E + 'a'.charCodeAt(0));

    // ----------- Sans-Serif Bold (Uppercase) ---------------
    } else if (code >= 0x1D5D4 && code <= 0x1D5ED) {
      normalized += String.fromCharCode(code - 0x1D5D4 + 'A'.charCodeAt(0));

    // ----------- Sans-Serif Bold (Lowercase) ---------------
    } else if (code >= 0x1D5EE && code <= 0x1D607) {
      normalized += String.fromCharCode(code - 0x1D5EE + 'a'.charCodeAt(0));

    // ----------- Sans-Serif Bold Italic (Uppercase) ---------------
    } else if (code >= 0x1D63C && code <= 0x1D655) {
      normalized += String.fromCharCode(code - 0x1D63C + 'A'.charCodeAt(0));

    // ----------- Sans-Serif Bold Italic (Lowercase) ---------------
    } else if (code >= 0x1D656 && code <= 0x1D66F) {
      normalized += String.fromCharCode(code - 0x1D656 + 'a'.charCodeAt(0));

    // ----------- Monospace (Uppercase) ---------------
    } else if (code >= 0x1D670 && code <= 0x1D689) {
      normalized += String.fromCharCode(code - 0x1D670 + 'A'.charCodeAt(0));

    // ----------- Monospace (Lowercase) ---------------
    } else if (code >= 0x1D68A && code <= 0x1D6A3) {
      normalized += String.fromCharCode(code - 0x1D68A + 'a'.charCodeAt(0));

    // ----------- Mathematical Bold Digits  ---------------
    } else if (code >= 0x1D7CE && code <= 0x1D7D7) {
      normalized += String.fromCharCode(code - 0x1D7CE + '0'.charCodeAt(0));

    // ----------- Circled Digits ---------------
    } else if (code >= 0x2460 && code <= 0x2468) {
      normalized += String.fromCharCode(code - 0x2460 + '1'.charCodeAt(0));

    // ----------- Circled Uppercase Letters  ---------------
    } else if (code >= 0x24B6 && code <= 0x24CF) {
      normalized += String.fromCharCode(code - 0x24B6 + 'A'.charCodeAt(0));

    // ----------- Circled Lowercase Letters  ---------------
    } else if (code >= 0x24D0 && code <= 0x24E9) {
      normalized += String.fromCharCode(code - 0x24D0 + 'a'.charCodeAt(0));

    } else {
      normalized += char;
    }
  }

  return normalized;
}
