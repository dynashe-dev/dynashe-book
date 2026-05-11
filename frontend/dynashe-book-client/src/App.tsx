import React, { useEffect, useState } from 'react';
import type { Book, CreateBookDto } from './api/index.js';
import { getBooks, createBook, deleteBook } from './api/index.js';
import './App.css';

const App: React.FC = () => {
  // State to store the list of books fetched from the API
  const [books, setBooks] = useState<Book[]>([]);
  
  // State to store form input values for adding a new book
  const [form, setForm] = useState<CreateBookDto>({
    title: '',
    author: '',
    genre: '',
    year: new Date().getFullYear(),
  });

  // Function to fetch all books from the API and update the books state
  const fetchBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  // Fetch books when the component first loads
  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle form submission to add a new book
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page reload
    await createBook(form); // Send book data to API
    // Reset form to empty values
    setForm({ title: '', author: '', genre: '', year: new Date().getFullYear() });
    // Refresh the books list to show the newly added book
    fetchBooks();
  };

  // Handle book deletion by ID and refresh the list
  const handleDelete = async (id: string) => {
    await deleteBook(id); // Send delete request to API
    fetchBooks(); // Refresh the books list after deletion
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-16">
          DYNASHE BOOK 📚
        </h1>

        <div className="form-section max-w-2xl mx-auto mb-16">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Add New Book</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Title
                </label>
                <input
                  className="input-field w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter book title"
                  value={form.title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Author
                </label>
                <input
                  className="input-field w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter author name"
                  value={form.author}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm({ ...form, author: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Genre
                </label>
                <input
                  className="input-field w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter book genre"
                  value={form.genre}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm({ ...form, genre: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Year
                </label>
                <input
                  className="input-field w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter publication year"
                  type="number"
                  value={form.year}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm({ ...form, year: parseInt(e.target.value) })
                  }
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary w-full mt-8 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
              >
                Add Book
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">Books Library</h2>
          {books.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600">
              <p className="text-lg text-slate-500 dark:text-slate-400">
                📖 No books yet. Add one to get started!
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {books.map((book) => (
                <div 
                  key={book.id} 
                  className="book-card bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl border border-slate-200 dark:border-slate-700 p-6 transition-all duration-200 hover:translate-y-[-4px]"
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 line-clamp-2">
                    {book.title}
                  </h3>
                  <div className="space-y-3 mb-6 text-sm">
                    <p className="text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">Author:</span>{' '}
                      <span className="text-slate-700 dark:text-slate-300">{book.author}</span>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">Genre:</span>{' '}
                      <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-xs font-medium">
                        {book.genre}
                      </span>
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">Year:</span>{' '}
                      <span className="text-slate-700 dark:text-slate-300">{book.year}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="btn-danger w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;