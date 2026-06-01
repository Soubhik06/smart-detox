import React from "react";
import { Lock, Unlock, Zap } from "lucide-react";

export default function DashboardHome() {
  const goalMinutes = 300; // 5 hours
  const currentMinutes = 270; // 4h 30m
  const progressPercent = (currentMinutes / goalMinutes) * 100;

  return (
    <div className="p-5 flex flex-col space-y-6">
      <header>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-slate-400 text-sm mt-1">Today, Oct 12</p>
      </header>

      {/* Circular Progress Ring */}
      <div className="flex justify-center items-center py-6">
        <div className="relative w-48 h-48 rounded-full bg-slate-800 flex items-center justify-center shadow-[0_0_30px_rgba(20,184,166,0.15)]">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="88" strokeWidth="12" className="stroke-slate-700 fill-none" />
            <circle
              cx="96"
              cy="96"
              r="88"
              strokeWidth="12"
              className="stroke-teal-500 fill-none"
              strokeDasharray="553"
              strokeDashoffset={553 - (553 * progressPercent) / 100}
              strokeLinecap="round"
            />
          </svg>
          <div className="text-center z-10">
            <p className="text-3xl font-bold text-white">4h 30m</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Phone Free</p>
          </div>
        </div>
      </div>

      {/* Motivational Nudge */}
      <div className="bg-slate-800/60 rounded-2xl p-4 border border-teal-500/20 flex items-start gap-3">
        <div className="bg-teal-500/10 p-2 rounded-xl text-teal-400">
          <Zap size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-sm">Great job!</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            You're just 30 min away from your daily goal. Keep it up!
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center">
          <Lock className="text-blue-400 mb-2" size={24} />
          <p className="text-2xl font-semibold">3</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-wide">Sessions</p>
        </div>
        <div className="bg-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center">
          <Unlock className="text-slate-400 mb-2" size={24} />
          <p className="text-2xl font-semibold">12</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-wide">Unlocks Today</p>
        </div>
      </div>
    </div>
  );
}
