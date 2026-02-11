# Cho Do Cu Admin Panel

This is the administration interface for the Cho Do Cu marketplace.

## Project Structure
- `backend/`: Express.js server connected to the PostgreSQL database.
- `frontend/`: React + Vite application for the admin dashboard.

## Setup & Running

### 1. Backend
```bash
cd backend
npm install
node server.js
```
The backend runs on http://localhost:5001.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will typicaly run on http://localhost:5173.

## Admin Credentials
- **Username**: admin
- **Password**: 123456

## Features
- **User Management**: View all registered users.
- **Order Management**: Track orders, view details, and mark as completed.
- **Product Management**: Change product status (Active/Inactive) and perform soft deletions.
