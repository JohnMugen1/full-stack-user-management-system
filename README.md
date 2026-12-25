# VitalBliss User Management

A full-stack user management app. Create, view, edit and delete users through a responsive React interface backed by an Express and MySQL API.

## Features

- Create users with validation (name and email required, unique email)
- View all users in a responsive table (rows become cards on mobile)
- Edit users inline and delete them with confirmation
- REST API with proper status codes (200, 201, 400, 404, 409, 500)

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Axios, CSS |
| Backend | Node.js, Express |
| Database | MySQL with Sequelize ORM |

## Project Structure

```
user-management/
├── config/
│   └── connection.js        # Sequelize database connection
├── controllers/
│   └── userController.js    # createUser, getAllUsers, updateUser, deleteUser
├── models/
│   └── user.js              # User model (users table)
├── routes/
│   └── userRoutes.js        # API routes
├── views/                   # React frontend (Vite)
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── components/
│           ├── CreateUser.jsx
│           └── UserDetails.jsx
├── server.js                # Express entry point
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [MySQL](https://dev.mysql.com/downloads/) running locally

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/JohnMugen1/user-management.git
cd user-management
```

### 2. Create the database

```sql
CREATE DATABASE users_db;
```

### 3. Add your database settings

Create `config/config.json` (it is git-ignored, so your password stays private):

```json
{
  "username": "root",
  "password": "your_mysql_password",
  "database": "users_db",
  "host": "localhost",
  "dialect": "mysql"
}
```

### 4. Start the backend

```bash
npm install
npm start
```

The API runs on `http://localhost:3001`. Tables are created automatically on first start.

### 5. Start the frontend

In a second terminal:

```bash
cd views
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

Base URL: `http://localhost:3001/users`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/createUser` | Create a user |
| GET | `/` | Get all users |
| PUT | `/:id` | Update a user |
| DELETE | `/:id` | Delete a user |

**Example request body (POST):**

```json
{
  "name": "Jane Wanjiru",
  "email": "jane@example.com",
  "age": 28,
  "city": "Nairobi"
}
```

**Status codes:**

| Code | Meaning |
|---|---|
| 200 / 201 | Success / created |
| 400 | Validation failed |
| 404 | User not found |
| 409 | Email already exists |
| 500 | Server error |

## Database Schema

**users**

| Column | Type | Notes |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| name | STRING | Required |
| email | STRING | Required, unique |
| age | INTEGER | Optional |
| city | STRING | Optional |
| createdAt / updatedAt | DATETIME | Added by Sequelize |

## Roadmap

- Pagination for large user lists
- Orders and Sales tables with relationships
- React Router for multiple pages
- Authentication

## Author

**John Mugendi Kinyua**
GitHub: [JohnMugen1](https://github.com/JohnMugen1)
