import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
// import { Book } from '../../book/entities/book.entity'; // Will be uncommented when Book is created

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  categoryId: string;

  @Column()
  name: string;

  @Column('text')
  description: string;

  // @OneToMany(() => Book, (book) => book.category)
  // books: Book[];
}
