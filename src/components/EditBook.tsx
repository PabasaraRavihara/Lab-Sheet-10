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
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h3>Edit Book</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label>Title <input name="title" value={book.title} onChange={handleChange} /></label>
        <label>Author <input name="author" value={book.author} onChange={handleChange} /></label>
        <label>Year <input name="publicationYear" type="number" value={book.publicationYear} onChange={handleChange} /></label>
        <label>Genre <input name="genre" value={book.genre} onChange={handleChange} /></label>
        <label>Copies <input name="copiesAvailable" type="number" value={book.copiesAvailable} onChange={handleChange} /></label>
        <label>Shelf <input name="shelfLocation" value={book.shelfLocation || ''} onChange={handleChange} /></label>
        
        <div style={{ marginTop: '10px' }}>
            <button type="submit" style={{ backgroundColor: '#4a90e2', color: 'white', padding: '8px 16px', border: 'none' }}>Update</button>
            <button type="button" onClick={() => navigate('/')} style={{ marginLeft: '10px' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditBook;