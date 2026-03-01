
// src/Components/EventCard.jsx
import React from 'react';
import { Calendar, Clock, MapPin, Users, Flame, Info } from 'lucide-react';
import './EventCard.css';
import { useNavigate } from "react-router-dom";

const EventCard = ({ event, onRegister }) => {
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
            <button
                className="event-register-btn"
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
        </div>
    );
};

export default EventCard;