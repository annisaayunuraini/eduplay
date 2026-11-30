export interface WritingCharacter {
  id: string;
  character: string;
  name: string;
  type: 'NUMBER' | 'ARABIC';
  strokePoints?: { x: number; y: number }[];
}
