import express from 'express';
import { getAllClubs, getClubs, getClubStats, joinClub, createClub } from '../controllers/clubs.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET /api/clubs/all - "One Touch" button: fetch every club, no filters
router.get('/all', getAllClubs);
// GET /api/clubs - Fetch all clubs (includes logic for the Search Bar and Category Dropdown)
router.get('/', getClubs);
// GET /api/clubs/stats - Fetch data for the top widgets (Total Clubs, Total Members, Categories)
router.get('/stats', getClubStats);
// PUT /api/clubs/:clubId/join - Handle the "Join Club" button click
router.put('/:clubId/join', verifyToken, joinClub);
// POST /api/clubs - Create a new club
router.post('/', verifyToken, createClub);

export default router;