import React, { useState, useMemo } from "react";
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

    // ✅ Stats Calculation (Dynamic)
    const totalClubs = clubsData.length;
    const totalMembers = clubsData.reduce(
        (sum, club) => sum + club.members,
        0
    );
    const totalCategories = [...new Set(clubsData.map(c => c.category))].length;

    return (
        <div className="clubs-container">

            {/* Header */}
            <div className="clubs-header">
                <h1>Student Clubs & Organizations</h1>
                <p>Find your community and get involved on campus</p>
            </div>

            {/* 🔥 Stats Section */}
            <div className="stats-grid">
                <div className="stat-card">
                    <p>Total Clubs</p>
                    <h2>{totalClubs}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Members</p>
                    <h2>{totalMembers}</h2>
                </div>

                <div className="stat-card">
                    <p>Categories</p>
                    <h2>{totalCategories}</h2>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="filter-wrapper">

                {/* Search Box */}
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        placeholder="Search clubs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Category Filter */}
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

                        <button className="join-btn">Join Club</button>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default ClubsPage;