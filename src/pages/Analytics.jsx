import React from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LineChart, Line, YAxis } from "recharts";
import { Activity, Clock, CalendarDays } from "lucide-react";

export default function Analytics() {
  const weeklyData = [
    { day: "Mon", hours: 3.5 },
    { day: "Tue", hours: 4.2 },
    { day: "Wed", hours: 2.8 },
    { day: "Thu", hours: 5.1 },
    { day: "Fri", hours: 4.5 },
    { day: "Sat", hours: 6.2 },
    { day: "Sun", hours: 4.5 }, // Today: 4.5
  ];

  const monthlyTrend = [
    { week: "W1", avg: 3.2 },
    { week: "W2", avg: 3.8 },
    { week: "W3", avg: 4.1 },
    { week: "W4", avg: 4.4 },
  ];

  return (
    <div className="p-5 flex flex-col space-y-6">
      <header>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          Analytics
        </h1>
      </header>

      {/* Bar Chart - 7 Days */}
      <div className="bg-slate-800 rounded-2xl p-4">
        <h3 className="text-sm font-semibold mb-4 text-slate-200">Past 7 Days (Hours)</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
              <Tooltip cursor={{ fill: "#1e293b" }} contentStyle={{ backgroundColor: "#0f172a", border: "none" }} />
              <Bar dataKey="hours" fill="#14b8a6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart - Trend */}
      <div className="bg-slate-800 rounded-2xl p-4">
        <h3 className="text-sm font-semibold mb-4 text-slate-200">4-Week Trend (Daily Avg)</h3>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrend}>
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
              <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "none" }} />
              <Line type="monotone" dataKey="avg" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={<Activity className="text-teal-400" size={18} />} label="Longest Streak" value="14 Days" />
        <StatCard icon={<Clock className="text-blue-400" size={18} />} label="Daily Avg" value="4.2 Hrs" />
        <StatCard icon={<CalendarDays className="text-purple-400" size={18} />} label="Total Days" value="45 Days" />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-slate-800 rounded-xl p-3 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-[10px] text-slate-400 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );
}
