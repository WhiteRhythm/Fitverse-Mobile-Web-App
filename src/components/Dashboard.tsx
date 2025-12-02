import { useState, useEffect } from 'react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Calendar, Clock, Trophy, Zap, Target, QrCode, Wifi, Sparkles, Star, CreditCard } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface DashboardProps {
  user: User;
  getTierColor: (tier: string) => string;
}

export function Dashboard({ user, getTierColor }: DashboardProps) {
  const [showQR, setShowQR] = useState(true);
  const [countdown, setCountdown] = useState(30);
  const [qrTimestamp, setQrTimestamp] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update QR code timestamp only when countdown resets to 30
  useEffect(() => {
    if (countdown === 30) {
      setQrTimestamp(Date.now());
    }
  }, [countdown]);

  const daysUntilRenewal = Math.ceil(
    (new Date(user.subscriptionEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Platinum':
        return <Sparkles className="w-6 h-6" />;
      case 'Gold':
      case 'Silver':
      case 'Bronze':
        return <Star className="w-6 h-6" />;
      default:
        return <CreditCard className="w-6 h-6" />;
    }
  };

  const qrData = JSON.stringify({
    userId: user.id,
    membershipTier: user.membershipTier,
    email: user.email,
    validUntil: user.subscriptionEnd,
    timestamp: qrTimestamp // Uses stable timestamp that only changes every 30s
  });

  const stats = [
    { label: 'Workouts', value: '24', icon: Zap, color: 'text-orange-500', bgColor: 'bg-orange-500/20' },
    { label: 'Days Active', value: '18', icon: Calendar, color: 'text-blue-500', bgColor: 'bg-blue-500/20' },
    { label: 'Hours', value: '36', icon: Clock, color: 'text-purple-500', bgColor: 'bg-purple-500/20' },
    { label: 'Goals Met', value: '8', icon: Target, color: 'text-green-500', bgColor: 'bg-green-500/20' },
  ];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Membership Card */}
      <div className="relative">
        <div
          className={`bg-gradient-to-br ${getTierColor(
            user.membershipTier
          )} rounded-3xl p-6 shadow-2xl text-white overflow-hidden`}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full -ml-16 -mb-16"></div>
          </div>

          {/* Card Content */}
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="text-white/90 text-sm mb-1">FitVerse Member</p>
                <h3 className="text-2xl font-bold">{user.membershipTier}</h3>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                {getTierIcon(user.membershipTier)}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-white/80 text-xs mb-1">Member Name</p>
                <p className="font-bold text-lg">{user.name}</p>
              </div>

              <div className="flex gap-6">
                <div>
                  <p className="text-white/80 text-xs mb-1">Member ID</p>
                  <p className="font-mono">FV-{user.id.padStart(6, '0')}</p>
                </div>
                <div>
                  <p className="text-white/80 text-xs mb-1">Valid Until</p>
                  <p className="font-mono">
                    {new Date(user.subscriptionEnd).toLocaleDateString('en-GB', {
                      month: '2-digit',
                      year: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">FV</span>
                </div>
                <span className="text-sm font-medium">FitVerse Bangkok</span>
              </div>
              {user.hasPersonalTrainer && (
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium">PT Member</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* QR/NFC Toggle */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setShowQR(true)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${
              showQR ? 'bg-white shadow-sm' : 'text-gray-600'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span className="text-sm font-medium">QR Code</span>
          </button>
          <button
            onClick={() => setShowQR(false)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${
              !showQR ? 'bg-white shadow-sm' : 'text-gray-600'
            }`}
          >
            <Wifi className="w-4 h-4" />
            <span className="text-sm font-medium">NFC</span>
          </button>
        </div>
      </div>

      {/* QR Code or NFC Display */}
      {showQR ? (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-center mb-4">
            <h3 className="font-bold text-gray-900 mb-1">Scan to Check-In</h3>
            <p className="text-sm text-gray-500">Present this QR code at the entrance</p>
          </div>
          <div className="flex justify-center p-6 bg-gray-50 rounded-xl">
            <QRCodeSVG value={qrData} size={200} level="H" />
          </div>
          
          {/* Countdown Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span className="font-medium">Refreshing code...</span>
              <span className="font-mono">{countdown}s</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${(countdown / 30) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-center mb-4">
            <h3 className="font-bold text-gray-900 mb-1">NFC Access</h3>
            <p className="text-sm text-gray-500">Tap your phone at the entrance</p>
          </div>
          <div className="flex justify-center p-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center">
                <Wifi className="w-16 h-16 text-white" />
              </div>
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">Hold near NFC reader to access</p>
          </div>
        </div>
      )}

      {/* Welcome Section */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-gray-400 text-sm">Welcome</p>
            <h2 className="text-2xl font-bold text-white">{user.name}</h2>
          </div>
          <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getTierColor(user.membershipTier)}`}>
            <span className="text-white text-xs font-medium">{user.membershipTier}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-300 bg-blue-500/20 rounded-lg p-3">
          <Award className="w-4 h-4 text-blue-400" />
          <span>Membership expires in {daysUntilRenewal} days</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-700">
              <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Today's Schedule */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Today's Schedule</h3>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>
        <div className="space-y-3">
          <div className="flex gap-3 p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-500/30 rounded-lg flex items-center justify-center">
              <span className="text-blue-400 font-bold">9AM</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-white">Cardio Blast</p>
              <p className="text-sm text-gray-400">45 minutes • Zone A</p>
            </div>
          </div>
          <div className="flex gap-3 p-3 bg-orange-500/20 rounded-lg border border-orange-500/30">
            <div className="flex-shrink-0 w-12 h-12 bg-orange-500/30 rounded-lg flex items-center justify-center">
              <span className="text-orange-400 font-bold">2PM</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-white">Weight Training</p>
              <p className="text-sm text-gray-400">60 minutes • Zone B</p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white mb-1">Achievement Unlocked!</h3>
            <p className="text-white/90 text-sm">
              You've completed 7 days straight! Keep up the amazing work! 🔥
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <h3 className="font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="p-4 bg-blue-500/20 rounded-xl hover:bg-blue-500/30 transition-colors text-left border border-blue-500/30">
            <div className="w-10 h-10 bg-blue-500/30 rounded-lg flex items-center justify-center mb-2">
              <Calendar className="w-5 h-5 text-blue-400" />
            </div>
            <p className="font-medium text-white text-sm">Book Class</p>
          </button>
          <button className="p-4 bg-orange-500/20 rounded-xl hover:bg-orange-500/30 transition-colors text-left border border-orange-500/30">
            <div className="w-10 h-10 bg-orange-500/30 rounded-lg flex items-center justify-center mb-2">
              <Trophy className="w-5 h-5 text-orange-400" />
            </div>
            <p className="font-medium text-white text-sm">View Goals</p>
          </button>
        </div>
      </div>

      {/* Gym Image */}
      <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-700">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1632077804406-188472f1a810?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2Mzk3NTE2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="FitVerse Gym"
          className="w-full h-48 object-cover"
        />
        <div className="bg-gray-800 p-4">
          <h4 className="font-bold text-white mb-1">Visit Our Bangkok Locations</h4>
          <p className="text-sm text-gray-400">3 premium gyms across the city</p>
        </div>
      </div>
    </div>
  );
}