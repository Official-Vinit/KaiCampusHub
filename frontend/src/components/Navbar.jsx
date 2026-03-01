import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Calendar, Users } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
    return (
        <nav className="navbar">

            {/* Logo */}
            <div className="logo">
                <img src={logo} alt="Logo" className="logo-img" />
                <span>Campus Hub</span>
            </div>

            {/* Navigation */}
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

                {/* Login */}
                <NavLink
                    to="/login"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    Login
                </NavLink>

                {/* Signup */}


            </div>
        </nav>
    );
};

export default Navbar;