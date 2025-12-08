// src/services/api.ts
import axios from 'axios';
import { Book } from '../types';

const API_URL = 'http://localhost:8080/api/books'; // CHANGE THIS to your backend URL

export const getBooks = () => axios.get<Book[]>(API_URL);
export const getBookById = (id: string) => axios.get<Book>(`${API_URL}/${id}`);
export const addBook = (book: Book) => axios.post(API_URL, book);
export const updateBook = (id: string, book: Book) => axios.put(`${API_URL}/${id}`, book);
export const deleteBook = (id: number) => axios.delete(`${API_URL}/${id}`);