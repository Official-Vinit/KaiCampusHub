import Event from '../models/events.model.js';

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

        // Fetch events and sort them by date (upcoming first)
        const events = await Event.find(query)
            .populate('club', 'name') // Pulls in the club name if needed
            .sort({ date: 1 });
            
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching events", error: error.message });
    }
};

// PUT /api/events/:eventId/register
// Handle the "Register" button click on the event cards
export const registerForEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        
        // Find the event and increment the joinCount (attendees) by 1
        const event = await Event.findByIdAndUpdate(
            eventId,
            { $inc: { joinCount: 1 } },
            { new: true } // Returns the updated document
        );

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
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
        const { title, description, date, time, venue, regLink, tags, contact, club } = req.body;
        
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
            createdBy: req.user.id // This requires your auth middleware to be active!
        });

        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
};

