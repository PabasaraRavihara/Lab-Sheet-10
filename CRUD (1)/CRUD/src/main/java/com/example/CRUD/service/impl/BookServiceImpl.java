package com.example.CRUD.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.CRUD.model.Book;
import com.example.CRUD.repository.BookRepsitory;
import com.example.CRUD.service.BookService;
import java.util.List;
import java.util.Optional;

@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookRepsitory bookRepository;

    @Override
    public Book addBook(Book book){
        return bookRepository.save(book);
    }

    @Override
    public List<Book> getAllBooks(){
        return bookRepository.findAll();
    }

    @Override
    public Book getBookByID(String id){
        return bookRepository.findById(id).orElse(null);
    }

    @Override
    public Book updateBook(String id, Book updateBook){
        Optional<Book> existing = bookRepository.findById(id);
        if (existing.isPresent()){
            Book book = existing.get();
            book.setTitle(updateBook.getTitle());
            book.setAuthor(updateBook.getAuthor());
            book.setPublicationYear(updateBook.getPublicationYear());
            book.setGenre(updateBook.getGenre());
            book.setShelfLocation(updateBook.getShelfLocation());
            book.setCopies(updateBook.getCopies());
            return bookRepository.save(book);
        }
        return null;
    }

    @Override
    public void deleteBook(String id){
        bookRepository.deleteById(id);
    }

    @Override
    public List<Book> findByPublicationYear(int year){
        return bookRepository.findByPublicationYear(year);
    }

    @Override
    public String getBookGenreById(String id){
        return bookRepository.findById(id).map(Book::getGenre).orElse(null);
    }

    @Override
    public void deleteBookByPublicationYear(int year){
        List<Book> books = bookRepository.findByPublicationYear(year);
        bookRepository.deleteAll(books);
    }
}