import React, { useState, useMemo } from 'react';
import EventCard from '../Components/EventCard';
import { eventsData } from '../data/events';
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