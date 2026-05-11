export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  available: boolean;
}

export interface CreateBookDto {
  title: string;
  author: string;
  genre: string;
  year: number;
  available?: boolean;
}