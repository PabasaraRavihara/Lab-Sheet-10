// src/components/AddBook.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../services/api';
import { Book } from '../types';

const AddBook: React.FC = () => {
  const navigate = useNavigate();
  const [book, setBook] = useState<Book>({
    title: '', author: '', publicationYear: 2024, genre: '', copiesAvailable: 1, shelfLocation: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addBook(book);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2 style={{ marginBottom: '30px' }}>Add Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label>Title</label>
            <input className="form-input" name="title" value={book.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
            <label>Author</label>
            <input className="form-input" name="author" value={book.author} onChange={handleChange} required />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
                <label>Publication Year</label>
                <input className="form-input" type="number" name="publicationYear" value={book.publicationYear} onChange={handleChange} required />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
                <label>Genre</label>
                <input className="form-input" name="genre" value={book.genre} onChange={handleChange} required />
            </div>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
             <div className="form-group" style={{ flex: 1 }}>
                <label>Copies Available</label>
                <input className="form-input" type="number" name="copiesAvailable" value={book.copiesAvailable} onChange={handleChange} required />
            </div>
             <div className="form-group" style={{ flex: 1 }}>
                <label>Shelf Location</label>
                <input className="form-input" name="shelfLocation" value={book.shelfLocation} onChange={handleChange} />
            </div>
        </div>
        
        <div style={{ marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary">Save Book</button>
            <button type="button" className="btn btn-cancel" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;