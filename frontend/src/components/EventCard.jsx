
// src/Components/EventCard.jsx
import React from 'react';
import { Calendar, Clock, MapPin, Users, Flame, Info } from 'lucide-react';
import './EventCard.css';
import { useNavigate } from "react-router-dom";

const EventCard = ({ event, onRegister, currentUser }) => {
    const navigate = useNavigate();
    return (
        <div className="event-card">
            <div className="card-header">
                <span className={`category-badge ${event.category.toLowerCase()}`}>
                    {event.category}
                </span>

                {/* <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="date"><Calendar size={16} /> {event.date}</span>
                    {event.priorityScore !== undefined && (
                        <div className="priority-badge" title="Priority Score determines event ranking">
                            <Flame size={14} />
                            Score: {Math.round(event.priorityScore)}
                        </div>
                    )}
                </div> */}
            </div>

            {/* title, time, and venue */}
            <h3 className="event-title">{event.title}</h3>
            <div className="time-venue">
                <span className="time"><Clock size={16} /> {event.time}</span>
                <span className="venue"><MapPin size={16} /> {event.location}</span>
            </div>

            <p className="event-description">{event.description}</p>

            <div className="event-details">
                <span className="priority-stat"><Users size={16} /> {event.attendees} registered attendees</span>
            </div>

            {event.priorityScore !== undefined && (
                <div className="priority-details">
                    <span className="priority-stat" title="Expected Audience">👥 Exp: {event.expectedAudienceSize}</span>
                    <span className="priority-stat" title="Hosting Club Members">🏛 Club: {event.clubMembers}</span>
                    <span className="priority-stat" title="Manual Priority (1-10)">⭐ Manual: {event.manualPriority}</span>
                </div>
            )}

            {/* route to registration page or call API directly */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '18px' }}>
                <button
                    className="event-register-btn"
                    style={{ flex: 1, marginTop: 0 }}
                    onClick={() => {
                        if (onRegister) {
                            onRegister(event.id);
                        } else {
                            navigate("/register", { state: { eventName: event.title } });
                        }
                    }}
                >
                    Register →
                </button>
                <button
                    className="share-btn"
                    title="Copy Referral Link"
                    style={{
                        padding: '10px 14px',
                        background: '#f1f5f9',
                        color: '#334155',
                        border: '1px solid #cbd5e1',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 500,
                        transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.background = '#e2e8f0'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = '#f1f5f9'; }}
                    onClick={() => {
                        if (!currentUser || !currentUser.id) {
                            alert("Please log in to generate a referral link.");
                            return;
                        }
                        const link = `${window.location.origin}/events?action=register&eventId=${event.id}&ref=${currentUser.id}`;
                        navigator.clipboard.writeText(link);
                        alert("Referral link copied to clipboard! Share it with your friends.");
                    }}
                >
                    🔗 Share
                </button>
            </div>
        </div>
    );
};

export default EventCard;