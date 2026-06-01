import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { Home, BarChart2, List, CalendarOff, BellRing } from "lucide-react";

import DashboardHome from "./pages/DashboardHome";
import Analytics from "./pages/Analytics";
import Leaderboard from "./pages/Leaderboard";
import LockSchedule from "./pages/LockSchedule";
import NudgesFeed from "./pages/NudgesFeed";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen max-w-[375px] mx-auto bg-slate-900 text-white font-sans overflow-hidden border-x border-slate-800 shadow-2xl relative">
        <div className="flex-1 overflow-y-auto pb-16 scrollbar-hide">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/schedule" element={<LockSchedule />} />
            <Route path="/nudges" element={<NudgesFeed />} />
          </Routes>
        </div>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center px-2 z-50">
          <NavItem to="/" icon={<Home size={24} />} label="Home" />
          <NavItem to="/analytics" icon={<BarChart2 size={24} />} label="Stats" />
          <NavItem to="/schedule" icon={<CalendarOff size={24} />} label="Lock" />
          <NavItem to="/leaderboard" icon={<List size={24} />} label="Rank" />
          <NavItem to="/nudges" icon={<BellRing size={24} />} label="Nudges" />
        </nav>
      </div>
    </Router>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center w-16 h-full transition-colors ${
          isActive ? "text-teal-400" : "text-slate-400 hover:text-slate-200"
        }`
      }
    >
      {icon}
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </NavLink>
  );
}
