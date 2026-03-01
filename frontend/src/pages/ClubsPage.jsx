import React, { useState, useMemo } from "react";
import { X, MessageCircle, Send, Users, Mail, Calendar } from "lucide-react";
import "./ClubsPage.css";

const clubsData = [
    {
        id: 1,
        name: "Debate Team",
        category: "Academic",
        members: 78,
        description: "Sharpen your argumentation skills and compete in tournaments.",
        meets: "Mondays 6:00 PM - Room 204",
        email: "debate@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/E9ye3swVBEU3VKxKJOFtFw",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 2,
        name: "Campus Orchestra",
        category: "Arts",
        members: 42,
        description: "Perform classical and contemporary works; open rehearsals for new members.",
        meets: "Tuesdays 7:00 PM - Music Hall",
        email: "orchestra@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/orchestra_join",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 3,
        name: "Entrepreneurship Society",
        category: "Business",
        members: 120,
        description: "Workshops, pitch nights, and startup mentorship for student entrepreneurs.",
        meets: "Wednesdays 5:30 PM - Innovation Lab",
        email: "entrepreneurship@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/entrepreneurs",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 4,
        name: "Cultural Exchange Forum",
        category: "Cultural",
        members: 95,
        description: "Celebrate world cultures via events, food nights, and language tandems.",
        meets: "Fridays 6:00 PM - Cultural Center",
        email: "culture@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/cultural_forum",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 5,
        name: "Health & Wellness Collective",
        category: "Health",
        members: 60,
        description: "Promote mental and physical wellbeing through workshops and group activities.",
        meets: "Thursdays 4:30 PM - Wellness Studio",
        email: "wellness@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/wellness_group",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 6,
        name: "Community Service League",
        category: "Leadership Service",
        members: 150,
        description: "Organize volunteer drives, tutoring programs, and community outreach.",
        meets: "Saturdays 10:00 AM - Community Hub",
        email: "service@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/service_league",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 7,
        name: "Photography Collective",
        category: "Arts",
        members: 34,
        description: "Photo walks, editing workshops, and gallery nights for photographers of all levels.",
        meets: "Wednesdays 7:30 PM - Photo Lab",
        email: "photo@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/photo_collective",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 8,
        name: "Finance & Investment Club",
        category: "Business",
        members: 88,
        description: "Learn investing basics, run mock portfolios, and hear industry guest speakers.",
        meets: "Mondays 5:00 PM - Business Building 101",
        email: "finance@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/finance_club",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 9,
        name: "Sustainability Action Group",
        category: "Leadership Service",
        members: 70,
        description: "Campus sustainability projects, recycling drives, and environmental campaigns.",
        meets: "Tuesdays 6:00 PM - Green Center",
        email: "sustainability@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/sustainability_ag",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 10,
        name: "Theatre Ensemble",
        category: "Arts",
        members: 55,
        description: "Produce plays and improv nights; open auditions each semester.",
        meets: "Fridays 7:00 PM - Black Box Theater",
        email: "theatre@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/theatre_ensemble",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 11,
        name: "STEM Mentors Network",
        category: "Academic",
        members: 130,
        description: "Peer mentoring, tutoring sessions, and hands-on STEM workshops for students.",
        meets: "Thursdays 6:00 PM - Science Hall 3",
        email: "stemmentors@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/stem_mentors",
        telegramLink: "https://t.me/oasisinfobyte"
    },
    {
        id: 12,
        name: "Public Health Initiative",
        category: "Health",
        members: 48,
        description: "Health education campaigns, free screenings, and partnerships with local clinics.",
        meets: "Sundays 11:00 AM - Health Center",
        email: "publichealth@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/public_health_initiative",
        telegramLink: "https://t.me/oasisinfobyte"
    }
];

const categories = [
    "All",
    "Academic",
    "Service",
    "Arts",
    "Business",
    "Cultural",
];

