# WorkspaceAccessHub
WorkspaceAccessHub is a fullstack application built using Spring Boot and React.
The project was created as a practice project to learn the basics of Spring Security, authentication, authorization, user roles, and password handling.
## Project Structure
backend/
frontend/
## Main Features
Login system
Authentication and authorization
JWT access token
Refresh token
Role-based access control
Admin and User roles
User management
Announcements system
Requests system
Protected frontend routes
## Backend
The backend is built with Spring Boot.
Backend Technologies
Java
Spring Boot
Spring Security
JWT
Refresh Token
Spring Data JPA
SQL Server
Maven
Backend Features
Login
Password encoding using BCrypt
JWT authentication
Refresh token flow
Role-based authorization
Admin APIs
User APIs
Backend Folder
backend/
The backend folder contains its own README.md file with more details and running instructions.
## Frontend
The frontend is built with React.
Frontend Technologies
React
Vite
React Router
Axios
Context API
CSS
Frontend Features
Login page
Admin dashboard
User dashboard
Admin user management
Announcements pages
Requests pages
Protected routes
Axios interceptor for tokens
Frontend Folder
frontend/
The frontend folder contains its own README.md file with more details and running instructions.
## Roles
The system has two roles:
ADMIN
USER

### Admin Can
View dashboard
Add, edit, and delete users
Create and delete announcements
View all requests
Accept or reject requests
### User Can
View dashboard
View announcements
Create requests
View own requests

## Authentication Flow
User logs in with email and password.
Backend checks the credentials.
If login is correct, backend returns:
access token
refresh token
user information
Frontend stores the tokens.
Frontend sends the access token with protected requests.
If the access token expires, the frontend uses the refresh token to get a new access token.
If the refresh token is expired or invalid, the user is redirected to login.

## Demo Accounts
Admin
Email: admin@workspacehub.com
Password: admin123
User
Email: user@workspacehub.com
Password: user123

## How to Run
### Backend
Open the backend project in Spring Tool Suite.
Make sure SQL Server is running.
Update database settings in application.properties.
Run the Spring Boot application.
Backend runs on:
http://localhost:8080
### Frontend
Open the frontend project in VS Code.
Install dependencies:
npm install
Run the frontend:
npm run dev
Frontend runs on:
http://localhost:5173
or the port shown in the terminal.
## What I Learned
In this project, I learned how Spring Security works in a REST API application.
I learned about:
Authentication
Authorization
Password encoding
JWT access token
Refresh token
Role-based permissions
Protecting backend endpoints
Protecting frontend routes
Connecting React with Spring Boot using REST APIs
