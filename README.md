# Dish Management Dashboard

A production-grade full stack dashboard for managing dish publish status. The app uses a clean backend architecture, MongoDB persistence, React Query state management, optimistic updates, and Socket.IO broadcasts so every connected dashboard updates without refresh.

## Features

- MongoDB-backed dish storage with unique `dishId` indexing.
- Seed script that downloads the public JSON source and skips duplicate dishes.
- REST APIs with controller, service, repository, validation, and centralized error handling layers.
- Realtime `dish:updated` events using Socket.IO.
- Responsive React dashboard with search, status filters, name sorting, pagination, dark mode, lazy image loading, skeletons, error and empty states.
- Reusable Axios API client, React Query hooks, toast notifications, and typed frontend models.
- Docker Compose for MongoDB, backend, and frontend.
- Deployment-ready environment setup for Vercel, Render, and MongoDB Atlas.

## Folder Structure

```text
DishManagementDashboard/
  backend/
    src/
      config/
      database/
      controllers/
      routes/
      middlewares/
      models/
      services/
      repositories/
      validators/
      socket/
      constants/
      types/
      utils/
      scripts/seed/
      app.ts
      server.ts
  frontend/
    src/
      assets/
      components/
      layouts/
      pages/
      hooks/
      context/
      services/
      api/
      routes/
      types/
      constants/
      utils/
      styles/
      App.tsx
      main.tsx
  docker-compose.yml
  README.md
```

## Tech Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, React Router DOM, Axios, TanStack React Query, Socket.IO Client.
- Backend: Node.js, Express.js, TypeScript, Socket.IO.
- Database: MongoDB, Mongoose.
- Tooling: Docker, Docker Compose, ESLint, Prettier, Husky, dotenv.

## Environment Variables

Backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/dish-dashboard
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Local Setup

Install dependencies:

```bash
cd DishManagementDashboard/backend
npm install

cd ../frontend
npm install
```

Start MongoDB locally or run the Docker MongoDB service. Then seed and run each app:

```bash
cd backend
npm run seed
npm run dev
```

```bash
cd frontend
npm run dev
```

Frontend runs at `http://localhost:5173`; backend runs at `http://localhost:5000`.

## Docker

Run the complete stack:

```bash
docker compose up --build
```

Seed the database inside the backend container:

```bash
docker compose exec backend npm run seed
```

## API Documentation

### Health Check

```http
GET /api/health
```

### Get Dishes

```http
GET /api/dishes
```

Response:

```json
{
  "success": true,
  "message": "Dishes fetched successfully",
  "data": []
}
```

### Toggle Dish Publish Status

```http
PATCH /api/dishes/:id/toggle
```

Response:

```json
{
  "success": true,
  "message": "Dish updated successfully",
  "data": {
    "id": "mongo-document-id",
    "dishId": 1,
    "dishName": "Dish name",
    "imageUrl": "https://example.com/image.jpg",
    "isPublished": true,
    "createdAt": "2026-06-26T00:00:00.000Z",
    "updatedAt": "2026-06-26T00:00:00.000Z"
  }
}
```

Errors use the same shape:

```json
{
  "success": false,
  "message": "Dish not found",
  "data": null
}
```

Status codes covered include `400`, `401`, `404`, `409`, and `500`.

## Backend Request Flow

`Route -> Validation Middleware -> Controller -> Service -> Repository -> MongoDB -> Service DTO -> Controller Response`.

Controllers only coordinate HTTP input/output. Business rules live in services, database access lives in repositories, and all thrown errors are normalized by centralized middleware.

## Frontend Flow

`DashboardPage` loads dish data through React Query. UI filters, search, sorting, and pagination run locally on cached data. Toggle actions use optimistic updates, show success toasts, and invalidate the dish query after the API confirms the change.

## API Flow

The frontend uses `src/api/axios.ts` as a shared Axios client. `dishService.ts` wraps endpoint calls and returns typed data to React Query hooks. URLs come from Vite environment variables.

## Database Flow

Mongoose connects through `src/database/mongoose.ts`. The `Dish` model enforces required fields, timestamps, a unique `dishId`, and useful indexes for status/name queries. The seed repository call checks existing `dishId` values before inserting new records.

## Socket.IO Flow

The backend initializes Socket.IO on the HTTP server. After `PATCH /api/dishes/:id/toggle` updates MongoDB, the controller emits `dish:updated`. Every frontend client listens for that event and patches the React Query cache immediately.

## Seeding Database

The seed script downloads JSON from:

```text
https://drive.google.com/uc?export=download&id=1iOh0c2r919zNUAz2FHqOSeZBjxjXglj1
```

Run:

```bash
cd backend
npm run seed
```

Expected logs:

```text
Connected to MongoDB
Downloaded JSON
Imported 5 dishes
Completed Successfully
```

The import count depends on how many dishes are already present.

## Testing APIs Using Postman

1. Set `baseUrl` to `http://localhost:5000`.
2. Send `GET {{baseUrl}}/api/health` to confirm the backend is running.
3. Send `GET {{baseUrl}}/api/dishes` to list all dishes.
4. Send `PATCH {{baseUrl}}/api/dishes/1/toggle` to toggle dish `1`.
5. Open two browser windows at `http://localhost:5173` and confirm both update after the PATCH request.

## Deployment

### MongoDB Atlas

Create a cluster, allow your Render backend IP or `0.0.0.0/0` during testing, create a database user, and copy the connection string into `MONGO_URI`.

### Backend on Render

Use `backend/render.yaml` or create a Render Web Service from the `backend` directory:

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variables: `NODE_ENV=production`, `PORT=5000`, `MONGO_URI=<atlas-uri>`, `CLIENT_URL=<vercel-url>`

### Frontend on Vercel

Import the `frontend` directory as a Vite app and configure:

- `VITE_API_URL=https://your-render-service.onrender.com/api`
- `VITE_SOCKET_URL=https://your-render-service.onrender.com`

## Suggested Improvements

- Add authentication and role-based access control.
- Add audit logs for publish status changes.
- Add server-side pagination and filtering for larger datasets.
- Add integration tests with an in-memory MongoDB instance.
- Add CI checks for linting, build, and Docker image validation.
