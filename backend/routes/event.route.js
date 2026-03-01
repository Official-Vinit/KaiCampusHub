import express from 'express';
import {getEvents, registerForEvent, createEvent} from '../controllers/event.controller.js';

const router = express.Router();

// GET /api/events - Fetch all events (includes logic for the Search Bar and Category Dropdown)
router.get('/', getEvents);
// POST /api/events - register events
router.post('/',registerForEvent);
//POST /api/events/create - createEvents
router.post('/create',createEvent)



// Placeholder for event routes
export default router;