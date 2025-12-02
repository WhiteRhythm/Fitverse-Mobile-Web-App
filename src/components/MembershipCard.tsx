import { useState } from 'react';
import { User } from '../App';
import { QRCodeSVG } from 'qrcode.react';
import { CreditCard, Wifi, QrCode, Sparkles, Star } from 'lucide-react';

interface MembershipCardProps {
  user: User;
  getTierColor: (tier: string) => string;
}

export function MembershipCard({ user, getTierColor }: MembershipCardProps) {
  const [showQR, setShowQR] = useState(true);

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
  });

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Digital Membership</h2>
        <p className="text-gray-400">Your gym access card</p>
      </div>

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
                  <span className="text-purple-600 font-bold text-sm">FV</span>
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

      {/* QR Code Display */}
      {showQR ? (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-center mb-4">
            <h3 className="font-bold text-gray-900 mb-1">Scan to Check-In</h3>
            <p className="text-sm text-gray-500">Present this QR code at the entrance</p>
          </div>
          <div className="flex justify-center p-6 bg-gray-50 rounded-xl">
            <QRCodeSVG value={qrData} size={200} level="H" />
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">Code refreshes every 30 seconds</p>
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
              <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Wifi className="w-16 h-16 text-white" />
              </div>
              <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-20"></div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">Hold near NFC reader to access</p>
          </div>
        </div>
      )}

      {/* Membership Info */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900">Membership Benefits</h3>
        
        <div className="space-y-3">
          {user.membershipTier === 'Platinum' && (
            <>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Personal Trainer (Full Year)</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Priority Class Booking</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Free Guest Passes (4/month)</p>
              </div>
            </>
          )}
          {user.membershipTier === 'Gold' && (
            <>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Access to All Locations</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Free Group Classes</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Guest Passes (2/month)</p>
              </div>
            </>
          )}
          {user.membershipTier === 'Silver' && (
            <>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Access to 2 Locations</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">3 Group Classes/Week</p>
              </div>
            </>
          )}
          {user.membershipTier === 'Bronze' && (
            <>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">Access to 1 Location</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-700">1 Group Class/Week</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}