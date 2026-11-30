export interface NumberOrderingLevel {
  id: string;
  level: number;
  sequence: number[]; // e.g. [1, 2, 3, 4, 5]
  targetEmptyIndices: number[]; // indices to fill
  options: number[]; // pool of cards to select/drag
}
