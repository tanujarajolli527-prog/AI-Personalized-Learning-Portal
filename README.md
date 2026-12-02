
# AI-Powered Personalized Learning Portal

## Project Overview

The AI-Powered Personalized Learning Portal is a web-based platform designed to provide students with a personalized learning experience using Artificial Intelligence.

## Project Objectives

- Provide personalized learning recommendations.
- Help students understand difficult topics using AI.
- Track student learning progress.
- Provide quizzes and assessments.

## Technology Stack

### Currently Used
- Frontend: React.js
- Frontend Tool: Vite
- Styling: Tailwind CSS
- Backend: Node.js and Express.js
- Database: MongoDB Atlas
- ODM: Mongoose
- Authentication: bcryptjs
- Version Control: Git and GitHub
- Code Editor: Visual Studio Code

### Planned Technology
- AI Integration: Gemini API

## Implemented Features

1. User Registration
2. User Login
3. Password Hashing
4. MongoDB User Data Storage
5. Student Dashboard
6. Dashboard Navigation
7. Logout Functionality

## Planned Features

1. Course Management
2. Lesson Management
3. Quiz and Assessment
4. AI Tutor
5. Personalized Recommendations
6. Learning Progress Tracking
7. Notes and Bookmarks

## Project Structure

```text
AI-Personalized-Learning-Portal/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   └── services/
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── server.js
├── docs/
├── README.md
└── .gitignore
```

## Running the Project

### 1. Backend Setup

Open a terminal and run:

```bash
cd backend
node server.js
```

Backend runs on:

`http://localhost:5000`

### 2. Frontend Setup

Open another terminal and run:

```bash
cd frontend
npx vite --host 0.0.0.0
```

Frontend runs at:

`http://localhost:5173`

## Project Status

### Completed
- Project structure setup
- Requirements analysis
- Backend authentication API
- MongoDB Atlas integration
- React frontend setup
- Login and Registration pages
- Student Dashboard
- Basic navigation and logout

### In Progress
- UI improvements
- Persistent login sessions
- Dashboard feature development

### Upcoming Work
- Course Management
- AI Tutor integration
- Quiz and Assessment
- Learning Progress Tracking
- Personalized Recommendations

## Documentation

- Project Modules: `docs/module-identification.md`
- System Architecture: `docs/architecture.md`
- Requirements Analysis: Available in the docs folder.

## Conclusion

This project aims to make learning more personalized, interactive, and accessible for students. The current implementation establishes the authentication system and initial student dashboard. Further modules will be developed in upcoming stages.


## Course Listing and Enrollment System

### Implemented Features

- Created Course MongoDB Model.
- Implemented Course Controller and Routes.
- Integrated Course APIs with the backend.
- Added three sample courses to MongoDB.
- Displayed available courses on the Dashboard.
- Created Enrollment Model and Enrollment API.
- Allowed students to enroll in multiple courses.
- Prevented duplicate enrollment in the same course.

### Testing

- Verified course listing from MongoDB.
- Tested successful course enrollment.
- Tested duplicate enrollment prevention.
- Tested enrollment using different student accounts.

### Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose

## Database Design and CRUD Operations

### Database Models
- User: Stores student details and authentication information.
- Course: Stores course title, description, category, level and duration.
- Enrollment: Stores student-course enrollment relationships.

### Database Integration
- MongoDB Atlas integrated using Mongoose.
- Database connection configured using environment variables.
- Schema validation and timestamps implemented.

### Course CRUD Operations
- Create: Add new courses.
- Read: Fetch all available courses.
- Update: Modify existing course details.
- Delete: Remove courses from the database.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Fetch all courses |
| POST | /api/courses | Create a course |
| PUT | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Delete a course |

### Testing
- GET API tested successfully.
- POST API tested successfully.
- PUT API tested successfully.
- DELETE API tested successfully.