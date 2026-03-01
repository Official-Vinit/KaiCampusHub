import express from 'express';
import { getEvents, registerForEvent, createEvent } from '../controllers/event.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET /api/events - Fetch all events
router.get('/', getEvents);
// PUT /api/events/:eventId/register - register events
router.put('/:eventId/register', verifyToken, registerForEvent);
// POST /api/events/create - createEvents
router.post('/create', verifyToken, createEvent);



// Placeholder for event routes
export default router;