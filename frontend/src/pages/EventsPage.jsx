import React, { useState, useMemo, useEffect } from 'react';
import EventCard from '../components/EventCard';
import EventFormModal from '../components/EventFormModal';
import './EventsPage.css';

const categories = [
    'All Categories',
    'Academic',
    'Career',
    'Sports',
    'Arts',
    'Community',
    'Entertainment',
    'Cultural',
];

const EventsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [eventsData, setEventsData] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    // Decode token to get current user ID for referral links
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const payload = token.split(".")[1];
                setCurrentUser(JSON.parse(atob(payload)));
            } catch (e) { }
        }
    }, []);

    // Handle Referral auto-registration
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const action = params.get('action');
        const refEventId = params.get('eventId');
        const referrerId = params.get('ref');

        if (action === 'register' && refEventId && referrerId) {
            // Clean up URL
            window.history.replaceState({}, document.title, window.location.pathname);

            setTimeout(() => {
                if (window.confirm("You have been invited to join an event! Click OK to register or login first if you haven't already.")) {
                    handleRegister(refEventId, referrerId);
                }
            }, 500);
        }
    }, []);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/events');
                const data = await res.json();

                // Map the backend data to match EventCard expectations
                const formattedEvents = Array.isArray(data) ? data.map(e => ({
                    id: e._id,
                    title: e.title,
                    description: e.description,
                    category: e.tags && e.tags.length > 0 ? e.tags[0] : "General",
                    date: e.date ? new Date(e.date).toLocaleDateString() : "TBD",
                    time: e.time,
                    location: e.venue,
                    attendees: e.joinCount,
                    priorityScore: e.priorityScore,
                    expectedAudienceSize: e.expectedAudienceSize,
                    manualPriority: e.manualPriority,
                    clubMembers: e.club && e.club.memberCount ? e.club.memberCount : 0
                })) : [];
                setEventsData(formattedEvents);
            } catch (err) {
                console.error("Error fetching events:", err);
            }
        };
        fetchEvents();
    }, []);

    const handleRegister = async (eventId, referrerId = null) => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please login to register for an event.");
            // Alternatively, could redirect here
            return;
        }

        try {
            const res = await fetch(`http://localhost:5000/api/events/${eventId}/register`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ referrerId })
            });

            if (res.ok) {
                alert("Successfully registered for the event!");
                setEventsData(prev => prev.map(e => e.id === eventId ? { ...e, attendees: e.attendees + 1 } : e));
            } else {
                const data = await res.json();
                alert(data.message || "Error registering for event.");
            }
        } catch (err) {
            console.error(err);
            alert("Network error.");
        }
    };

    const handleCreateSubmit = async (formData) => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please log in to create an event.");
            return;
        }

        try {
            const res = await fetch(`http://localhost:5000/api/events/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            if (res.ok) {
                alert("Event Created Successfully!");
                setIsModalOpen(false);

                // Refresh events list
                const refreshedRes = await fetch('http://localhost:5000/api/events');
                const refreshedData = await refreshedRes.json();
                const formattedEvents = Array.isArray(refreshedData) ? refreshedData.map(e => ({
                    id: e._id,
                    title: e.title,
                    description: e.description,
                    category: e.tags && e.tags.length > 0 ? e.tags[0] : "General",
                    date: e.date ? new Date(e.date).toLocaleDateString() : "TBD",
                    time: e.time,
                    location: e.venue,
                    attendees: e.joinCount,
                    priorityScore: e.priorityScore,
                    expectedAudienceSize: e.expectedAudienceSize,
                    manualPriority: e.manualPriority,
                    clubMembers: e.club && e.club.memberCount ? e.club.memberCount : 0
                })) : [];
                setEventsData(formattedEvents);
            } else {
                alert(data.message || "Failed to create event.");
            }
        } catch (err) {
            console.error("Error creating event:", err);
            alert("Failed to submit event request.");
        }
    };

    const filteredEvents = useMemo(() => {
        return eventsData.filter((e) => {
            const matchesSearch = e.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesCat =
                selectedCategory === 'All Categories' ||
                e.category.toLowerCase() === selectedCategory.toLowerCase();

            return matchesSearch && matchesCat;
        });
    }, [searchTerm, selectedCategory, eventsData]);

    return (
        <div className="events-page-container">
            <header className="page-header">
                <h1>Campus Events</h1>
                <p>Discover and join exciting events happening on campus</p>

            </header>

            <div className="controls-section">
                <input
                    type="text"
                    placeholder="Search events..."
                    className="search-bar"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="category-dropdown">
                    <button
                        className="filter-btn"
                        onClick={() => setDropdownOpen((o) => !o)}
                        type="button"
                    >
                        {selectedCategory}
                    </button>

                    {dropdownOpen && (
                        <ul className="category-list">
                            {categories.map((cat) => (
                                <li
                                    key={cat}
                                    className={cat === selectedCategory ? 'selected' : ''}
                                    onClick={() => {
                                        setSelectedCategory(cat);
                                        setDropdownOpen(false);
                                    }}
                                >
                                    {cat}
                                    {cat === selectedCategory && (
                                        <span className="check">✓</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <button
                    className="create-event-btn"
                    onClick={() => setIsModalOpen(true)}
                    style={{ marginLeft: 10 }}
                >
                    + Create Event
                </button>
            </div>

            <div className="events-grid">
                {filteredEvents.map((event) => (
                    <EventCard
                        key={event.id}
                        event={event}
                        onRegister={handleRegister}
                        currentUser={currentUser}
                    />
                ))}
            </div>

            <EventFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateSubmit}
            />
        </div>
    );
};

export default EventsPage;