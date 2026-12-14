# HealthPulse: An Integrated Community Health Record and Inventory Database System

## Project Description
HealthPulse is a web-based community health record system designed to help manage patient information and consultation records. It provides a centralized database for organizing health records in the community.

## Technologies Used
- React.js
- Vite
- Node.js
- Express.js
- PostgreSQL
- Supabase

## Main Features
- View consultation records
- Add new consultation records
- Edit and update consultation records
- Delete consultation records
- Search and filter consultations
- View consultation details
- Manage patient information
- Search patient records
- Validate required information

## Project Structure
- `client/` – React frontend
- `server/` – Express backend and API
- `database/` – Database SQL files

## Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/cass-svg/Healthpulse-week18.git
```

### 2. Install frontend dependencies
```bash
cd client
npm install
```

### 3. Start the frontend
```bash
npm run dev
```

### 4. Install backend dependencies
Open another terminal:
```bash
cd server
npm install
```

### 5. Configure environment variables
Create a `.env` file inside the `server` folder and add your PostgreSQL connection string:

```env
DATABASE_URL=your_supabase_connection_string
```

Never upload your actual database credentials to GitHub.

### 6. Start the backend
```bash
node server.js
```

## Database
The project uses PostgreSQL hosted on Supabase.

Database SQL files are available in the `database/` folder.

## Developer
HealthPulse Week 18 Final Project
