import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EventsPage from "./pages/EventsPage";
import ClubsPage from "./pages/ClubsPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./auth/LoginPage";
import SignupPage from "./auth/SignupPage";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsPage />} />

        <Route path="/clubs" element={<ClubsPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

      </Routes>
    </Router>
  );
}

export default App;