const ClubsPage = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedClub, setSelectedClub] = useState(null);

    const filteredClubs = useMemo(() => {
        return clubsData.filter((club) => {
            const matchesSearch = club.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                club.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [search, selectedCategory]);

    // Stats
    const totalClubs = clubsData.length;
    const totalMembers = clubsData.reduce(
        (sum, club) => sum + club.members,
        0
    );
    const totalCategories = [...new Set(clubsData.map(c => c.category))].length;

    // Open / close popup
    const handleJoinClick = (club) => {
        setSelectedClub(club);
    };

    const closePopup = () => {
        setSelectedClub(null);
    };

    return (
        <div className="clubs-container">

            {/* Header */}
            <div className="clubs-header">
                <h1>Student Clubs & Organizations</h1>
                <p>Find your community and get involved on campus</p>
            </div>

            {/* Stats Section
            <div className="stats-grid">
                <div className="stat-card">
                    <p>Total Clubs</p>
                    <h2>{stats.totalClubs}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Members</p>
                    <h2>{stats.totalMembers}</h2>
                </div>

                <div className="stat-card">
                    <p>Categories</p>
                    <h2>{stats.totalCategories}</h2>
                </div>
            </div> */}

            {/* Search & Filter */}
            <div className="filter-wrapper">
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        placeholder="Search clubs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="category-filter">
                    <span className="filter-icon">🔽</span>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map((cat) => (
                            <option key={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Clubs Grid */}
            <div className="clubs-grid">
                {filteredClubs.map((club) => (
                    <div key={club.id} className="club-card">

                        <div className="club-top">
                            <span className={`badge ${club.category.toLowerCase()}`}>
                                {club.category}
                            </span>
                            <span className="members">👥 {club.members}</span>
                        </div>

                        <h3>{club.name}</h3>
                        <p>{club.description}</p>

                        <div className="club-info">
                            <p>📅 Meets: {club.meets}</p>
                            <p>✉ {club.email}</p>
                        </div>

                        <button
                            className="join-btn"
                            onClick={() => handleJoinClick(club)}
                        >
                            Join Club
                        </button>
                    </div>
                ))}
            </div>

            {/* ========== JOIN POPUP MODAL ========== */}
            {selectedClub && (
                <div className="modal-overlay" onClick={closePopup}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>

                        {/* Close button */}
                        <button className="modal-close" onClick={closePopup}>
                            <X size={20} />
                        </button>

                        {/* Header */}
                        <div className="modal-header">
                            <div className="modal-icon-wrapper">
                                <Users size={28} />
                            </div>
                            <h2>Join {selectedClub.name}</h2>
                            <p>Connect with the community through our group channels</p>
                        </div>

                        {/* Links */}
                        <div className="modal-links">
                            {selectedClub.whatsappLink && (
                                <a
                                    href={selectedClub.whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group-link whatsapp"
                                >
                                    <div className="link-icon whatsapp-icon">
                                        <MessageCircle size={24} />
                                    </div>
                                    <div className="link-text">
                                        <span className="link-title">WhatsApp Group</span>
                                        <span className="link-sub">Tap to join the WhatsApp community</span>
                                    </div>
                                    <span className="link-arrow">→</span>
                                </a>
                            )}

                            {selectedClub.telegramLink && (
                                <a
                                    href={selectedClub.telegramLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group-link telegram"
                                >
                                    <div className="link-icon telegram-icon">
                                        <Send size={24} />
                                    </div>
                                    <div className="link-text">
                                        <span className="link-title">Telegram Group</span>
                                        <span className="link-sub">Tap to join the Telegram channel</span>
                                    </div>
                                    <span className="link-arrow">→</span>
                                </a>
                            )}
                        </div>

                        {/* Club info recap */}
                        <div className="modal-meta">
                            <span><Calendar size={14} /> Meets: {selectedClub.meets}</span>
                            <span><Mail size={14} /> {selectedClub.email}</span>
                        </div>

                        {/* Actual Join Action Button within Modal */}
                        <button
                            className="join-btn"
                            style={{ marginTop: 20, width: "100%" }}
                            onClick={() => handleJoinAction(selectedClub)}
                        >
                            Confirm Join
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ClubsPage;