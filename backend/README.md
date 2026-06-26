# Backend

Express, TypeScript, MongoDB and Socket.IO backend for the Dish Management Dashboard.

## Commands

```bash
npm install
npm run dev
npm run build
npm run seed
npm run lint
npm run format
```

## Environment

Copy `.env.example` to `.env` and update values for your machine or deployment platform.

## APIs

- `GET /api/health`
- `GET /api/dishes`
- `PATCH /api/dishes/:id/toggle`

## Socket Events

- `dish:updated` broadcasts the updated dish to every connected dashboard.
