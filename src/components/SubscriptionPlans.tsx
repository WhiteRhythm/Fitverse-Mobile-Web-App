import { MembershipTier } from '../App';
import { Check, Crown, Star, Award, Zap } from 'lucide-react';

interface SubscriptionPlansProps {
  currentTier: MembershipTier;
}

interface Plan {
  tier: MembershipTier;
  name: string;
  price: number;
  period: string;
  duration: string;
  icon: any;
  gradient: string;
  features: string[];
  popular?: boolean;
}

export function SubscriptionPlans({ currentTier }: SubscriptionPlansProps) {
  const plans: Plan[] = [
    {
      tier: 'Bronze',
      name: 'Regular',
      price: 1500,
      period: 'month',
      duration: '1 Month',
      icon: Zap,
      gradient: 'from-orange-400 to-orange-600',
      features: [
        'Access to 1 gym location',
        'Standard equipment access',
        '1 group class per week',
        'Locker facility',
        'Basic progress tracking',
      ],
    },
    {
      tier: 'Silver',
      name: 'Silver',
      price: 4200,
      period: '3 months',
      duration: '3-6 Months',
      icon: Award,
      gradient: 'from-gray-400 to-gray-600',
      features: [
        'Access to 2 gym locations',
        'All equipment access',
        '3 group classes per week',
        'Personal locker',
        'Advanced progress tracking',
        'Nutrition guidance',
      ],
    },
    {
      tier: 'Gold',
      name: 'Gold',
      price: 15000,
      period: 'year',
      duration: '1 Year+',
      icon: Star,
      gradient: 'from-yellow-400 to-yellow-600',
      popular: true,
      features: [
        'Access to all 3 locations',
        'Unlimited group classes',
        '2 guest passes per month',
        'Priority booking',
        'Personalized workout plans',
        'Body composition analysis',
        'Sauna & spa access',
      ],
    },
    {
      tier: 'Platinum',
      name: 'Platinum',
      price: 45000,
      period: 'year',
      duration: '1 Year PT',
      icon: Crown,
      gradient: 'from-slate-400 to-slate-600',
      features: [
        'Everything in Gold',
        'Dedicated personal trainer (1 year)',
        'Customized meal plans',
        '4 guest passes per month',
        'VIP locker room access',
        'Exclusive member events',
        'Free merchandise',
        'Priority equipment access',
      ],
    },
  ];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto pb-24">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Membership Plans</h2>
        <p className="text-gray-400">Choose the perfect plan for your fitness journey</p>
      </div>

      {/* Current Plan Badge */}
      <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500/30 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-blue-400 font-medium">Current Plan</p>
            <p className="text-xs text-gray-400">{currentTier} Membership</p>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="space-y-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = plan.tier === currentTier;

          return (
            <div
              key={plan.tier}
              className={`relative bg-gray-800 rounded-2xl shadow-lg overflow-hidden border ${
                plan.popular ? 'border-blue-500' : 'border-gray-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}

              <div className={`bg-gradient-to-r ${plan.gradient} p-6 text-white`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                    <p className="text-white/90 text-sm">{plan.duration}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold">฿{plan.price.toLocaleString()}</span>
                  <span className="text-white/90 pb-1">/{plan.period}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-400" />
                      </div>
                      <p className="text-sm text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>

                <button
                  disabled={isCurrentPlan}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    isCurrentPlan
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:from-blue-700 hover:to-sky-600 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isCurrentPlan ? 'Current Plan' : 'Select Plan'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Personal Trainer Add-ons */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-700">
        <h3 className="font-bold text-white mb-4">Personal Trainer Add-ons</h3>
        <div className="space-y-3">
          {[
            { duration: '1 Day Session', price: 800 },
            { duration: '1 Week (3 sessions)', price: 2100 },
            { duration: '1 Month (12 sessions)', price: 7500 },
            { duration: '1 Year (Unlimited)', price: 30000, badge: 'Best Value' },
          ].map((addon, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-700/50 rounded-xl hover:bg-blue-500/20 transition-colors cursor-pointer border border-gray-600"
            >
              <div>
                <p className="font-medium text-white">{addon.duration}</p>
                {addon.badge && (
                  <span className="text-xs text-blue-400 font-medium">{addon.badge}</span>
                )}
              </div>
              <div className="text-right">
                <p className="font-bold text-white">฿{addon.price.toLocaleString()}</p>
                <button className="text-sm text-blue-400 hover:text-blue-300">Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
        <p className="text-sm text-gray-300">
          💡 <span className="font-medium">Pro tip:</span> Subscribe for 1 year with a personal trainer to unlock
          Platinum tier and get exclusive privileges!
        </p>
      </div>
    </div>
  );
}
