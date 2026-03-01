import React, { useState, useMemo, useEffect } from 'react';
import EventCard from '../Components/EventCard';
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
                    attendees: e.joinCount
                })) : [];
                setEventsData(formattedEvents);
            } catch (err) {
                console.error("Error fetching events:", err);
            }
        };
        fetchEvents();
    }, []);

    const filteredEvents = useMemo(() => {
        return eventsData.filter((e) => {
            const matchesSearch = e.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesCat =
                selectedCategory === 'All Categories' ||
                e.category === selectedCategory;

            return matchesSearch && matchesCat;
        });
    }, [searchTerm, selectedCategory]);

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
            </div>

            <div className="events-grid">
                {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default EventsPage;