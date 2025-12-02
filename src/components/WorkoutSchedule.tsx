import { useState } from 'react';
import { User } from '../App';
import { Calendar, Plus, Clock, MapPin, Users, Edit, Trash2, Check } from 'lucide-react';

interface WorkoutScheduleProps {
  user: User;
}

interface Workout {
  id: string;
  title: string;
  type: 'cardio' | 'strength' | 'yoga' | 'hiit' | 'class';
  date: string;
  time: string;
  duration: number;
  location: string;
  trainer?: string;
  completed: boolean;
}

export function WorkoutSchedule({ user }: WorkoutScheduleProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');

  const workouts: Workout[] = [
    {
      id: '1',
      title: 'Morning Cardio',
      type: 'cardio',
      date: '2025-11-24',
      time: '07:00',
      duration: 45,
      location: 'Zone A - Cardio Area',
      completed: true,
    },
    {
      id: '2',
      title: 'Upper Body Strength',
      type: 'strength',
      date: '2025-11-24',
      time: '17:00',
      duration: 60,
      location: 'Zone B - Weight Room',
      trainer: 'Alex Thompson',
      completed: false,
    },
    {
      id: '3',
      title: 'Yoga Flow',
      type: 'yoga',
      date: '2025-11-25',
      time: '09:00',
      duration: 50,
      location: 'Studio 1',
      trainer: 'Sarah Martinez',
      completed: false,
    },
    {
      id: '4',
      title: 'HIIT Training',
      type: 'hiit',
      date: '2025-11-25',
      time: '18:30',
      duration: 30,
      location: 'Zone C - Functional Area',
      completed: false,
    },
    {
      id: '5',
      title: 'Lower Body Strength',
      type: 'strength',
      date: '2025-11-26',
      time: '16:00',
      duration: 60,
      location: 'Zone B - Weight Room',
      completed: false,
    },
    {
      id: '6',
      title: 'Group Spin Class',
      type: 'class',
      date: '2025-11-27',
      time: '19:00',
      duration: 45,
      location: 'Studio 2',
      trainer: 'Michael Chen',
      completed: false,
    },
  ];

  const getTypeColor = (type: Workout['type']) => {
    switch (type) {
      case 'cardio':
        return 'bg-orange-100 text-orange-700';
      case 'strength':
        return 'bg-blue-100 text-blue-700';
      case 'yoga':
        return 'bg-purple-100 text-purple-700';
      case 'hiit':
        return 'bg-red-100 text-red-700';
      case 'class':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDaysInWeek = () => {
    const days = [];
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - currentDay + 1);

    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const weekDays = getDaysInWeek();

  const getTodayWorkouts = () => {
    const today = new Date().toISOString().split('T')[0];
    return workouts.filter((w) => w.date === today);
  };

  const getUpcomingWorkouts = () => {
    const today = new Date().toISOString().split('T')[0];
    return workouts.filter((w) => w.date >= today).slice(0, 5);
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Workout Schedule</h2>
          <p className="text-gray-400">Plan your fitness routine</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="w-12 h-12 bg-gradient-to-r from-blue-600 to-sky-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 bg-gray-700 rounded-lg p-1">
        <button
          onClick={() => setViewMode('week')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            viewMode === 'week' ? 'bg-gray-800 shadow-sm text-white' : 'text-gray-400'
          }`}
        >
          Week View
        </button>
        <button
          onClick={() => setViewMode('month')}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            viewMode === 'month' ? 'bg-gray-800 shadow-sm text-white' : 'text-gray-400'
          }`}
        >
          Month View
        </button>
      </div>

      {/* Week Calendar */}
      {viewMode === 'week' && (
        <div className="bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-700">
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              const dayWorkouts = workouts.filter(
                (w) => w.date === day.toISOString().split('T')[0]
              );

              return (
                <div key={index} className="text-center">
                  <p className="text-xs text-gray-400 mb-2">
                    {day.toLocaleDateString('en-US', { weekday: 'short' })}
                  </p>
                  <button
                    className={`w-full aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                      isToday
                        ? 'bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-md'
                        : dayWorkouts.length > 0
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                    }`}
                  >
                    <span className="font-bold">{day.getDate()}</span>
                    {dayWorkouts.length > 0 && (
                      <div className="flex gap-0.5 mt-1">
                        {dayWorkouts.slice(0, 3).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1 h-1 rounded-full ${
                              isToday ? 'bg-white' : 'bg-blue-400'
                            }`}
                          ></div>
                        ))}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Today's Workouts */}
      {getTodayWorkouts().length > 0 && (
        <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
          <h3 className="font-bold text-white mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {getTodayWorkouts().map((workout) => (
              <div
                key={workout.id}
                className={`p-4 rounded-xl border-2 ${
                  workout.completed ? 'border-green-500/30 bg-green-500/20' : 'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${getTypeColor(
                          workout.type
                        )}`}
                      >
                        {workout.type.toUpperCase()}
                      </span>
                      {workout.completed && (
                        <div className="flex items-center gap-1 text-green-400">
                          <Check className="w-4 h-4" />
                          <span className="text-xs font-medium">Completed</span>
                        </div>
                      )}
                    </div>
                    <h4 className="font-bold text-white">{workout.title}</h4>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>
                      {workout.time} • {workout.duration} min
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{workout.location}</span>
                  </div>
                  {workout.trainer && (
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>With {workout.trainer}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-3">
                  {!workout.completed && (
                    <button className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                      Mark Complete
                    </button>
                  )}
                  <button className="p-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-gray-300" />
                  </button>
                  <button className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Workouts */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <h3 className="font-bold text-white mb-4">Upcoming Workouts</h3>
        <div className="space-y-3">
          {getUpcomingWorkouts().map((workout) => (
            <div
              key={workout.id}
              className="flex items-start gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-blue-500/20 transition-colors cursor-pointer border border-gray-600"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-gray-600 rounded-lg flex flex-col items-center justify-center shadow-sm">
                <span className="text-xs text-gray-400">
                  {new Date(workout.date).toLocaleDateString('en-US', { month: 'short' })}
                </span>
                <span className="font-bold text-white">
                  {new Date(workout.date).getDate()}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-white truncate">{workout.title}</h4>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${getTypeColor(
                      workout.type
                    )}`}
                  >
                    {workout.type}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {workout.time}
                  </span>
                  <span>{workout.duration} min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl p-6 shadow-lg text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold">This Week</h3>
            <p className="text-white/90 text-sm">Your weekly summary</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold">5</p>
            <p className="text-white/80 text-xs">Workouts</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">4.5</p>
            <p className="text-white/80 text-xs">Hours</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">3.2k</p>
            <p className="text-white/80 text-xs">Calories</p>
          </div>
        </div>
      </div>

      {/* Add Workout Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-gray-800 rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto border border-gray-700">
            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 px-6 py-4 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xl text-white">Add Workout</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors text-white"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Workout Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Morning Run"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Cardio', 'Strength', 'Yoga', 'HIIT', 'Class'].map((type) => (
                    <button
                      key={type}
                      className="px-4 py-2 border-2 border-gray-600 bg-gray-700 text-white rounded-lg hover:border-blue-500 hover:bg-blue-500/20 transition-colors text-sm font-medium"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  placeholder="60"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                <select className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                  <option>Zone A - Cardio Area</option>
                  <option>Zone B - Weight Room</option>
                  <option>Zone C - Functional Area</option>
                  <option>Studio 1</option>
                  <option>Studio 2</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 border-2 border-gray-600 text-gray-300 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white rounded-lg font-medium hover:from-blue-700 hover:to-sky-600 transition-all shadow-lg">
                  Add Workout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}