// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { 
  Grid, BarChart3, CalendarDays, BookOpen, CheckSquare, FileText, User, LogOut,
  TrendingUp, Target, Flame, Clock, Play, RotateCcw 
} from 'lucide-react';
// import MiniHeatmap from '@/components/MiniHeatmap'; // assume this exists

const Dashboard = () => {
  // Mock data (replace with real fetches later)
  const userName = "Gold";
  const stats = {
    totalHours: 0,
    productiveDays: 0,
    currentStreak: 0,
    longestStreak: 0,
  };
  const timerStatus = "Idle";
  const focusTime = "50:00";
  const cycle = 1;
  const totalCycles = 3;

  return (
<div style={{ isolation: 'isolate' }}>
  {/* all your dashboard content */
    
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* ─── FIXED LEFT SIDEBAR ─── */}
      <aside className="w-64 bg-black text-white flex flex-col h-full">
        {/* Brand / Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-black tracking-tight">FocusFlow</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-8 space-y-1 overflow-y-auto">
          {[
            { icon: Grid, label: 'Dashboard', active: true },
            { icon: BarChart3, label: 'Heatmap' },
            { icon: CalendarDays, label: 'Tasks' },
            { icon: BookOpen, label: 'Diary' },
            { icon: CheckSquare, label: 'Habits' },
            { icon: FileText, label: 'Notes' },
            { icon: User, label: 'Profile' },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className={`
                flex items-center px-4 py-3 rounded-lg text-sm font-medium
                ${item.active 
                  ? 'bg-white/10 text-white' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                transition-colors
              `}
            >
              <item.icon className="mr-3 w-5 h-5" />
              {item.label}
            </a>
          ))}
        </nav>

        {/* Logout at bottom */}
        <div className="p-4 border-t border-gray-800 mt-auto">
          <button className="
            flex items-center w-full px-4 py-3 text-gray-400 
            hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium
            transition-colors
          ">
            <LogOut className="mr-3 w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* ─── MAIN CONTENT AREA ─── */}
      <main className="flex-1 overflow-y-auto">
        {/* Header / Welcome */}
        <div className="p-8 border-b bg-white">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Welcome back, <span className="text-green-600">{userName}</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Here's your productivity overview
          </p>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 lg:p-10">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard 
              icon={TrendingUp} 
              label="Total Hours" 
              value={stats.totalHours} 
            />
            <StatCard 
              icon={Target} 
              label="Productive Days" 
              value={stats.productiveDays} 
            />
            <StatCard 
              icon={Flame} 
              label="Current Streak" 
              value={stats.currentStreak} 
              highlight 
            />
            <StatCard 
              icon={Clock} 
              label="Longest Streak" 
              value={stats.longestStreak} 
              highlight 
            />
          </div>

          {/* Timer Status + Focus Time */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Timer Status */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-5">Timer Status</h2>
              <div className="flex items-center gap-4">
                <div className={`w-4 h-4 rounded-full ${timerStatus === 'Idle' ? 'bg-gray-400' : 'bg-green-500 animate-pulse'}`}></div>
                <span className="text-base font-medium text-gray-700">{timerStatus}</span>
              </div>
            </div>

            {/* Focus Time Display */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm flex flex-col items-center justify-center">
              <div className="flex justify-between w-full mb-6">
                <h2 className="text-2xl font-bold">Focus Time</h2>
                <span className="text-sm text-gray-500">Minimize</span>
              </div>

              <div className="text-7xl md:text-8xl font-black text-gray-900 tracking-tighter mb-8">
                {focusTime}
              </div>

              <div className="flex gap-4 w-full max-w-sm">
                <button className="
                  flex-1 bg-black text-white text-lg font-bold 
                  py-5 rounded-xl hover:bg-gray-900 transition-colors
                  flex items-center justify-center gap-3
                ">
                  <Play size={20} />
                  Start
                </button>

                <button className="
                  bg-gray-200 p-5 rounded-xl hover:bg-gray-300 transition-colors
                ">
                  <RotateCcw size={20} />
                </button>
              </div>

              <div className="mt-8 flex items-center justify-between w-full max-w-sm">
                <span className="text-lg font-medium">
                  Cycle {cycle} of {totalCycles}
                </span>
                <span className="
                  bg-green-600 text-white text-xs px-4 py-1.5 
                  rounded-full font-medium
                ">
                  Made with Emergent
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activity / Mini Heatmap */}
          <div className="mt-10 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-5">Recent Activity</h2>
            <MiniHeatmap /> {/* ← your component or placeholder */}
          </div>
        </div>
      </main>
    </div>
    }
</div>
  );
};

// Reusable Stat Card
const StatCard = ({ icon: Icon, label, value, highlight = false }) => (
  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
    <div className="flex items-center gap-3 mb-3">
      <Icon size={20} strokeWidth={1.5} className="text-gray-600" />
      <span className="text-sm text-gray-600 font-medium">{label}</span>
    </div>
    <div className={`text-4xl font-bold ${highlight ? 'text-green-600' : 'text-gray-900'}`}>
      {value}
    </div>
  </div>

);

export default Dashboard;