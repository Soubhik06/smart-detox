import React from "react";
import { Trophy, Medal, Award } from "lucide-react";

export default function Leaderboard() {
  const users = [
    { rank: 1, name: "Aryan S.", hours: 32.5, isMe: false },
    { rank: 2, name: "Neha K.", hours: 29.0, isMe: false },
    { rank: 3, name: "Rahul M.", hours: 28.5, isMe: false },
    { rank: 4, name: "Isha V.", hours: 26.2, isMe: false },
    { rank: 5, name: "You", hours: 24.5, isMe: true },
    { rank: 6, name: "Kabir D.", hours: 21.0, isMe: false },
    { rank: 7, name: "Ananya P.", hours: 19.5, isMe: false },
    { rank: 8, name: "Rohan J.", hours: 18.2, isMe: false },
    { rank: 9, name: "Simran T.", hours: 16.0, isMe: false },
    { rank: 10, name: "Karan B.", hours: 14.5, isMe: false },
  ];

  return (
    <div className="p-5 flex flex-col space-y-6">
      <header>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          Leaderboard
        </h1>
        <p className="text-slate-400 text-sm mt-1">Hostel Block B - This Week</p>
      </header>

      {/* Top 3 Podium */}
      <div className="flex justify-center items-end gap-3 mt-4 h-32 px-4">
        {/* 2nd Place */}
        <div className="flex flex-col items-center flex-1">
          <Medal className="text-slate-300 mb-1" size={24} />
          <div className="w-full bg-slate-700 h-16 rounded-t-lg flex flex-col items-center justify-end pb-2 relative">
            <span className="text-xs font-bold truncate w-full text-center px-1">Neha K.</span>
            <span className="text-[10px] text-slate-400">29h</span>
          </div>
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center flex-1">
          <Trophy className="text-yellow-400 mb-1" size={32} />
          <div className="w-full bg-teal-600/60 h-24 rounded-t-lg flex flex-col items-center justify-end pb-2 border-t-2 border-teal-400 relative">
            <span className="text-xs font-bold truncate w-full text-center px-1">Aryan S.</span>
            <span className="text-[10px] text-teal-200">32.5h</span>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center flex-1">
          <Award className="text-amber-600 mb-1" size={24} />
          <div className="w-full bg-slate-700 h-12 rounded-t-lg flex flex-col items-center justify-end pb-2 relative">
            <span className="text-xs font-bold truncate w-full text-center px-1">Rahul M.</span>
            <span className="text-[10px] text-slate-400">28.5h</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-2xl p-2 shadow-lg flex-1">
        <ul className="space-y-1">
          {users.slice(3).map((user) => (
            <li
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded-xl ${
                user.isMe ? "bg-blue-600/20 border border-blue-500/30" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`text-sm font-bold w-4 text-center ${user.isMe ? "text-blue-400" : "text-slate-500"}`}>
                  {user.rank}
                </span>
                <span className={`text-sm font-medium ${user.isMe ? "text-blue-100" : "text-slate-200"}`}>
                  {user.name}
                </span>
              </div>
              <span className={`text-xs font-semibold ${user.isMe ? "text-blue-400" : "text-slate-400"}`}>
                {user.hours}h
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
