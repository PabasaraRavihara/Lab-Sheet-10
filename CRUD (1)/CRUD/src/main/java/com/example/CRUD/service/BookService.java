package com.example.CRUD.service;

import java.util.List;

import com.example.CRUD.model.Book;

public interface BookService {
    Book addBook(Book book);
    List<Book> getAllBooks();
    Book getBookByID(String id);
    Book updateBook(String id, Book book);
    void deleteBook(String id);
    List<Book> findByPublicationYear(int year);
    String getBookGenreById (String id);
    void deleteBookByPublicationYear(int year);
}
