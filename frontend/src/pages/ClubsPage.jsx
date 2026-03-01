import React, { useState, useMemo } from "react";
import { X, MessageCircle, Send, Users, Mail, Calendar } from "lucide-react";
import "./ClubsPage.css";

const clubsData = [
    {
        id: 1,
        name: "Debate Team",
        category: "Academic",
        members: 78,
        description:
            "Sharpen your argumentation skills and compete in tournaments.",
        meets: "Mondays",
        email: "debate@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/debate-team-invite",
        telegramLink: "https://t.me/debate_team_campus",
    },
    {
        id: 2,
        name: "Environmental Action Group",
        category: "Service",
        members: 203,
        description:
            "Promote sustainability and organize environmental initiatives.",
        meets: "Fridays",
        email: "green.campus@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/env-action-invite",
        telegramLink: "https://t.me/env_action_campus",
    },
    {
        id: 3,
        name: "Dance Collective",
        category: "Arts",
        members: 167,
        description:
            "Explore various dance styles and perform in campus shows.",
        meets: "Tuesdays & Thursdays",
        email: "dance@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/dance-collective-invite",
        telegramLink: "https://t.me/dance_collective_campus",
    },
    {
        id: 4,
        name: "Entrepreneurship Society",
        category: "Business",
        members: 134,
        description:
            "Connect with entrepreneurs and develop your startup ideas.",
        meets: "Wednesdays",
        email: "entrepreneurs@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/entrepreneurs-invite",
        telegramLink: "https://t.me/entrepreneurs_campus",
    },
    {
        id: 5,
        name: "Volunteer Corps",
        category: "Service",
        members: 312,
        description:
            "Make a difference through community service projects.",
        meets: "Saturdays",
        email: "volunteer@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/volunteer-corps-invite",
        telegramLink: "https://t.me/volunteer_corps_campus",
    },
    {
        id: 6,
        name: "International Students Association",
        category: "Cultural",
        members: 198,
        description:
            "Celebrate diversity and support international students.",
        meets: "Fridays",
        email: "isa@campus.edu",
        whatsappLink: "https://chat.whatsapp.com/isa-invite",
        telegramLink: "https://t.me/isa_campus",
    },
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

            {/* Stats Section */}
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
            </div>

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