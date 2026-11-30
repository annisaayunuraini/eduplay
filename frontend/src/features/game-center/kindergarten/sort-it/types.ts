export interface SortableObject {
  id: string;
  name: string;
  category: string; // e.g. "Merah", "Biru" or "Hewan", "Buah"
  icon: string;
}

export interface SortCategory {
  id: string;
  name: string;
  colorClass: string;
}
