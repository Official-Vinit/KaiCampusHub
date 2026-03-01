import express from 'express';
import {getClubs, getClubStats, joinClub,createClub} from '../controllers/clubs.controller.js';

const router = express.Router();

// GET /api/clubs - Fetch all clubs (includes logic for the Search Bar and Category Dropdown)
router.get('/', getClubs);
// GET /api/clubs/stats - Fetch data for the top widgets (Total Clubs, Total Members, Categories)
router.get('/stats', getClubStats);
// PUT /api/clubs/:clubId/join - Handle the "Join Club" button click
router.put('/:clubId/join', joinClub);
// POST /api/clubs - Create a new club
router.post('/', createClub);

export default router;