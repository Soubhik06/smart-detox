import React from "react";
import { Zap, Flame, Target, Trophy, Info } from "lucide-react";

export default function NudgesFeed() {
  const nudges = [
    {
      id: 1,
      type: "alert",
      icon: <Info size={20} className="text-blue-400" />,
      title: "Usage Update",
      message: "You have used 1h 45min of phone time today outside your lockbox.",
      time: "20 min ago",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20"
    },
    {
      id: 2,
      type: "achievement",
      icon: <Flame size={20} className="text-orange-400" />,
      title: "Streak Achieved!",
      message: "3-day streak! You've hit your daily goal for 72 hours straight.",
      time: "2 hours ago",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/20"
    },
    {
      id: 3,
      type: "ai_insight",
      icon: <Target size={20} className="text-teal-400" />,
      title: "AI Insight",
      message: "Your GPA improvement estimate based on this week's focus time: +0.3",
      time: "Yesterday",
      bgColor: "bg-teal-500/10",
      borderColor: "border-teal-500/20"
    },
    {
      id: 4,
      type: "milestone",
      icon: <Trophy size={20} className="text-yellow-400" />,
      title: "Top 50%",
      message: "You entered the top 50% of your college leaderboard this week!",
      time: "Yesterday",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20"
    },
    {
      id: 5,
      type: "alert",
      icon: <Zap size={20} className="text-slate-300" />,
      title: "Schedule Reminder",
      message: "Your 'Study Block' lock period begins in 30 minutes.",
      time: "Yesterday",
      bgColor: "bg-slate-700/50",
      borderColor: "border-slate-600"
    }
  ];

  return (
    <div className="p-5 flex flex-col space-y-6">
      <header>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          Nudges Feed
        </h1>
        <p className="text-slate-400 text-sm mt-1">Smart insights & alerts</p>
      </header>

      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
        {nudges.map((nudge) => (
          <div key={nudge.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Icon Timeline Dot */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10`}>
                {nudge.icon}
            </div>

            {/* Card */}
            <div className={`w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border ${nudge.bgColor} ${nudge.borderColor} backdrop-blur-sm`}>
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-sm text-slate-100">{nudge.title}</h4>
                <span className="text-[10px] text-slate-500 font-medium">{nudge.time}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {nudge.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
