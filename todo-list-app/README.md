# Todo List App

A modern, responsive todo list application built with React 19, featuring user authentication, real-time task management, and a clean dark theme UI.

## ✨ Features

- **User Authentication**: Secure signup and login with JWT tokens
- **Task Management**: Create, complete, and delete tasks with descriptions
- **Real-time Updates**: Optimistic UI updates with automatic list refresh
- **Responsive Design**: Mobile-friendly interface with dark theme
- **Session Management**: Automatic logout on token expiration
- **Toast Notifications**: User-friendly feedback for all actions

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Styling**: CSS3 with custom dark theme
- **Icons**: React Icons
- **Notifications**: React Toastify
- **Date Handling**: Day.js

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API server running on `http://localhost:3000`

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-list-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📡 API Requirements

The app expects a backend API with the following endpoints:

### Authentication
- `POST /api/users` - User registration
- `POST /api/login` - User login

### Tasks
- `GET /api/getTasks/:userId/:statusId` - Fetch tasks by status
- `POST /api/tasks` - Create new task
- `PUT /api/completeTask/:taskId` - Mark task as complete
- `PUT /api/deleteTask/:taskId` - Delete task

### Request/Response Format

**User Registration:**
```json
{
  "fname": "John",
  "lname": "Doe", 
  "email": "john@example.com",
  "password": "password123"
}
```

**Task Creation:**
```json
{
  "user_id": 1,
  "priority_id": 1,
  "name": "Task title",
  "description": "Task description",
  "due_date": "2026-10-31",
  "status_id": 1
}
```

**Authentication Header:**
```
Authorization: Bearer <jwt_token>
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── AddButton.jsx      # Task creation component
│   ├── InputField.jsx     # Reusable input component
│   ├── List.jsx          # Task list with CRUD operations
│   ├── LogIn.jsx         # Login form
│   ├── ProtectedRoute.jsx # Route guard for authenticated users
│   ├── PublicRoute.jsx   # Route guard for public pages
│   ├── SignUp.jsx        # Registration form
│   └── SignUpBtn.jsx     # Reusable button component
├── App.jsx               # Main app component
├── App.css              # Main styles
├── index.css            # Global styles
└── main.jsx             # App entry point
```

## 🔐 Authentication Flow

1. **Public Routes** (`/`, `/signup`): Redirect to `/home` if user is authenticated
2. **Protected Routes** (`/home`): Redirect to `/` if user is not authenticated
3. **Token Management**: JWT tokens stored in localStorage with automatic cleanup on expiration
4. **Session Expiry**: Automatic logout and redirect on 401 responses

## 🎨 UI Components

- **Dark Theme**: Consistent dark color scheme throughout
- **Responsive Layout**: Mobile-first design with flexbox
- **Interactive Elements**: Hover effects and smooth transitions
- **Loading States**: User feedback during API operations
- **Empty States**: Helpful messages when no tasks exist

## 🔄 State Management

- **Local State**: React hooks for component-level state
- **Persistent Storage**: localStorage for user session and tokens
- **Optimistic Updates**: Immediate UI feedback with API fallback
- **Error Handling**: Graceful degradation when API is unavailable

## 🚨 Error Handling

- **Network Errors**: Fallback to local storage when API is down
- **Authentication Errors**: Automatic logout and redirect
- **Validation Errors**: User-friendly toast notifications
- **Loading States**: Visual feedback during async operations

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

**App won't start:**
- Ensure Node.js version is 16 or higher
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**API connection issues:**
- Verify backend server is running on `http://localhost:3000`
- Check browser console for CORS errors
- Ensure all required API endpoints are implemented

**Authentication problems:**
- Clear localStorage: `localStorage.clear()` in browser console
- Check token expiration in browser dev tools
- Verify JWT token format in network requests

## 🔮 Future Enhancements

- [ ] Task categories and filtering
- [ ] Due date picker and reminders
- [ ] Task priority levels
- [ ] Bulk operations
- [ ] Data export/import
- [ ] Offline support with service workers
- [ ] Push notifications
- [ ] Task sharing between users
