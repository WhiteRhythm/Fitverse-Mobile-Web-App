import { useState } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { SubscriptionPlans } from './components/SubscriptionPlans';
import { PersonalTrainers } from './components/PersonalTrainers';
import { ProgressTracking } from './components/ProgressTracking';
import { WorkoutSchedule } from './components/WorkoutSchedule';
import { Menu, X, Home, Calendar, TrendingUp, Users, ShoppingBag } from 'lucide-react';

export type MembershipTier = 'Platinum' | 'Gold' | 'Silver' | 'Bronze';

export interface User {
  id: string;
  name: string;
  email: string;
  membershipTier: MembershipTier;
  subscriptionEnd: string;
  joinDate: string;
  hasPersonalTrainer: boolean;
  trainerName?: string;
}

type View = 'dashboard' | 'plans' | 'trainers' | 'progress' | 'schedule';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('dashboard');
  };

  const getTierColor = (tier: MembershipTier) => {
    switch (tier) {
      case 'Platinum':
        return 'from-slate-300 to-slate-500';
      case 'Gold':
        return 'from-yellow-300 to-yellow-600';
      case 'Silver':
        return 'from-gray-300 to-gray-500';
      case 'Bronze':
        return 'from-orange-300 to-orange-600';
      default:
        return 'from-gray-300 to-gray-500';
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const menuItems = [
    { id: 'dashboard' as View, label: 'Home', icon: Home },
    { id: 'plans' as View, label: 'Plans', icon: ShoppingBag },
    { id: 'trainers' as View, label: 'Trainers', icon: Users },
    { id: 'progress' as View, label: 'Progress', icon: TrendingUp },
    { id: 'schedule' as View, label: 'Schedule', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 shadow-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center">
              <span className="text-white font-bold">FV</span>
            </div>
            <div>
              <h1 className="font-bold text-white">FitVerse</h1>
              <p className="text-xs text-gray-400">Bangkok's Premier Gym</p>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-300"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-gray-700 bg-gray-800">
            <nav className="px-4 py-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      currentView === item.id
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors mt-2"
              >
                <X className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {currentView === 'dashboard' && <Dashboard user={user!} getTierColor={getTierColor} />}
        {currentView === 'plans' && <SubscriptionPlans currentTier={user!.membershipTier} />}
        {currentView === 'trainers' && <PersonalTrainers user={user!} />}
        {currentView === 'progress' && <ProgressTracking user={user!} />}
        {currentView === 'schedule' && <WorkoutSchedule user={user!} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 px-2 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {menuItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'text-blue-400'
                    : 'text-gray-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
