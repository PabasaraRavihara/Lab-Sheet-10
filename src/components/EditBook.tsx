// src/components/EditBook.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBookById, updateBook } from '../services/api';
import { Book } from '../types';

const EditBook: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    if (id) loadBook(id);
  }, [id]);

  const loadBook = async (id: string) => {
    try {
      const response = await getBookById(id);
      setBook(response.data);
    } catch (error) {
      console.error("Error loading book", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (book) setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (book && id) {
      try {
        await updateBook(id, book);
        navigate('/');
      } catch (error) {
        console.error("Error updating book", error);
      }
    }
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2 style={{ marginBottom: '30px' }}>Edit Book</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Title Field */}
        <div className="form-group">
            <label>Title</label>
            <input 
                className="form-input" 
                name="title" 
                value={book.title} 
                onChange={handleChange} 
                required 
            />
        </div>

        {/* Author Field */}
        <div className="form-group">
            <label>Author</label>
            <input 
                className="form-input" 
                name="author" 
                value={book.author} 
                onChange={handleChange} 
                required 
            />
        </div>

        {/* Row: Year and Genre */}
        <div style={{ display: 'flex', gap: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
                <label>Publication Year</label>
                <input 
                    className="form-input" 
                    type="number" 
                    name="publicationYear" 
                    value={book.publicationYear} 
                    onChange={handleChange} 
                    required 
                />
            </div>
            
            <div className="form-group" style={{ flex: 1 }}>
                <label>Genre</label>
                <input 
                    className="form-input" 
                    name="genre" 
                    value={book.genre} 
                    onChange={handleChange} 
                    required 
                />
            </div>
        </div>

        {/* Row: Copies and Shelf Location */}
        <div style={{ display: 'flex', gap: '20px' }}>
            <div className="form-group" style={{ flex: 1 }}>
                <label>Copies Available</label>
                <input 
                    className="form-input" 
                    type="number" 
                    name="copiesAvailable" 
                    value={book.copiesAvailable} 
                    onChange={handleChange} 
                    required 
                />
            </div>

            <div className="form-group" style={{ flex: 1 }}>
                <label>Shelf Location</label>
                <input 
                    className="form-input" 
                    name="shelfLocation" 
                    value={book.shelfLocation || ''} 
                    onChange={handleChange} 
                />
            </div>
        </div>
        
        {/* Buttons */}
        <div style={{ marginTop: '20px' }}>
            <button 
                type="submit" 
                className="btn btn-primary"
            >
                Update Book
            </button>
            
            <button 
                type="button" 
                onClick={() => navigate('/')} 
                className="btn btn-cancel"
            >
                Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default EditBook;