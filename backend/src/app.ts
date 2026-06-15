import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { env } from './config/env';
import { errorHandler } from './middlewares/error';
import { apiLimiter } from './middlewares/auth';

// Route Imports
import authRoutes from './routes/auth.routes';
import donationRoutes from './routes/donation.routes';
import chatRoutes from './routes/chat.routes';
import adminRoutes from './routes/admin.routes';
import aiRoutes from './routes/ai.routes';
import notificationRoutes from './routes/notification.routes';

const app = express();

// Security Headers
app.use(helmet());

// Cross Origin Resource Sharing
const allowedOrigins = [
  env.FRONTEND_URL,
  'https://foodbridge-donation.vercel.app',
  'http://localhost:3003',
  'http://localhost:3000',
  'http://127.0.0.1:3003',
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      
      const isAllowed = allowedOrigins.includes(origin) || 
                        origin.endsWith('.vercel.app') ||
                        origin.endsWith('.web.app') ||
                        origin.endsWith('.firebaseapp.com') ||
                        env.NODE_ENV === 'development';
                        
      if (isAllowed) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy: origin ${origin} is not allowed.`));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Handle preflight OPTIONS requests
app.options('*', cors());

// Payload parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply basic rate limiting to general APIs
app.use('/api/', apiLimiter);

// Health Check API
app.get('/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? 'FoodBridge AI Service is Healthy'
      : 'FoodBridge AI Service is running, but MongoDB is disconnected',
    database: databaseConnected ? 'connected' : 'disconnected',
    timestamp: new Date(),
  });
});

// API Routes mounting
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/notifications', notificationRoutes);

// Catch-all 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Not Found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use(errorHandler);

export { app };
export default app;
