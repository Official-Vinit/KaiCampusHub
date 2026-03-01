import Club from '../models/clubs.models.js';

// GET /api/clubs/all
// "One Touch" — fetch every club with no filters
export const getAllClubs = async (req, res) => {
    try {
        const clubs = await Club.find().sort({ createdAt: -1 });
        res.status(200).json(clubs);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching all clubs", error: error.message });
    }
};

// GET /api/clubs
// Fetch all clubs (includes logic for the Search Bar and Category Dropdown)
export const getClubs = async (req, res) => {
    try {
        const { search, category } = req.query;
        let query = {};

        // Handle the "Search clubs..." input
        if (search) {
            query.name = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        // Handle the "All Categories" dropdown filter
        if (category && category !== 'All Categories') {
            query.tags = { $regex: category, $options: 'i' };
        }

        const clubs = await Club.find(query).sort({ createdAt: -1 });
        res.status(200).json(clubs);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching clubs", error: error.message });
    }
};

// GET /api/clubs/stats
// Fetch data for the top widgets (Total Clubs, Total Members, Categories)
export const getClubStats = async (req, res) => {
    try {
        // 1. Get total number of clubs
        const totalClubs = await Club.countDocuments();

        // 2. Calculate total members across all clubs
        const memberAggregation = await Club.aggregate([
            { $group: { _id: null, totalMembers: { $sum: "$memberCount" } } }
        ]);
        const totalMembers = memberAggregation.length > 0 ? memberAggregation[0].totalMembers : 0;

        // 3. Get total unique categories used
        const distinctCategories = await Club.distinct('tags');
        const totalCategories = distinctCategories.length;

        res.status(200).json({
            totalClubs,
            totalMembers,
            totalCategories
        });
    } catch (error) {
        res.status(500).json({ message: "Server error fetching stats", error: error.message });
    }
};

// PUT /api/clubs/:clubId/join
// Handle the "Join Club" button click
export const joinClub = async (req, res) => {
    try {
        const { clubId } = req.params;

        // Find the club and increment the memberCount by 1
        const club = await Club.findByIdAndUpdate(
            clubId,
            { $inc: { memberCount: 1 } },
            { new: true }
        );

        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }

        res.status(200).json({ message: "Successfully joined the club!", club });
    } catch (error) {
        res.status(500).json({ message: "Error joining club", error: error.message });
    }
};

// POST /api/clubs
// Create a new club (to populate your page)
export const createClub = async (req, res) => {
    try {
        const { name, motto, contact, tags } = req.body;

        const newClub = new Club({
            name,
            motto,
            contact,
            tags
        });

        await newClub.save();
        res.status(201).json(newClub);
    } catch (error) {
        res.status(500).json({ message: "Error creating club", error: error.message });
    }
};