# Todo List Application

A full-stack todo list application built with React (frontend) and Express.js (backend) with MySQL database.

## 🚀 Features

- **User Authentication**: Sign up and login functionality with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Priority Levels**: Assign different priority levels to tasks
- **Status Tracking**: Track task completion status
- **Task History**: Keep track of task modifications
- **Responsive Design**: Modern UI that works on all devices

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **Day.js** - Date manipulation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL2** - MySQL driver
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
todo-list-app/
├── src/
│   ├── components/     # React components
│   ├── assets/         # Static assets
│   └── main.jsx        # App entry point
├── public/             # Public assets
└── package.json        # Frontend dependencies

todo-list-backend/
├── config/             # Database configuration
├── controller/         # Route controllers
├── middleware/         # Custom middleware
├── model/             # Sequelize models
├── routes/            # API routes
└── package.json       # Backend dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd todo-list-app
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd todo-list-app
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../todo-list-backend
   npm install
   ```

4. **Set up Environment Variables**
   
   Create a `.env` file in the `todo-list-backend` directory:
   ```env
   TOKEN_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   EXPIRES_IN=24h
   DB_NAME=todo_list_db
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_HOST=localhost
   DB_PORT=3306
   PORT=3000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

5. **Set up MySQL Database**
   ```sql
   CREATE DATABASE todo_list_db;
   ```

6. **Start the Backend Server**
   ```bash
   cd todo-list-backend
   npm run dev
   ```

7. **Start the Frontend Development Server**
   ```bash
   cd todo-list-app
   npm run dev
   ```

8. **Open your browser**
   Navigate to `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/login` - User login
- `POST /api/users` - Create new user

### Task Endpoints
- `POST /api/tasks` - Create new task (requires auth)
- `GET /api/getTasks/:user_id/:status_id` - Get tasks by user and status (requires auth)
- `PUT /api/completeTask/:task_id` - Mark task as completed
- `PUT /api/deleteTask/:task_id` - Soft delete task

### Other Endpoints
- `POST /api/statuses` - Create new status
- `POST /api/priorities` - Create new priority
- `POST /api/task-history` - Create task history entry

## 🔧 Available Scripts

### Frontend (todo-list-app)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (todo-list-backend)
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 🗄️ Database Schema

The application uses the following main tables:
- **Users** - User accounts and authentication
- **Tasks** - Todo items with descriptions and metadata
- **Statuses** - Task status (pending, completed, etc.)
- **Priorities** - Task priority levels
- **TaskHistory** - Audit trail for task modifications

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation and sanitization
- Soft delete for data integrity

## 🚀 Deployment

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service

### Backend Deployment
1. Set production environment variables
2. Use a process manager like PM2: `pm2 start index.js`
3. Set up a reverse proxy (nginx) if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Muhammad Ali Bhutto - [Your GitHub](https://github.com/malibhutto)

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js community
- Sequelize ORM team
