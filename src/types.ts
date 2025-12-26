// src/types.ts
export interface Book {
  id?: number; // Optional because a new book won't have an ID yet
  title: string;
  author: string;
  publicationYear: number;
  genre: string;
  copiesAvailable: number;
  shelfLocation?: string; // Included based on the screenshots
}