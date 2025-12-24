# Equipment Tracker

A simple web application to manage equipment inventory with CRUD (Create, Read, Update, Delete) operations.

## Features

- View all equipment in a table format
- Add new equipment
- Edit existing equipment
- Delete equipment
- Form validation
- Equipment fields:
  - Name (text)
  - Type (dropdown: Machine, Vessel, Tank, Mixer)
  - Status (dropdown: Active, Inactive, Under Maintenance)
  - Last Cleaned Date (date picker)

## Tech Stack

- **Frontend**: React (Vite)
- **Backend**: Node.js with Express
- **Database**: JSON file storage

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## How to Run Locally

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Start the Backend Server

```bash
npm start
```

The server will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### 3. Install Frontend Dependencies

Open a new terminal window:

```bash
cd client
npm install
```

### 4. Start the Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 5. Open in Browser

Navigate to `http://localhost:3000` in your web browser.

## Project Structure

```
equipment-tracker/
├── server/
│   ├── index.js          # Express server and API routes
│   ├── package.json      # Server dependencies
│   └── data/
│       └── equipment.json # JSON database file (created automatically)
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EquipmentTable.jsx  # Table component
│   │   │   └── EquipmentForm.jsx   # Form component
│   │   ├── App.jsx       # Main app component
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Global styles
│   ├── index.html
│   ├── package.json      # Client dependencies
│   └── vite.config.js    # Vite configuration
└── README.md
```

## API Endpoints

- `GET /api/equipment` - Get all equipment
- `POST /api/equipment` - Add new equipment
- `PUT /api/equipment/:id` - Update equipment
- `DELETE /api/equipment/:id` - Delete equipment

## Assumptions Made

1. Equipment data is stored in a JSON file for simplicity (no database setup required)
2. Equipment IDs are generated using timestamps
3. Date format follows ISO standard (YYYY-MM-DD)
4. No authentication is required (as per requirements)
5. Server runs on port 5000 and client on port 3000

## What I Would Improve If I Had More Time

1. **Search and Filter**: Add search functionality to filter equipment by name, type, or status
2. **Sorting**: Add column sorting to the table
3. **Mobile Responsiveness**: Improve the UI for mobile devices
4. **Better Error Handling**: More user-friendly error messages and loading states
5. **Pagination**: If the equipment list grows large, add pagination
6. **Date Validation**: Add validation to ensure last cleaned date is not in the future
7. **Confirmation Dialogs**: Better confirmation UI for delete operations
8. **Database**: Migrate from JSON file to a proper database (PostgreSQL, MySQL, or MongoDB) for better scalability
9. **Unit Tests**: Add tests for components and API endpoints
10. **Input Sanitization**: Add more robust input validation and sanitization

## Notes

- The equipment data is stored in `server/data/equipment.json`
- The file is created automatically when you first start the server
- Make sure both servers (backend and frontend) are running simultaneously

