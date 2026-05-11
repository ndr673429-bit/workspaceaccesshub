# WorkspaceAccessHub Frontend
This is the frontend part of WorkspaceAccessHub.
It is a React application that connects to the Spring Boot backend using REST APIs.
## Technologies Used
- React
- Vite
- React Router
- Axios
- Context API
- CSS
- Lucide React Icons
## Main Features
- Login page
- Admin dashboard
- User dashboard
- Protected routes
- Role-based navigation
- Admin can manage users
- Admin can manage announcements
- Admin can manage requests
- User can view announcements
- User can send and view requests
## Authentication
After login, the backend returns:
accessToken
refreshToken
user
The frontend stores them in localStorage.
The access token is sent with protected requests.
Example:
Authorization: Bearer accessToken
## Axios Interceptor
The project uses an Axios interceptor.
It does these things:
Adds the access token to every protected request.
Checks if the backend returns 401.
If access token is expired, it sends refresh token to backend.
If refresh token is valid, it gets a new access token.
If refresh token is invalid or expired, it logs out the user.
## Protected Routes
The frontend checks the logged-in user role.
ADMIN can access /admin
USER can access /user
If the user is not logged in, he is redirected to login page.
## Pages
### Login Page
The user enters email and password.
### Admin Pages
/admin
/admin/users
/admin/announcements
/admin/requests

### Admin can:
view dashboard
add, edit, and delete users
create and delete announcements
view all requests
accept or reject requests

### User Pages
/user
/user/announcements
/user/requests

### User can:
view dashboard
view announcements
create request
view own requests

## Demo Accounts
### Admin
Email: admin@workspacehub.com
Password: admin123
### User
Email: user@workspacehub.com
Password: user123
## How to Run
Open the frontend project in VS Code.
Install dependencies:
npm install
Run the project:
npm run dev
Open the frontend URL:
http://localhost:5173
or the port shown in the terminal.

## Important Note
The backend must be running before using the frontend.
Backend URL:
http://localhost:8080

## What I Learned
In this frontend project, I learned how React connects to a REST API backend.
I learned how to send HTTP requests using Axios.
I learned how to store login data in localStorage.
I learned how to use Context API to keep the logged-in user in the app.
I also learned how to protect pages based on user role.
This project helped me understand how frontend and backend work together in a real fullstack application.