import { User } from '../App';
import { TrendingUp, TrendingDown, Minus, Target, Award, Flame, Activity } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProgressTrackingProps {
  user: User;
}

export function ProgressTracking({ user }: ProgressTrackingProps) {
  // Mock data for charts
  const weightData = [
    { date: 'Week 1', weight: 78 },
    { date: 'Week 2', weight: 77.5 },
    { date: 'Week 3', weight: 77 },
    { date: 'Week 4', weight: 76.5 },
    { date: 'Week 5', weight: 76.2 },
    { date: 'Week 6', weight: 75.8 },
  ];

  const workoutData = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 75 },
    { day: 'Fri', minutes: 50 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 0 },
  ];

  const caloriesData = [
    { date: 'Nov 18', calories: 420 },
    { date: 'Nov 19', calories: 580 },
    { date: 'Nov 20', calories: 350 },
    { date: 'Nov 21', calories: 680 },
    { date: 'Nov 22', calories: 520 },
    { date: 'Nov 23', calories: 750 },
    { date: 'Nov 24', calories: 600 },
  ];

  const stats = [
    {
      label: 'Current Weight',
      value: '75.8 kg',
      change: -2.2,
      icon: TrendingDown,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Body Fat',
      value: '18.5%',
      change: -3.1,
      icon: TrendingDown,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Muscle Mass',
      value: '42.3 kg',
      change: +1.8,
      icon: TrendingUp,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'BMI',
      value: '23.4',
      change: -0.7,
      icon: Minus,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
    },
  ];

  const goals = [
    { label: 'Weight Goal', current: 75.8, target: 72, unit: 'kg', progress: 60 },
    { label: 'Body Fat Goal', current: 18.5, target: 15, unit: '%', progress: 47 },
    { label: 'Weekly Workouts', current: 5, target: 6, unit: 'days', progress: 83 },
  ];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto pb-24">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Progress Tracking</h2>
        <p className="text-gray-400">Monitor your fitness journey</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-700">
              <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-400 mb-2">{stat.label}</p>
              <div className="flex items-center gap-1">
                <Icon className={`w-3 h-3 ${stat.color}`} />
                <span className={`text-xs font-medium ${stat.color}`}>
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily Streak / Fiery Progress */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-white">Daily Streak</h3>
              <p className="text-xs text-gray-400">You're on fire!</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-white">4</span>
            <span className="text-gray-400 text-xs ml-1">days</span>
          </div>
        </div>

        <div className="relative h-4 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500"
            style={{ width: '65%' }}
          >
             <div 
               className="absolute inset-0 bg-white/20"
               style={{ 
                 backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', 
                 backgroundSize: '1rem 1rem' 
               }}
             ></div>
          </div>
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
          <span>Level 1</span>
          <span>Level 2</span>
        </div>
      </div>

      {/* Weight Progress Chart */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Weight Progress</h3>
          <select className="text-sm bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500">
            <option>6 Weeks</option>
            <option>3 Months</option>
            <option>6 Months</option>
            <option>1 Year</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <YAxis domain={[74, 79]} tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Calories Burned */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Calories Burned</h3>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>This Week</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={caloriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            <Area
              type="monotone"
              dataKey="calories"
              stroke="#f97316"
              fill="#fb923c"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 flex items-center justify-between p-3 bg-orange-500/20 rounded-lg border border-orange-500/30">
          <span className="text-sm text-gray-300">Weekly Total</span>
          <span className="font-bold text-orange-400">3,900 kcal</span>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Weekly Activity</h3>
          <Activity className="w-5 h-5 text-blue-400" />
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={workoutData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            <Bar dataKey="minutes" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Goals Progress */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-blue-400" />
          <h3 className="font-bold text-white">Your Goals</h3>
        </div>
        <div className="space-y-4">
          {goals.map((goal, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-white">{goal.label}</span>
                <span className="text-sm text-gray-400">
                  {goal.current} / {goal.target} {goal.unit}
                </span>
              </div>
              <div className="relative w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full transition-all"
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
              <div className="mt-1 text-right">
                <span className="text-xs text-blue-400 font-medium">{goal.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white">Recent Achievements</h3>
            <p className="text-white/90 text-sm">Keep crushing it!</p>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { title: '7 Day Streak', date: 'Nov 24, 2025' },
            { title: 'First 5kg Lost', date: 'Nov 20, 2025' },
            { title: '20 Workouts', date: 'Nov 15, 2025' },
          ].map((achievement, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-yellow-900" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{achievement.title}</p>
                  <p className="text-white/70 text-xs">{achievement.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Body Measurements */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <h3 className="font-bold text-white mb-4">Body Measurements</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Chest', value: '98 cm' },
            { label: 'Waist', value: '82 cm' },
            { label: 'Hips', value: '95 cm' },
            { label: 'Arms', value: '35 cm' },
          ].map((measurement, index) => (
            <div key={index} className="p-3 bg-gray-700/50 rounded-lg border border-gray-600">
              <p className="text-xs text-gray-400 mb-1">{measurement.label}</p>
              <p className="font-bold text-white">{measurement.value}</p>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 border-2 border-blue-600 text-blue-400 rounded-lg font-medium hover:bg-blue-600/20 transition-colors">
          Update Measurements
        </button>
      </div>
    </div>
  );
}