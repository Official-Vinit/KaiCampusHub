import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./RegisterPage.css";

const RegisterPage = () => {
    const location = useLocation();
    const eventName = location.state?.eventName || "Selected Event";

    const [form, setForm] = useState({
        name: "",
        roll: "",
        department: "",
        email: "",
        agree: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((f) => ({
            ...f,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.agree) {
            alert("You must agree before registering.");
            return;
        }

        console.log("Registered for:", eventName);
        console.log("Student Data:", form);

        alert(`Successfully Registered for ${eventName}!`);

        setForm({
            name: "",
            roll: "",
            department: "",
            email: "",
            agree: false,
        });
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h1>Event Registration</h1>

                <p className="event-title">
                    Registering for: <strong>{eventName}</strong>
                </p>

                <form onSubmit={handleSubmit} className="register-form">

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Roll Number</label>
                        <input
                            name="roll"
                            value={form.roll}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Department</label>
                        <input
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="agree"
                                checked={form.agree}
                                onChange={handleChange}
                            />
                            I will be responsible for my participation in all activities.
                        </label>
                    </div>

                    <button type="submit" className="primary-btn">
                        Confirm Registration
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;