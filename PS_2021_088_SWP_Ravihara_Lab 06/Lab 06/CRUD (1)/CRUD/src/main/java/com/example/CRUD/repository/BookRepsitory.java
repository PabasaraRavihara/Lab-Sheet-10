package com.example.CRUD.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.CRUD.model.Book;

import java.util.List;

public interface BookRepsitory extends MongoRepository<Book, String> {
    List<Book> findByPublicationYear(int year);
}
