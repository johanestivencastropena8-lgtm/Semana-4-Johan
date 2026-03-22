export type Level = 'Principiante' | 'Intermedio' | 'Avanzado';
export type Category = 'Hatha' | 'Vinyasa' | 'Yin' | 'Meditación';

export interface YogaSession {
  id: string;
  title: string;
  instructor: string;
  level: Level;
  category: Category;
  price: number;
  duration: number; // en minutos
  isAvailable: boolean;
  image: string;
}

export interface FilterState {
  search: string;
  category: Category | 'All';
  onlyAvailable: boolean;
  maxPrice: number;
}

export type SortOption = 'price-asc' | 'price-desc' | 'title-asc' | 'duration-desc';