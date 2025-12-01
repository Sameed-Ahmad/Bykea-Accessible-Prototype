import { useState } from 'react';
import { CheckCircle2, Star, Home, Heart } from 'lucide-react';
import { Button } from './ui/button';

interface RideCompletedScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onReturnHome: () => void;
}

export default function RideCompletedScreen({
  accessibilityMode,
  darkMode = false,
  onReturnHome,
}: RideCompletedScreenProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  const handleRating = (value: number) => {
    setRating(value);
    alert(`🔊 Audio: You rated ${value} stars`);
    alert('📳 Haptic: Rating confirmed');
  };

  const handleSaveFavorite = () => {
    setSaved(true);
    alert('🔊 Audio: Saved as favorite ride');
    alert('📳 Haptic: Favorite saved');
  };

  const ratingEmojis = [
    { emoji: '😀', label: 'Excellent', value: 5 },
    { emoji: '🙂', label: 'Good', value: 4 },
    { emoji: '😐', label: 'Okay', value: 3 },
    { emoji: '☹️', label: 'Poor', value: 2 },
    { emoji: '😞', label: 'Bad', value: 1 },
  ];

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="px-4 py-6 bg-[#008037] text-white text-center">
        <CheckCircle2 className="w-20 h-20 mx-auto mb-3" strokeWidth={2} />
        <h1 style={{ fontSize: '24px' }}>Ride Completed!</h1>
        <p style={{ fontSize: '18px' }}>سواری مکمل ہو گئی!</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 overflow-y-auto">
        {/* Ride Summary */}
        <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-[#008037] mb-6">
          <h2 className="text-[#000000] mb-4" style={{ fontSize: '20px' }}>
            Ride Summary / سواری کا خلاصہ
          </h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[#000000]/70" style={{ fontSize: '16px' }}>Fare</span>
              <span className="text-[#000000]" style={{ fontSize: '18px' }}>Rs. 150</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#000000]/70" style={{ fontSize: '16px' }}>Distance</span>
              <span className="text-[#000000]" style={{ fontSize: '18px' }}>5.2 km</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#000000]/70" style={{ fontSize: '16px' }}>Duration</span>
              <span className="text-[#000000]" style={{ fontSize: '18px' }}>15 min</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-[#008037]/20">
              <span className="text-[#000000]/70" style={{ fontSize: '16px' }}>Driver</span>
              <span className="text-[#000000]" style={{ fontSize: '18px' }}>Ali Khan</span>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-[#008037] mb-6">
          <h2 className="text-[#000000] mb-4" style={{ fontSize: '20px' }}>
            Rate Your Ride / اپنی سواری کی درجہ بندی کریں
          </h2>
          
          {/* Emoji Rating */}
          <div className="flex justify-around mb-4">
            {ratingEmojis.map((item) => (
              <button
                key={item.value}
                onClick={() => handleRating(item.value)}
                className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                  rating === item.value 
                    ? 'bg-[#FFD966] scale-110' 
                    : 'bg-[#E8F5E9] hover:bg-[#FFD966]/50'
                }`}
                style={{ minWidth: '56px', minHeight: '56px' }}
                aria-label={`Rate ${item.label}, ${item.value} stars`}
                aria-pressed={rating === item.value}
              >
                <span style={{ fontSize: '28px' }}>{item.emoji}</span>
                <span className="text-[#000000] mt-1" style={{ fontSize: '10px' }}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Star Rating Display */}
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-6 h-6 ${
                  rating && star <= rating 
                    ? 'fill-[#FFD966] text-[#FFD966]' 
                    : 'text-gray-300'
                }`}
                aria-label={`Star ${star}`}
              />
            ))}
          </div>

          {rating && (
            <p className="text-center text-[#008037]" style={{ fontSize: '16px' }}>
              Thank you for your feedback! / آپ کے تاثرات کا شکریہ!
            </p>
          )}
        </div>

        {/* Save Favorite */}
        <Button
          onClick={handleSaveFavorite}
          variant="outline"
          className={`w-full border-2 rounded-xl mb-4 transition-all ${
            saved 
              ? 'border-[#008037] bg-[#008037] text-white' 
              : 'border-[#008037] text-[#008037] hover:bg-[#008037] hover:text-white'
          }`}
          style={{ minHeight: '56px', fontSize: '16px' }}
          aria-label={saved ? 'Saved as favorite' : 'Save as favorite ride'}
        >
          <Heart className={`w-5 h-5 mr-2 ${saved ? 'fill-white' : ''}`} />
          {saved ? 'Saved as Favorite! / پسندیدہ محفوظ!' : 'Save as Favorite / پسندیدہ کے طور پر محفوظ'}
        </Button>
      </div>

      {/* Return Home Button */}
      <div className="px-6 py-4 bg-white border-t-2 border-[#008037]">
        <Button
          onClick={onReturnHome}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
          style={{ minHeight: '56px', fontSize: '18px' }}
          aria-label="Return to home screen"
        >
          <Home className="w-5 h-5 mr-2" />
          Return to Home / ہوم پر واپس
        </Button>
      </div>
    </div>
  );
}
