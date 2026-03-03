import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config.js';
import userRoutes from './routes/user.route.js';
import clubRoutes from './routes/club.route.js';
import eventRoutes from './routes/event.route.js';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import cors from 'cors';

dotenv.config();
const PORT = process.env.PORT || 5000;


connectDB();

const app = express();

// Enable CORS for frontend
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'], credentials: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/user', userRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/events', eventRoutes);

// Set up the JWT-based rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each user to 100 requests per 15 minutes
  message: {
    success: false,
    message: 'Too many requests from this account, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,

  // Custom key generator to use JWT instead of IP
  keyGenerator: (req, res) => {
    // 1. Extract the token from the Authorization header
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];

      try {
        // 2. Verify and decode the token
        // Make sure process.env.JWT_SECRET matches the secret you use to sign your tokens
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Return the user's unique ID as the rate limit key. 
        // Note: Change `decoded.id` to `decoded._id` if that is how it is stored in your JWT payload
        return decoded.id;
      } catch (error) {
        // If the token is invalid or expired, fallback to IP address
        return req.ip;
      }
    }

    // 4. If no token is provided (e.g., login/signup routes), fallback to IP address
    return req.ip;
  }
});
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

