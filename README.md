# Event Management Platform

A full-stack Event Management Platform built with React, Node.js, Express, MySQL, and Sequelize.

## Tech Stack
- **Frontend**: React (Vite), TailwindCSS, Axios
- **Backend**: Node.js, Express, Sequelize (MySQL)
- **Payment**: Stripe (Sandbox)
- **Other**: JWT Auth, PDFKit, QRCode, Multer

## Project Structure
- `/client`: Frontend React Application
- `/server`: Backend Node.js API

## Prerequisites
- Node.js (v18+)
- MySQL Server running

## Setup Instructions

### 1. Database Setup
Create a MySQL database named `event_management_db` (or the application will try to create it).
Update `server/.env` with your DB credentials if they differ from default (root/empty).

### 2. Backend Setup
```bash
cd server
npm install
node seed.js  # Seeds Admin and Organizer users
node server.js
```
Server runs on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Default Credentials
**Admin User**:
- Email: `admin@example.com`
- Password: `admin123`

**Organizer User**:
- Email: `org@example.com`
- Password: `org123`

## Features implemented
- **Authentication**: Register, Login, RBAC (User, Organizer, Admin).
- **Events**: Create, Edit, Publish (Organizer), Validate (Admin), List/Search (Public).
- **Booking**: Reserve tickets, Stripe Payment, Email Confirmation with PDF & QR Code.
- **Dashboards**: 
  - Admin: Statistics, Validate events.
  - Organizer: Manage events.
  - User: View tickets/reservations.
"# Project_PFE" echo "# Project_PFE" 
