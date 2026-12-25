# todo-list-app
A full-stack todo list application with notification functionality, built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## Features

- Create, read, update, and delete tasks
- Organize tasks by past, present, and future dates
- Filter tasks by category
- Set task priorities and due dates
- Receive notifications for upcoming tasks
- User authentication (signup, login, logout)
- Responsive design for mobile and desktop
- Dark/light theme toggle

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Other**: Moment.js for date handling

## Project Structure

```
todo-list-app/
├── config/
│   ├── db.js           # Database connection configuration
│   └── seed.js         # Database seeding functionality
├── controllers/
│   └── NotificationController.js  # Notification logic
├── middleware/
│   └── auth.js         # Authentication middleware
├── models/
│   ├── Task.js         # Task data model
│   ├── User.js         # User data model
│   └── validation.js   # Data validation schemas
├── public/
│   ├── css/
│   │   └── styles.css  # Application styles
│   ├── js/
│   │   ├── api-service.js        # API communication service
│   │   ├── app.js                # Main application logic
│   │   └── notification-service.js # Notification handling
│   └── index.html      # Main HTML file
├── routes/
│   ├── notifications.js # Notification routes
│   ├── tasks.js        # Task management routes
│   └── users.js        # User authentication routes
├── .env                # Environment variables
├── package.json        # Project dependencies
└── server.js           # Express server setup
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file with the following variables:
   ```
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```
   node server.js
   ```
5. Access the application at `http://localhost:3000`

## MongoDB Setup

The application requires MongoDB. You can either:

1. Install MongoDB locally and use `mongodb://localhost:27017/todo-list-app` as your connection string
2. Use MongoDB Atlas (cloud-based) and use the provided connection string

## API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PUT /api/tasks/:id/toggle` - Toggle task completion status

### Users

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login a user
- `GET /api/users/me` - Get current user profile

### Notifications

- `GET /api/notifications/due` - Get all due tasks for notifications
- `GET /api/notifications/user/:userId` - Get due tasks for a specific user
- `POST /api/notifications/mark-sent/:taskId` - Mark a notification as sent

## Frontend Features

- Responsive design for all screen sizes
- Dark/light theme toggle
- Task filtering by time period (past, present, future)
- Task filtering by category
- Task creation with title, due date, time, category, and priority
- Task editing and deletion
- Browser notifications for upcoming tasks
- In-app notifications for task actions

## Deployment

The application can be deployed to any Node.js hosting platform such as:

- Heroku
- Vercel
- Netlify
- AWS Elastic Beanstalk
- DigitalOcean App Platform

Make sure to set the environment variables in your hosting platform's dashboard.

## License

This project is licensed under the MIT License.
