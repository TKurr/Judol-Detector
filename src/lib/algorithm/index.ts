import { kmpSearch } from './kmp';
import { bmSearch } from './bm';
import { rabinKarpSearch } from './rabinkarp';
import { regexMatch } from './regex';

export type AlgoName = 'regex' | 'kmp' | 'bm' | 'rk';

export function match(text: string, pattern: string, algo: AlgoName): boolean {
  switch (algo) {
    case 'regex':
      return regexMatch(text);
    case 'kmp':
      return kmpSearch(text, pattern);
    case 'bm':
      return bmSearch(text, pattern);
    case 'rk':
      return rabinKarpSearch(text, pattern);
    default:
      return false;
  }
}
