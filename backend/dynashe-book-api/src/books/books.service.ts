import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from "uuid";
import { Book } from './book.interface';
import { CreateBookDto } from './create-book.dto';

@Injectable()
export class BooksService {
    // properties
    private books: Book[] = [];
    
    // methods
    create(dto: CreateBookDto): Book {
        // create a unique id
        const id = uuidv4();

        // create new book
        const newBook: Book = {
            id: id,
            ...dto,
            available: dto.available ?? true,
        };
        
        // push the book to books
        this.books.push(newBook);
        return newBook;
    }

    findAll(): Book[] {
        return this.books;
    }

    findOne(id: string): Book {
        const book = this.books.find(b => b.id === id);
        if (!book) {
            throw new Error(`Book with id ${id} not found`);
        }
        return book;
    }

    update(id: string, dto: CreateBookDto): Book {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Book with id ${id} not found`);
        }
        const updatedBook: Book = {
            id,
            ...dto,
            available: dto.available ?? this.books[index].available,
        };
        this.books[index] = updatedBook;
        return updatedBook;
    }

    remove(id: string): void {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Book with id ${id} not found`);
        }
        this.books.splice(index, 1);
    }
} // endof class
