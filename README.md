# Hono + PostgreSQL + Bun API

A fast and lightweight REST API built with Hono, PostgreSQL, and Bun runtime.

## Features

- ⚡ **Fast**: Built with Hono and Bun for optimal performance
- 🗄️ **PostgreSQL**: Robust database with connection pooling
- 🔍 **Validation**: Request validation using Zod
- 🛡️ **Error Handling**: Comprehensive error handling and logging
- 🔄 **CORS**: Cross-origin resource sharing enabled
- 📝 **TypeScript**: Full type safety

## Project Structure

```
src/
├── index.ts             # App bootstrap
├── routes/              # Route definitions (Hono routers)
│   └── users.route.ts
├── controllers/         # Request handlers
│   └── users.controller.ts
├── services/            # Business logic, DB queries
│   └── users.service.ts
├── middlewares/         # Auth, logging, validation, etc.
│   ├── cors.ts
│   └── logger.ts
├── utils/               # Helpers (formatters, error handling, etc.)
│   ├── errorHandler.ts
│   └── validation.ts
├── config/              # Env variables, DB connection
│   └── database.ts
├── scripts/             # Database migrations
│   └── migrate.ts
└── types/               # Shared types & interfaces
    └── index.ts
```

## Prerequisites

- [Bun](https://bun.sh/) (latest version)
- PostgreSQL database
- Node.js (for some dependencies)

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd hono-postgres-api
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hono_api
   DB_USER=postgres
   DB_PASSWORD=password
   PORT=3000
   NODE_ENV=development
   ```

4. **Create PostgreSQL database**
   ```sql
   CREATE DATABASE hono_api;
   ```

5. **Run database migrations**
   ```bash
   bun run db:migrate
   ```

6. **Start the development server**
   ```bash
   bun run dev
   ```

## API Endpoints

### 1. Health Check
- **GET** `/` - API status
- **GET** `/health` - Health check

### 2. Users

#### Get All Users
- **GET** `/users`
- **Response:**
```json
{
  "users": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2023-12-19T10:30:00.000Z"
    }
  ]
}
```

#### Create User
- **POST** `/users`
- **Request:**
```json
{
  "name": "New User",
  "email": "newuser@example.com"
}
```
- **Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440004",
  "name": "New User",
  "email": "newuser@example.com",
  "createdAt": "2023-12-19T12:00:00.000Z"
}
```

#### Get User by ID
- **GET** `/users/:id`
- **Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2023-12-19T10:30:00.000Z"
}
```

#### Delete User
- **DELETE** `/users/:id`
- **Response:**
```json
{
  "message": "User deleted successfully"
}
```

## Database Schema

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    uuid VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Development

### Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run start` - Start production server
- `bun run build` - Build the application
- `bun run db:migrate` - Run database migrations

### Error Handling

The API includes comprehensive error handling for:
- Database constraint violations (unique, foreign key, not null)
- Validation errors
- 404 Not Found
- 500 Internal Server Error

### Validation

Request validation is handled using Zod schemas:
- Email format validation
- Required field validation
- UUID format validation for IDs

## Production Deployment

1. **Set production environment variables**
2. **Run database migrations**
   ```bash
   bun run db:migrate
   ```
3. **Start the server**
   ```bash
   bun run start
   ```

## Testing

You can test the API using curl, Postman, or any HTTP client:

```bash
# Get all users
curl http://localhost:3000/users

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com"}'

# Delete a user
curl -X DELETE http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440001
```