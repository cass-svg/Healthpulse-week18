# HealthPulse: An Integrated Community Health Record and Inventory Database System

## Project Overview
HealthPulse is a web-based system designed to organize community patient information and consultation records. It helps make health record management more organized and accessible.

## Live Website
https://healthpulse-week18.vercel.app/

## Technologies Used
- React.js and Vite
- Node.js
- Express.js
- PostgreSQL
- Supabase

## Features
- Add, view, edit, and delete consultation records
- Search and filter consultations
- View consultation details
- Add and manage patient information
- Search patient records
- Validate required form fields

## Project Structure
- `client/` – Frontend application
- `server/` – Backend API
- `database/` – Database SQL files
- `REFLECTION.md` – Project reflection

## Setup Instructions

### Frontend
```bash
cd client
npm install
npm run dev
```

### Backend
Open another terminal:
```bash
cd server
npm install
node server.js
```

### Database Configuration
Create a `.env` file inside the `server` folder and configure your Supabase PostgreSQL connection:

```env
DATABASE_URL=your_database_connection_string
```

Keep your actual database credentials private.

## Database
HealthPulse uses PostgreSQL hosted on Supabase.

## Project
HealthPulse Week 18 Final Project
