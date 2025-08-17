# Todo List Backend API

A RESTful API for managing todo lists built with Node.js, Express, and Sequelize ORM.

## Features

- ✅ User management with password hashing
- ✅ Task management with priorities and statuses
- ✅ Task history tracking
- ✅ JWT authentication
- ✅ Database relationships and constraints
- ✅ CORS support
- ✅ Soft delete functionality

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: MySQL
- **Password Hashing**: bcrypt
- **Authentication**: JWT (jsonwebtoken)
- **Environment**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-list-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   TOKEN_SECRET=your_jwt_secret_key_here
   EXPIRES_IN=24h
   ```

4. **Configure database**
   Update the database connection in `config/dbConnect.js`:
   ```javascript
   const sequelize = new Sequelize("todo_list_db", "root", "your_password", {
     host: "localhost",
     port: 3306,
     dialect: "mysql",
   });
   ```

5. **Create MySQL database**
   ```sql
   CREATE DATABASE todo_list_db;
   ```

6. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/login` - User login

### Users
- `POST /api/users` - Create a new user

### Tasks
- `POST /api/tasks` - Create a new task (requires authentication)
- `GET /api/getTasks/:user_id/:status_id` - Get tasks by user and status (requires authentication)
- `PUT /api/completeTask/:task_id` - Mark task as completed
- `PUT /api/deleteTask/:task_id` - Soft delete a task

### Task History
- `POST /api/task-history` - Create task history entry

### Statuses
- `POST /api/statuses` - Create a new status

### Priorities
- `POST /api/priorities` - Create a new priority

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Request/Response Format

### Success Response
```json
{
  "message": "Operation completed successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Data Models

### User
- `id` (Primary Key, Auto Increment)
- `fname` (String, 2-50 characters, required)
- `lname` (String, 2-50 characters, required)
- `email` (String, unique, required, email format)
- `password` (String, hashed, 6-255 characters, required)
- `createdAt`, `updatedAt`, `deletedAt` (timestamps with soft delete)

### Task
- `id` (Primary Key, Auto Increment)
- `user_id` (Foreign Key to User, required)
- `priority_id` (Foreign Key to Priority, required)
- `name` (String, 1-100 characters, required)
- `description` (Text, optional)
- `due_date` (Date, required, must be in the future)
- `status_id` (Foreign Key to Status, required)
- `createdAt`, `updatedAt`, `deletedAt` (timestamps with soft delete)

### TaskHistory
- `id` (Primary Key, Auto Increment)
- `task_id` (Foreign Key to Task, required)
- `user_id` (Foreign Key to User, required)
- `updated_at` (Date, required)
- `description` (Text, required)
- `createdAt`, `updatedAt`, `deletedAt` (timestamps with soft delete)

### Status
- `id` (Primary Key, Auto Increment)
- `name` (String, unique, enum: pending, in_progress, completed, cancelled)
- `createdAt`, `updatedAt`, `deletedAt` (timestamps with soft delete)

### Priority
- `id` (Primary Key, Auto Increment)
- `name` (String, unique, enum: low, medium, high, urgent)
- `createdAt`, `updatedAt`, `deletedAt` (timestamps with soft delete)

## Database Relationships

- User has many Tasks
- User has many TaskHistory
- Task belongs to User
- Task has many TaskHistory
- Task belongs to Priority
- Task belongs to Status
- TaskHistory belongs to Task
- TaskHistory belongs to User

## Validation Rules

### User
- `fname`, `lname`: 2-50 characters, required
- `email`: Valid email format, unique, required
- `password`: 6-255 characters, required (hashed with bcrypt)

### Task
- `name`: 1-100 characters, required
- `description`: Optional text field
- `due_date`: Must be a valid date in the future
- `user_id`, `priority_id`, `status_id`: Must reference existing records

### Status
- `name`: Must be one of: pending, in_progress, completed, cancelled

### Priority
- `name`: Must be one of: low, medium, high, urgent

## Error Handling

The API includes error handling for:
- Database connection errors
- Validation errors (handled by Sequelize)
- Authentication errors (401, 403)
- Server errors (500)

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not implemented yet)

### Database Sync
The database automatically syncs with model changes using `sequelize.sync()`.

## Security Features

- Password hashing with bcrypt
- JWT authentication
- CORS configuration
- Environment variable protection
- SQL injection prevention (Sequelize ORM)
- Soft delete functionality

## Current Limitations

- No input validation middleware
- No rate limiting
- No password complexity requirements
- No email verification
- Limited error handling
- No comprehensive testing
- Hardcoded database configuration
- Missing ownership checks on some endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License
