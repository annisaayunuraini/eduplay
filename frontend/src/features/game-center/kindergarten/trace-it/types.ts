export interface TracingPattern {
  id: string;
  char: string;
  category: 'LATIN_LETTER' | 'NUMBER';
  accuracyThreshold?: number; // e.g. 80%
}
