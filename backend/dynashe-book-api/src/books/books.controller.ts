import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateBookDto } from './create-book.dto';
import type { Book } from './book.interface';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {

    
  constructor(private readonly bookService:BooksService){}
    
  @Post()
  create(@Body() dto: CreateBookDto): Book {

    // dto is now fully typed and validated ✓
    return this.bookService.create(dto);
  }

  @Get()
  findAll(): Book[] {
    //  method to retrieve all books for testing purposes
    return this.bookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Book {
    // method to retrieve a single book by ID for testing purposes
    return this.bookService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateBookDto): Book {
    // method to update a book by ID for testing purposes
    return this.bookService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    // method to remove a book by ID for testing purposes
    return this.bookService.remove(id);
  }
  }
