import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { Home, Calendar, Users, User, LogOut, ChevronDown } from "lucide-react";
import logo from "../assets/logo.png";

// Simple JWT payload decoder (no library needed)
function decodeToken(token) {
    try {
        const payload = token.split(".")[1];
        return JSON.parse(atob(payload));
    } catch {
        return null;
    }
}

const Navbar = () => {
    const [user, setUser] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Check token on mount and whenever the route changes
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const decoded = decodeToken(token);
            if (decoded) {
                setUser(decoded);
            } else {
                localStorage.removeItem("token");
                setUser(null);
            }
        } else {
            setUser(null);
        }
    }, [location]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        setDropdownOpen(false);
        navigate("/login");
    };

    return (
        <nav className="navbar">

            {/* Logo */}
            <div className="logo">
                <img src={logo} alt="Logo" className="logo-img" />
                <span>Campus Hub</span>
            </div>

            {/* Navigation + Auth */}
            <div className="nav-container">

                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <Home size={18} />
                    Home
                </NavLink>

                <NavLink
                    to="/events"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <Calendar size={18} />
                    Events
                </NavLink>

                <NavLink
                    to="/clubs"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <Users size={18} />
                    Clubs
                </NavLink>

                {/* Conditional: Login button OR Profile dropdown */}
                {!user ? (
                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            isActive ? "nav-item active" : "nav-item"
                        }
                    >
                        Login
                    </NavLink>
                ) : (
                    <div className="profile-wrapper" ref={dropdownRef}>
                        <button
                            className="profile-btn"
                            onClick={() => setDropdownOpen((prev) => !prev)}
                        >
                            <div className="profile-avatar">
                                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <ChevronDown size={16} className={`chevron ${dropdownOpen ? "open" : ""}`} />
                        </button>

                        {dropdownOpen && (
                            <div className="profile-dropdown">
                                <div className="dropdown-header">
                                    <div className="dropdown-avatar">
                                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                                    </div>
                                    <div className="dropdown-info">
                                        <span className="dropdown-name">{user.name || "User"}</span>
                                        <span className="dropdown-email">{user.email}</span>
                                    </div>
                                </div>
                                <div className="dropdown-divider" />
                                <button className="dropdown-logout" onClick={handleLogout}>
                                    <LogOut size={16} />
                                    Log out
                                </button>
                            </div>
                        )}
                    </div>
                )}

            </div>
        </nav>
    );
};

export default Navbar;