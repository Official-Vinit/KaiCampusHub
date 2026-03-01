import Event from '../models/events.model.js';
import User from '../models/user.model.js';

// GET /api/events
// Fetch all events (includes logic for the Search Bar and Category Dropdown)
export const getEvents = async (req, res) => {
    try {
        const { search, category } = req.query;
        let query = {};

        // Handle the "Search events..." input
        if (search) {
            query.title = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        // Handle the "All Categories" dropdown filter
        if (category && category !== 'All Categories') {
            // Matches the tag arrays in your model
            query.tags = { $regex: category, $options: 'i' };
        }

        // Fetch events and populate club details including memberCount
        const events = await Event.find(query)
            .populate('club', 'name memberCount');

        // Calculate priority score for each event and sort
        const categoryPriority = {
            'competition': 15,
            'cultural': 12,
            'workshop': 10,
            'seminar': 10,
            'social': 10,
            'sports': 10
        };

        const processedEvents = events.map(event => {
            // 1. Manual Priority (Weight: 10 per point, 1-10 scale)
            const p_manual = (event.manualPriority || 5) * 10;

            // 2. Expected Audience (Weight: 0.1 per person)
            const p_audience = (event.expectedAudienceSize || 0) * 0.1;

            // 3. Club Size (Weight: 0.1 per member)
            const clubMembers = event.club && event.club.memberCount ? event.club.memberCount : 0;
            const p_club = clubMembers * 0.1;

            // 4. Category Priority
            let p_cat = 5; // default category score
            if (event.tags && event.tags.length > 0) {
                p_cat = categoryPriority[event.tags[0].toLowerCase()] || 5;
            }

            // 5. Time and Date (Closer events get higher priority, up to 30 days away)
            let p_time = 0;
            if (event.date) {
                const daysUntil = (new Date(event.date) - new Date()) / (1000 * 3600 * 24);
                if (daysUntil >= 0 && daysUntil <= 30) {
                    p_time = (30 - daysUntil) * 2; // Max 60 points for events happening today
                }
            }

            // Total Priority Formula
            const priorityScore = p_manual + p_audience + p_club + p_time + p_cat;

            return {
                ...event.toObject(),
                priorityScore
            };
        });

        // Sort by priorityScore (descending)
        processedEvents.sort((a, b) => b.priorityScore - a.priorityScore);

        res.status(200).json(processedEvents);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching events", error: error.message });
    }
};

// PUT /api/events/:eventId/register
// Handle the "Register" button click on the event cards
export const registerForEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        const { referrerId } = req.body || {};

        // Find the event and increment the joinCount (attendees) by 1
        const event = await Event.findByIdAndUpdate(
            eventId,
            { $inc: { joinCount: 1 } },
            { new: true } // Returns the updated document
        );

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        // Handle referral points if valid referrer
        if (referrerId && req.user && referrerId !== req.user.id) {
            await User.findByIdAndUpdate(referrerId, { $inc: { referrals: 1 } });
        }

        res.status(200).json({ message: "Successfully registered!", event });
    } catch (error) {
        res.status(500).json({ message: "Error registering for event", error: error.message });
    }
};

// POST /api/events
// Create a new event (You'll need this to test your frontend display)
export const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, venue, regLink, tags, contact, club, expectedAudienceSize, manualPriority } = req.body;

        const newEvent = new Event({
            title,
            description,
            date,
            time,
            venue,
            regLink,
            tags,
            contact,
            club,
            expectedAudienceSize: expectedAudienceSize || 0,
            manualPriority: manualPriority || 5,
            createdBy: req.user.id // This requires your auth middleware to be active!
        });

        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
};

