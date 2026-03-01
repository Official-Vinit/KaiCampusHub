import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config.js';
import userRoutes from './routes/user.route.js';
import clubRoutes from './routes/club.route.js';
import eventRoutes from './routes/event.route.js';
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

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

