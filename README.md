# Euphoria Bistro web app

Fullstack web application for vietnamese bistro located in Košice, Slovakia. It serves as a public presentation site with the current menu, daily menu, gallery, Google ratings, reviews and a contact form. The project also includes a protected administration site, through which it is possible to manage menu items, daily menus and images of items.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod
- Backend: Node.js, Express, Firebase Admin SDK, node-cron
- Auth: Firebase Authentication (email/password)
- Storage: Firebase Storage (for storing images), Firestore (for storing menu)
- Services: Google Maps API, SerpApi, Resend

## Project Structure

```txt
.
├── client/          
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── server/           
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── server.js
│   ├── package-lock.json
│   └── package.json
└── README.md
```

## Functionality

- public presentational website for customers
- menu with categorization, search and product detail
- daily menu retrieval from backend
- Google rating and reviews synchronized via SerpApi
- admin section on `/eupho-admin`
- daily menu and menu items management
- upload images to Firebase Storage

## How to run

### Backend

```bash
cd server
npm install
npm run dev
```

Backend is running on:

```txt
http://localhost:5000
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Frontend is running on:

```txt
http://localhost:5173
```

Vite proxy sends local `/api` requests to backend defined in `client/vite.config.js`.

## Environment variables

### Frontend `.env`

Create a file:

```txt
client/.env
```

Example:

```env
VITE_API_URL=https://demo-euphoria-server.onrender.com
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_GOOGLE_MAPS_MAP_ID=your_google_maps_map_id
```

### Backend `.env`

Create a file:

```txt
server/.env
```

Example:

```env
PORT=5000
CORS_ORIGIN=http://localhost:5173,https://demo-euphoria.onrender.com
FIREBASE_STORAGE_BUCKET=euphoria-bistro.firebasestorage.app
SERP_API_KEY=your_serpapi_key
GOOGLE_MAPS_DATA_ID=your_google_maps_data_id
RESEND_API_KEY=your_resend_api_key
ADMIN_EMAILS=admin@example.com
```

Backend also expects Firebase service account JSON in:

```txt
server/serviceAccountKey.json
```

## API Endpoints

All routes:

```txt
GET    /
GET    /api/menu
GET    /api/menu/:id
POST   /api/menu
PUT    /api/menu/:id
DELETE /api/menu/:id
GET    /api/daily-menu/today
GET    /api/google-rating/stored
GET    /api/google-reviews/stored
POST   /api/send-email
```