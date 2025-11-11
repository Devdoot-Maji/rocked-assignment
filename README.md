# Rocked Assignment

A simple and scalable backend API built with Node.js, Express, and MySQL. This project provides a foundation for creating RESTful APIs with proper routing, database connectivity, and middleware support.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v24 or higher)
- **npm** (comes with Node.js)
- **MySQL**

## Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd rocked-assignment
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```bash
cp .env.example .env
```

Edit the `.env` file with your values.

## Available Scripts

- **`npm start`** - Start the server in production mode
- **`npm run dev`** - Start the server in development mode with auto-reload (nodemon)
- **`npm test`** - Run tests (not yet configured)

## Troubleshooting

### Database connection failed
- Verify MySQL is running
- Check database credentials in `.env` file
- Ensure the database and tables exist

### Port already in use
- Change the `PORT` in your `.env` file
- Or kill the process using the port
