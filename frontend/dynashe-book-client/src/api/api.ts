import axios from "axios";
import type { Book, CreateBookDto } from "./book";

const API = axios.create({
  baseURL: 'http://localhost:3000/books',
});

// Typed API functions
export const getBooks = async (): Promise<Book[]> => {
  const res = await API.get('/');
  return res.data;
};

export const createBook = async (data: CreateBookDto): Promise<Book> => {
  const res = await API.post('/', data);
  return res.data;
};

export const deleteBook = async (id: string): Promise<void> => {
  await API.delete(`/${id}`);
};

export default API;
