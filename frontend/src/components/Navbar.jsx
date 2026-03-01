import React from "react";
import { Home, Calendar, Users, BookOpen, Newspaper } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                <img src={logo} alt="Vibez Logo" className="logo-img" />
                <span>Vibez</span>
            </div>

            <ul className="nav-links">
                <li className="active"><Home size={18} /> Home</li>
                <li><Calendar size={18} /> Events</li>
                <li><Users size={18} /> Clubs</li>


            </ul>
        </nav>
    );
};

export default Navbar;