# LibraHub — Library Management System

A modern web application for managing library books, members, and borrow/return transactions.

## Features

- **Dashboard** — Overview of books, members, active loans, and overdue items
- **Books** — Add, edit, delete, and search books by title, author, or ISBN
- **Members** — Register and manage library members
- **Borrow & Return** — Issue books to members and process returns with due-date tracking

## Tech Stack

- **Backend:** Node.js, Express, SQLite (better-sqlite3)
- **Frontend:** HTML, CSS, JavaScript (vanilla)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)

### Installation

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The database is created automatically on first run with sample books and members.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Dashboard stats and recent loans |
| GET/POST | `/api/books` | List or add books |
| GET/PUT/DELETE | `/api/books/:id` | Get, update, or delete a book |
| GET/POST | `/api/members` | List or add members |
| GET/PUT/DELETE | `/api/members/:id` | Get, update, or delete a member |
| GET | `/api/transactions` | List borrow/return transactions |
| POST | `/api/transactions/borrow` | Borrow a book |
| POST | `/api/transactions/return/:id` | Return a book |

## Project Structure

```
LibraryManagementSystem/
├── server.js              # Express server
├── database/
│   └── db.js              # SQLite setup and seed data
├── routes/
│   ├── books.js
│   ├── members.js
│   └── transactions.js
└── public/
    ├── index.html
    ├── css/style.css
    └── js/app.js
```
