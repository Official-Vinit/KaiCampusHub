import React from "react";
import { Link } from "react-router-dom";
import {
    Calendar,
    Users,
    BookOpen,
    Newspaper,
    Clock,
    MapPin
} from "lucide-react";
import logo from "../assets/logo.png";

const Home = () => {
    return (
        <div className="home">

            {/* HERO SECTION */}
            <section className="hero">
                <h1>Welcome!</h1>
                <p>
                    Your one-stop destination for campus life. Discover events,
                    join clubs, and stay connected with your university community.
                </p>

                <div className="hero-buttons">
                    <Link to="/events" className="primary-btn">
                        Explore Events →
                    </Link>
                    <Link to="/clubs" className="secondary-btn">
                        Find Clubs
                    </Link>
                </div>
            </section>
            {/* QUICK ACCESS */}
            {/* QUICK ACCESS */}
            <section className="quick-section">
                <h2 className="section-title">Quick Access</h2>

                <div className="quick-grid">

                    <div className="quick-card">
                        <div className="icon-box">
                            📅
                        </div>
                        <h3>Events</h3>
                        <p>Browse upcoming campus events</p>
                    </div>

                    <div className="quick-card">
                        <div className="icon-box">
                            👥
                        </div>
                        <h3>Clubs</h3>
                        <p>Join student organizations</p>
                    </div>

                    <div className="quick-card">
                        <div className="icon-box">
                            📘
                        </div>
                        <h3>Resources</h3>
                        <p>Access academic resources</p>
                    </div>

                    <div className="quick-card">
                        <div className="icon-box">
                            📰
                        </div>
                        <h3>News</h3>
                        <p>Stay updated with campus news</p>
                    </div>

                </div>
            </section>
            {/* UPCOMING EVENTS */}
            {/* UPCOMING EVENTS */}
            <section className="section">
                <div className="section-header">
                    <h2>Upcoming Events</h2>
                    <span className="view-all">
                        View All <span className="arrow">→</span>
                    </span>
                </div>

                <div className="events-grid">
                    <div className="event-card">
                        <div className="event-top">
                            <span className="badge career">Career</span>
                            <span className="event-date">March 15, 2026</span>
                        </div>

                        <h3>Spring Career Fair</h3>

                        <div className="event-details">
                            <p><span>🕒</span> 10:00 AM - 4:00 PM</p>
                            <p><span>📍</span> Student Center</p>
                        </div>
                    </div>

                    <div className="event-card">
                        <div className="event-top">
                            <span className="badge academic">Academic</span>
                            <span className="event-date">March 8, 2026</span>
                        </div>

                        <h3>Guest Speaker: Tech Innovation</h3>

                        <div className="event-details">
                            <p><span>🕒</span> 6:00 PM - 8:00 PM</p>
                            <p><span>📍</span> Auditorium</p>
                        </div>
                    </div>

                    <div className="event-card">
                        <div className="event-top">
                            <span className="badge sports">Sports</span>
                            <span className="event-date">March 5, 2026</span>
                        </div>

                        <h3>Basketball Game vs Rivals</h3>

                        <div className="event-details">
                            <p><span>🕒</span> 7:00 PM</p>
                            <p><span>📍</span> Sports Arena</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* FEATURED CLUBS */}
            <section className="section">
                <div className="section-header">
                    <h2>Featured Clubs</h2>
                    <span className="view-all">View All →</span>
                </div>

                <div className="grid-3">
                    <div className="club-card">
                        <Users size={30} />
                        <h3>Computer Science Club</h3>
                        <p>245 members</p>
                        <span className="badge purple">Academic</span>
                    </div>

                    <div className="club-card">
                        <Users size={30} />
                        <h3>Student Government</h3>
                        <p>189 members</p>
                        <span className="badge purple">Leadership</span>
                    </div>

                    <div className="club-card">
                        <Users size={30} />
                        <h3>Photography Club</h3>
                        <p>156 members</p>
                        <span className="badge purple">Arts</span>
                    </div>
                </div>
            </section>

            {/* LATEST NEWS */}
            <section className="section">
                <div className="section-header">
                    <h2>Latest News</h2>
                    <span className="view-all">View All →</span>
                </div>
            </section>
            {/* LATEST NEWS CARDS */}
            <section className="section news-section">
                <div className="grid-2">
                    <div className="news-card">
                        <span className="badge green">Campus Update</span>
                        <h3>New Library Hours Extended</h3>
                        <p>
                            The campus library will now be open 24/7 during finals week to support student success.
                        </p>
                        <span className="time">2 days ago</span>
                    </div>

                    <div className="news-card">
                        <span className="badge orange">Achievement</span>
                        <h3>Students Win National Competition</h3>
                        <p>
                            Our engineering team placed first in the national robotics competition last weekend.
                        </p>
                        <span className="time">5 days ago</span>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-container">

                    <div className="footer-brand">
                        <div className="footer-logo">
                            <img src={logo} alt="Vibez Logo" className="logo-img" />
                            <h2>Campus Hub</h2>
                        </div>

                        <p>
                            Your central hub for campus activities, events, student clubs,
                            and academic resources — all in one place.
                        </p>

                        <div className="social-icons">
                            <span>🌐</span>
                            <span>📘</span>
                            <span>📸</span>
                            <span>🐦</span>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Platform</h4>
                        <a>Home</a>
                        <a>Events</a>
                        <a>Clubs</a>
                        <a>Resources</a>
                        <a>News</a>
                    </div>

                    <div className="footer-links">
                        <h4>Support</h4>
                        <a>Help Center</a>
                        <a>Privacy Policy</a>
                        <a>Terms of Service</a>
                        <a>Contact</a>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <p>info@campushub.edu</p>
                        <p>(555) 123-4567</p>
                        <p>Mon–Fri, 9am–5pm</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    © 2026 Vibez. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;