# FoodBridge Deployment

## Recommended Production Setup

- Frontend: Vercel, with `frontend` as the project root.
- Backend: Render paid Web Service, with `backend` as the project root.
- Database: MongoDB Atlas.
- Images: Cloudinary.
- Email: Brevo, Mailgun, or another SMTP provider.

Use an always-on backend plan for Socket.IO. Render free web services spin down
when idle, so they are suitable only for demos.

## Frontend Environment

```env
NEXT_PUBLIC_API_URL=https://YOUR-BACKEND.onrender.com/api
NEXT_PUBLIC_SOCKET_URL=https://YOUR-BACKEND.onrender.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
NEXT_PUBLIC_GOOGLE_REDIRECT_URI=https://YOUR-FRONTEND.vercel.app/auth/login
```

Build command: `npm run build`

## Backend Environment

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=GENERATE_A_LONG_RANDOM_SECRET
JWT_REFRESH_SECRET=GENERATE_A_DIFFERENT_LONG_RANDOM_SECRET
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=https://YOUR-FRONTEND.vercel.app
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
FROM_EMAIL=
FROM_NAME=FoodBridge AI
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Build command: `npm ci && npm run build`

Start command: `npm start`

Health check: `/health`

Deploy the backend first, add its URL to the frontend environment, and then
deploy the frontend. Add both production URLs to the Google OAuth authorized
origins and redirect URI settings.

## Local Docker

`docker compose up --build` requires Docker Desktop with WSL 2 on Windows.
The supplied compose file is intended for local development. Use MongoDB Atlas
instead of the compose MongoDB container for production persistence.
