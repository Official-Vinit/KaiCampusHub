import React, { useState, useEffect } from 'react';
import './EventFormModal.css';

// Schema-defined tags
const EVENT_TAGS = ['workshop', 'seminar', 'competition', 'social', 'cultural', 'sports'];

const EventFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [form, setForm] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        regLink: '',
        tags: 'workshop', // Default to first enum
        contact: '',
        club: '',
        expectedAudienceSize: '',
        manualPriority: '5'
    });

    const [clubs, setClubs] = useState([]);
    const [loadingClubs, setLoadingClubs] = useState(false);

    // Fetch clubs for the dropdown when modal opens
    useEffect(() => {
        if (isOpen) {
            setLoadingClubs(true);
            fetch('http://localhost:5000/api/clubs')
                .then(res => res.json())
                .then(data => {
                    const validClubs = Array.isArray(data) ? data : [];
                    setClubs(validClubs);

                    // If no club selected yet but clubs are loaded, default to the first one available
                    if (validClubs.length > 0 && !form.club && !initialData) {
                        setForm(f => ({ ...f, club: validClubs[0]._id }));
                    }
                })
                .catch(err => console.error("Error fetching clubs:", err))
                .finally(() => setLoadingClubs(false));

            if (initialData) {
                // If editing, populate with existing data
                setForm({
                    title: initialData.title || '',
                    description: initialData.description || '',
                    // format date for input field (YYYY-MM-DD)
                    date: initialData.rawDate ? new Date(initialData.rawDate).toISOString().split('T')[0] : '',
                    time: initialData.time || '',
                    venue: initialData.location || '',
                    regLink: initialData.regLink || '',
                    tags: initialData.category ? initialData.category.toLowerCase() : 'workshop',
                    contact: initialData.contact || '',
                    club: initialData.clubId || '',
                    expectedAudienceSize: initialData.expectedAudienceSize || '',
                    manualPriority: initialData.manualPriority || '5'
                });
            }
        }
    }, [isOpen, initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Ensure tags goes back as an array
        const submissionData = {
            ...form,
            tags: [form.tags]
        };

        onSubmit(submissionData);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>{initialData ? "Edit Event" : "Create New Event"}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="modal-form-group">
                        <label>Event Title</label>
                        <input
                            name="title"
                            required
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. Annual Tech Symposium"
                        />
                    </div>

                    <div className="modal-form-group">
                        <label>Host Club</label>
                        <select
                            name="club"
                            required
                            value={form.club}
                            onChange={handleChange}
                            disabled={loadingClubs}
                        >
                            <option value="" disabled>Select a Club</option>
                            {clubs.map(c => (
                                <option key={c._id || c.id} value={c._id || c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="modal-form-group" style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ flex: 1 }}>
                            <label>Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                value={form.date}
                                onChange={handleChange}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label>Time</label>
                            <input
                                type="time"
                                name="time"
                                required
                                value={form.time}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="modal-form-group">
                        <label>Venue (Location)</label>
                        <input
                            name="venue"
                            required
                            value={form.venue}
                            onChange={handleChange}
                            placeholder="e.g. Main Auditorium"
                        />
                    </div>

                    <div className="modal-form-group" style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ flex: 1 }}>
                            <label>Category / Tag</label>
                            <select
                                name="tags"
                                required
                                value={form.tags}
                                onChange={handleChange}
                            >
                                {EVENT_TAGS.map(tag => (
                                    <option key={tag} value={tag}>
                                        {tag.charAt(0).toUpperCase() + tag.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label>Contact Email/Phone</label>
                            <input
                                name="contact"
                                required
                                value={form.contact}
                                onChange={handleChange}
                                placeholder="Contact info"
                            />
                        </div>
                    </div>

                    <div className="modal-form-group">
                        <label>External Registration Link</label>
                        <input
                            type="url"
                            name="regLink"
                            required
                            value={form.regLink}
                            onChange={handleChange}
                            placeholder="https://forms.gle/..."
                        />
                    </div>

                    <div className="modal-form-group" style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ flex: 1 }}>
                            <label>Expected Audience Size</label>
                            <input
                                type="number"
                                name="expectedAudienceSize"
                                required
                                min="0"
                                value={form.expectedAudienceSize}
                                onChange={handleChange}
                                placeholder="e.g. 150"
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label>Manual Priority (1-10)</label>
                            <input
                                type="number"
                                name="manualPriority"
                                required
                                min="1"
                                max="10"
                                value={form.manualPriority}
                                onChange={handleChange}
                                placeholder="1-10"
                            />
                        </div>
                    </div>

                    <div className="modal-form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            required
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Describe the event..."
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="modal-btn-cancel" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="modal-btn-submit">
                            {initialData ? "Save Changes" : "Create Event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EventFormModal;
