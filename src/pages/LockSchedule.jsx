import React, { useState } from "react";
import { Plus, Clock, Moon, BookOpen } from "lucide-react";

export default function LockSchedule() {
  const [schedules] = useState([
    { id: 1, title: "Deep Sleep", time: "10:00 PM - 6:00 AM", days: "Everyday", icon: <Moon size={18} className="text-indigo-400" /> },
    { id: 2, title: "Morning Lectures", time: "9:00 AM - 1:00 PM", days: "Mon - Fri", icon: <BookOpen size={18} className="text-blue-400" /> },
    { id: 3, title: "Study Block", time: "4:00 PM - 6:00 PM", days: "Mon - Fri", icon: <Clock size={18} className="text-teal-400" /> },
  ]);

  const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="p-5 flex flex-col space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Lock Schedule
          </h1>
          <p className="text-slate-400 text-sm mt-1">Manage offline periods</p>
        </div>
        <button className="bg-teal-500 text-white p-2 rounded-full hover:bg-teal-400 transition-colors shadow-[0_0_15px_rgba(20,184,166,0.4)]">
          <Plus size={20} />
        </button>
      </header>

      {/* Mini Timetable Grid Overview */}
      <div className="bg-slate-800 rounded-2xl p-4">
        <h3 className="text-sm font-semibold mb-3 text-slate-200">Active Days</h3>
        <div className="flex justify-between">
            {daysOfWeek.map((d, i) => (
                <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold
                    ${i < 5 ? "bg-teal-500/20 text-teal-400 border border-teal-500/30" : "bg-slate-700 text-slate-400"}
                `}>
                    {d}
                </div>
            ))}
        </div>
      </div>

      {/* Schedule List */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-300 ml-1">Your Schedules</h3>
        {schedules.map((schedule) => (
          <div key={schedule.id} className="bg-slate-800 p-4 rounded-xl flex items-center gap-4 relative overflow-hidden">
            <div className="bg-slate-700/50 p-3 rounded-full">
              {schedule.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-sm text-slate-100">{schedule.title}</h4>
              <p className="text-xs text-slate-400 mt-1">{schedule.time} • {schedule.days}</p>
            </div>
            
            {/* Toggle switch mockup */}
            <div className="w-10 h-6 bg-teal-500 rounded-full p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full translate-x-4 shadow-sm"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
