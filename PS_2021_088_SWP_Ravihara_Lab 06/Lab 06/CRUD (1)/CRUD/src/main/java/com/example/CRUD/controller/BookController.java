package com.example.CRUD.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.CRUD.model.Book;
import com.example.CRUD.service.BookService;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

    @Autowired
    private BookService service;

    @PostMapping
    public Book addBook(@RequestBody Book book){
        return service.addBook(book);
    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable String id){
        return service.getBookByID(id);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable String id, @RequestBody Book book){
        return service.updateBook(id, book);
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable String id){
        service.deleteBook(id);
    }

    @GetMapping("/year/{year}")
    public List<Book> findByYear(@PathVariable int year){
        return service.findByPublicationYear(year);
    }

    @GetMapping("/{id}/genre")
    public String getGenre(@PathVariable String id){
        return service.getBookGenreById(id);
    }

    @DeleteMapping("/year/{year}")
    public void deleteBook(@PathVariable int year){
        service.deleteBookByPublicationYear(year);
    }
}
