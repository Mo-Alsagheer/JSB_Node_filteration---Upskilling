<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Project: Library API (NestJS Upskilling)

This project is a Library Management API built using [NestJS](https://nestjs.com/). It has been developed to manage books and categories, utilizing a robust stack with **TypeORM** and **PostgreSQL**.

## Features

- **Category Management**: Create, read, update, and delete categories for books.
- **Book Management**: Manage library books and associate them with existing categories.
- **Database Integration**: Powered by PostgreSQL and TypeORM for strict data modeling and object-relational mapping.
- **Validation**: Built-in validation using `class-validator` and `class-transformer`.

## Prerequisites

Before you start, make sure you have the following installed:
- [Node.js](https://nodejs.org/en/)
- [PostgreSQL](https://www.postgresql.org/) (Running on `localhost:5432` with username `postgres`, password `password`, and database `library` as per dev config)

## Project Setup

Clone the repository and install dependencies:

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Core Technologies

- **[NestJS](https://nestjs.com/)**: Progressive Node.js framework for building efficient, reliable and scalable server-side applications.
- **[TypeORM](https://typeorm.io/)**: ORM that runs in NodeJS and creates robust database architectures.
- **[PostgreSQL](https://www.postgresql.org/)**: Powerful, open-source object-relational database system.
- **[class-validator](https://github.com/typestack/class-validator) & [class-transformer](https://github.com/typestack/class-transformer)**: For automatic data validation and transformation of incoming requests.

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).
