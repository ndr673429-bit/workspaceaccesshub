# WorkspaceAccessHub Backend
This is the backend part of WorkspaceAccessHub.
It is a Spring Boot REST API project.  
It uses Spring Security with JWT authentication and role-based authorization.
## Technologies Used
- Java
- Spring Boot
- Spring Security
- JWT
- Refresh Token
- Spring Data JPA
- SQL Server
- Maven

## Main Features
- Login system
- JWT access token
- Refresh token
- Role-based access
- Admin and User roles
- Admin can manage users
- Admin can create and delete announcements
- Users can view announcements
- Users can send requests
- Admin can accept or reject requests

## Roles
The system has two roles:
ADMIN
USER

##Authentication Flow
User sends email and password to login.
Backend checks the email and password.
If login is correct, backend returns:
access token
refresh token
user information
Frontend sends the access token with protected requests.
If the access token expires, frontend sends the refresh token.
Backend checks the refresh token and returns a new access token.

##Authorization
The backend protects routes based on roles.
/api/auth/**
Public
/api/admin/**
Only ADMIN
/api/user/**
Only USER
/api/announcements/**
ADMIN and USER

##Important Endpoints
###Auth: 
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
###Admin Users:
GET    /api/admin/users
POST   /api/admin/users
PUT    /api/admin/users/{id}
DELETE /api/admin/users/{id}
###Announcements:
GET    /api/announcements
POST   /api/admin/announcements
DELETE /api/admin/announcements/{id}
###Requests:
POST /api/user/requests
GET  /api/user/requests
GET /api/admin/requests
PUT /api/admin/requests/{id}/status

##Database
The project uses SQL Server.
###Main tables:
users
refresh_token
announcements
requests

##Demo Accounts
###Admin
Email: admin@workspacehub.com
Password: admin123
###User
Email: user@workspacehub.com
Password: user123

##How to Run
Open the backend project in Spring Tool Suite.
Make sure SQL Server is running.
Check database settings in application.properties.
Run the project as Spring Boot App.
Backend will run on:
http://localhost:8080

##What I Learned
In this project, I learned the basics of Spring Security.
I learned how authentication works using email and password.
I learned how passwords are encoded using BCrypt before saving them in the database.
I learned how JWT access tokens are used to protect REST APIs.
I also learned how refresh tokens can be used to create a new access token when the old access token expires.
I also learned the difference between:
401 Unauthorized
403 Forbidden
401 means the user is not authenticated or the token is invalid.
403 means the user is authenticated but does not have permission.
