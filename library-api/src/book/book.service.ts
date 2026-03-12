import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';
import { Category } from '../category/entities/category.entity';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async create(createBookDto: CreateBookDto): Promise<Book> {
    const category = await this.categoryRepository.findOne({ where: { categoryId: createBookDto.categoryId } });
    if (!category) {
      throw new NotFoundException(`Category with ID ${createBookDto.categoryId} not found`);
    }

    const book = this.bookRepository.create({
      ...createBookDto,
      category,
    });
    return await this.bookRepository.save(book);
  }

  async findAll(): Promise<Book[]> {
    return await this.bookRepository.find({ relations: ['category'] });
  }

  async findOne(id: string): Promise<Book> {
    const book = await this.bookRepository.findOne({ 
      where: { bookId: id },
      relations: ['category']
    });
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<Book> {
    const book = await this.findOne(id);
    
    if (updateBookDto.categoryId) {
      const category = await this.categoryRepository.findOne({ where: { categoryId: updateBookDto.categoryId } });
      if (!category) {
        throw new NotFoundException(`Category with ID ${updateBookDto.categoryId} not found`);
      }
      book.category = category;
    }

    this.bookRepository.merge(book, updateBookDto);
    return await this.bookRepository.save(book);
  }

  async remove(id: string): Promise<void> {
    const book = await this.findOne(id);
    await this.bookRepository.remove(book);
  }
}
