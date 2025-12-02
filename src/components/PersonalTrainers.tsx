import { useState } from 'react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, Award, Calendar, Clock, MessageCircle } from 'lucide-react';

interface PersonalTrainersProps {
  user: User;
}

interface Trainer {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: string;
  certifications: string[];
  image: string;
  available: boolean;
  pricePerSession: number;
}

export function PersonalTrainers({ user }: PersonalTrainersProps) {
  const [selectedTrainer, setSelectedTrainer] = useState<string | null>(null);

  const trainers: Trainer[] = [
    {
      id: '1',
      name: 'Alex Thompson',
      specialty: 'Strength & Conditioning',
      rating: 4.9,
      reviews: 127,
      experience: '8 years',
      certifications: ['NASM-CPT', 'CrossFit L2'],
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBmaXRuZXNzfGVufDF8fHx8MTc2Mzk3NTA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      available: true,
      pricePerSession: 800,
    },
    {
      id: '2',
      name: 'Sarah Martinez',
      specialty: 'Yoga & Flexibility',
      rating: 5.0,
      reviews: 89,
      experience: '6 years',
      certifications: ['RYT-500', 'Pilates Certified'],
      image: 'https://images.unsplash.com/photo-1616279969096-54b228f5f103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwaW5zdHJ1Y3RvcnxlbnwxfHx8fDE3NjM5ODk0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      available: true,
      pricePerSession: 800,
    },
    {
      id: '3',
      name: 'Michael Chen',
      specialty: 'HIIT & Weight Loss',
      rating: 4.8,
      reviews: 156,
      experience: '10 years',
      certifications: ['ACE-CPT', 'Nutrition Specialist'],
      image: 'https://images.unsplash.com/photo-1692369608021-c722c4fc7088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB3b3Jrb3V0JTIwc2Vzc2lvbnxlbnwxfHx8fDE3NjM5ODk0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      available: false,
      pricePerSession: 800,
    },
    {
      id: '4',
      name: 'Emma Wilson',
      specialty: 'Bodybuilding & Nutrition',
      rating: 4.9,
      reviews: 103,
      experience: '7 years',
      certifications: ['ISSA-CPT', 'Sports Nutrition'],
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBmaXRuZXNzfGVufDF8fHx8MTc2Mzk3NTA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      available: true,
      pricePerSession: 800,
    },
  ];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto pb-24">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Personal Trainers</h2>
        <p className="text-gray-400">Find your perfect fitness coach</p>
      </div>

      {/* Current Trainer (if applicable) */}
      {user.hasPersonalTrainer && (
        <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <p className="text-white/90 text-sm mb-1">Your Personal Trainer</p>
              <h3 className="font-bold text-xl mb-2">{user.trainerName || 'Alex Thompson'}</h3>
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                View Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Strength', 'Cardio', 'Yoga', 'Nutrition'].map((filter) => (
          <button
            key={filter}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === 'All'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Trainers List */}
      <div className="space-y-4">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-700">
            <div className="flex gap-4 p-4">
              <div className="relative flex-shrink-0">
                <ImageWithFallback
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                {!trainer.available && (
                  <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                    <span className="text-white text-xs font-medium">Booked</span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-white">{trainer.name}</h3>
                    <p className="text-sm text-gray-400">{trainer.specialty}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium text-white">{trainer.rating}</span>
                    <span className="text-sm text-gray-400">({trainer.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{trainer.experience}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {trainer.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">
                    ฿{trainer.pricePerSession}/session
                  </span>
                  <button
                    onClick={() => setSelectedTrainer(trainer.id)}
                    disabled={!trainer.available}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      trainer.available
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {trainer.available ? 'Book Now' : 'Unavailable'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal (simplified) */}
      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-gray-800 rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto border border-gray-700">
            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 px-6 py-4 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xl text-white">Book Trainer</h3>
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors text-white"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* Trainer Info */}
              <div className="flex items-center gap-4 p-4 bg-blue-500/20 rounded-xl border border-blue-500/30">
                <ImageWithFallback
                  src={trainers.find((t) => t.id === selectedTrainer)?.image || ''}
                  alt="Trainer"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-white">
                    {trainers.find((t) => t.id === selectedTrainer)?.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {trainers.find((t) => t.id === selectedTrainer)?.specialty}
                  </p>
                </div>
              </div>

              {/* Duration Options */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Select Duration
                </label>
                <div className="space-y-2">
                  {[
                    { label: '1 Day Session', price: 800 },
                    { label: '1 Week (3 sessions)', price: 2100, save: '12%' },
                    { label: '1 Month (12 sessions)', price: 7500, save: '22%' },
                    { label: '1 Year (Unlimited)', price: 30000, save: '69%' },
                  ].map((option, index) => (
                    <label
                      key={index}
                      className="flex items-center justify-between p-4 border-2 border-gray-700 rounded-xl cursor-pointer hover:border-blue-500 transition-colors bg-gray-700/50"
                    >
                      <div className="flex items-center gap-3">
                        <input type="radio" name="duration" className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-medium text-white">{option.label}</p>
                          {option.save && (
                            <span className="text-xs text-green-400 font-medium">
                              Save {option.save}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-white">
                        ฿{option.price.toLocaleString()}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Preferred Start Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="flex-1 px-4 py-3 border-2 border-gray-600 text-gray-300 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white rounded-lg font-medium hover:from-blue-700 hover:to-sky-600 transition-all shadow-lg">
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
        <div className="flex gap-3">
          <MessageCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-300">
              <span className="font-medium">Need help choosing?</span> Contact our fitness
              consultants for a free assessment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}