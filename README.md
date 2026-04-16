# Smart Campus Application

A full-stack application for managing campus services including user authentication, issue reporting, announcements, and resource booking.

## Features

- User Management: Student and Admin login with role-based access control and JWT authentication.
- Issue Reporting: Students can report campus issues, admins can view and update issue statuses.
- Campus Announcements: Admins can create announcements, all users can view them.
- Resource Booking: Book study rooms, labs, or equipment with conflict prevention.

## Tech Stack

- Frontend: ReactJS
- Backend: Node.js with Express
- Database: MySQL

## Setup

1. Install MySQL and create a database named `smart_campus`.
2. Run the SQL script in `database/schema.sql` to create tables.
3. In `backend/.env`, update the MySQL credentials (MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE, MYSQL_PORT).
4. In `backend/`, run `npm install` then `npm run dev`.
5. In `frontend/`, run `npm install` then `npm start`.
6. Access the app at http://localhost:3000