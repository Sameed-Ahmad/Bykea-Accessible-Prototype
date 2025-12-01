import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { Home, Star } from './Icons';
import { Button } from './ui/button';

interface RideCompletedProps {
  isParcel?: boolean;
}

const translations = {
  en: {
    rideTitle: 'Ride Completed!',
    parcelTitle: 'Parcel Delivered!',
    rideSubtitle: 'Thank you for riding with Bykea',
    parcelSubtitle: 'Your parcel has been delivered successfully',
    rateYourRide: 'Rate Your Experience',
    fare: 'Total Fare',
    deliveryFee: 'Delivery Fee',
    distance: 'Distance Traveled',
    duration: 'Trip Duration',
    returnHome: 'Return to Home',
    excellent: 'Excellent',
    good: 'Good',
    okay: 'Okay',
    poor: 'Poor',
    terrible: 'Terrible',
    orderSummary: 'Order Summary',
    sender: 'Sender',
    recipient: 'Recipient',
    parcelWeight: 'Weight',
  },
  ur: {
    rideTitle: 'سواری مکمل!',
    parcelTitle: 'پارسل ڈیلیور!',
    rideSubtitle: 'بائیکیا کے ساتھ سفر کرنے کا شکریہ',
    parcelSubtitle: 'آپ کا پارسل کامیابی سے ڈیلیور ہو گیا',
    rateYourRide: 'اپنے تجربے کی درجہ بندی کریں',
    fare: 'کل کرایہ',
    deliveryFee: 'ڈیلیوری فیس',
    distance: 'سفر کی فاصلہ',
    duration: 'سفر کی مدت',
    returnHome: 'گھر واپس جائیں',
    excellent: 'بہترین',
    good: 'اچھا',
    okay: 'ٹھیک ہے',
    poor: 'خراب',
    terrible: 'بہت خراب',
    orderSummary: 'آرڈر کا خلاصہ',
    sender: 'بھیجنے والا',
    recipient: 'وصول کنندہ',
    parcelWeight: 'وزن',
  },
};

const ratingEmojis = [
  { emoji: '😡', label: 'Terrible', labelUr: 'بہت خراب', value: 1 },
  { emoji: '😕', label: 'Poor', labelUr: 'خراب', value: 2 },
  { emoji: '😐', label: 'Okay', labelUr: 'ٹھیک ہے', value: 3 },
  { emoji: '😊', label: 'Good', labelUr: 'اچھا', value: 4 },
  { emoji: '🤩', label: 'Excellent', labelUr: 'بہترین', value: 5 },
];

export function RideCompleted({ isParcel = false }: RideCompletedProps) {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
    parcelData,
  } = useAccessibility();

  const t = translations[language];
  const [rating, setRating] = useState<number | null>(null);

  const handleRating = (value: number, label: string) => {
    triggerHaptic('medium');
    setRating(value);
    speak(language === 'en' ? `Rated ${label}` : `${label} کی درجہ بندی`);
  };

  const handleHome = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Returning to home' : 'گھر واپس جا رہے ہیں');
    setScreen('home');
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#e8f5e9] to-[#c8e6c9] dark:bg-gray-900 flex flex-col">
      {/* Premium Success Header */}
      <div className="relative bg-gradient-to-r from-[#00a651] to-[#00833d] dark:bg-gray-800 px-8 py-10 shadow-[0_8px_24px_rgba(0,0,0,0.15)] text-center">
        <div
          className="w-28 h-28 gradient-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-colored-green success-icon-animation"
          style={{ 
            boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 12px 32px rgba(0, 166, 81, 0.5)'
          }}
        >
          <div className="checkmark-animation">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3.5}>
              <path
                className="checkmark-path"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        
        <h1 
          className="text-white text-shadow mb-2 fade-in-up" 
          style={{ fontSize: accessibilityMode ? '32px' : '28px', fontWeight: 700, animationDelay: '0.3s' }}
        >
          {isParcel ? t.parcelTitle : t.rideTitle}
        </h1>
        <p 
          className="text-white/90 fade-in-up" 
          style={{ fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 600, animationDelay: '0.4s' }}
        >
          {isParcel ? t.parcelSubtitle : t.rideSubtitle}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-8 space-y-8">
        {/* Parcel Order Summary - Only for parcel deliveries */}
        {isParcel && (
          <div
            className="gradient-card rounded-[24px] p-8 space-y-4 fade-in-up"
            style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)', animationDelay: '0.5s' }}
          >
            <h2 
              className="text-[#00a651] dark:text-[#00D454] mb-4" 
              style={{ fontSize: accessibilityMode ? '24px' : '22px', fontWeight: 700 }}
            >
              {t.orderSummary}
            </h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
                  {t.sender}
                </span>
                <span className="text-gray-900 dark:text-white" style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}>
                  {parcelData.senderName || 'Ali Ahmed'}
                </span>
              </div>
              
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
                  {t.recipient}
                </span>
                <span className="text-gray-900 dark:text-white" style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}>
                  {parcelData.recipientName || 'Sara Khan'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
                  {t.parcelWeight}
                </span>
                <span className="text-gray-900 dark:text-white" style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}>
                  2.5 kg
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Premium Trip Summary Card */}
        <div
          className="gradient-card rounded-[24px] p-8 space-y-6 fade-in-up"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)', animationDelay: isParcel ? '0.6s' : '0.5s' }}
        >
          <div className="flex items-center justify-between pb-5 border-b-2 border-[#00a651]/20">
            <div>
              <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
                {t.distance}
              </p>
              <p className="text-[#00a651] dark:text-[#00D454]" style={{ fontSize: accessibilityMode ? '26px' : '24px', fontWeight: 700 }}>
                5.2 km
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
                {t.duration}
              </p>
              <p className="text-[#00a651] dark:text-[#00D454]" style={{ fontSize: accessibilityMode ? '26px' : '24px', fontWeight: 700 }}>
                15 min
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3" style={{ fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 600 }}>
              {isParcel ? t.deliveryFee : t.fare}
            </p>
            <div 
              className="px-8 py-4 bg-[#e8f5e9] dark:bg-[#00a651]/20 rounded-2xl inline-block"
              style={{ 
                fontSize: accessibilityMode ? '36px' : '32px', 
                fontWeight: 700,
                color: '#00a651',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                boxShadow: '0 4px 16px rgba(0, 166, 81, 0.2)'
              }}
            >
              ₨{isParcel ? 150 : (rideData.fare || 180)}
            </div>
          </div>
        </div>

        {/* Premium Rating Section */}
        <div
          className="gradient-card rounded-[24px] p-8 fade-in-up"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)', animationDelay: isParcel ? '0.7s' : '0.6s' }}
        >
          <h2 
            className="text-[#00a651] dark:text-[#00D454] text-center mb-8 text-shadow" 
            style={{ fontSize: accessibilityMode ? '26px' : '24px', fontWeight: 700 }}
          >
            {t.rateYourRide}
          </h2>
          
          <div className="flex justify-between gap-3">
            {ratingEmojis.map((item, index) => (
              <button
                key={item.value}
                onClick={() => handleRating(item.value, language === 'en' ? item.label : item.labelUr)}
                className={`flex-1 p-5 rounded-[20px] transition-all rating-button ${
                  rating === item.value 
                    ? 'bg-[#ffc107] shadow-[0_8px_24px_rgba(255,193,7,0.4)]' 
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                style={{ minHeight: '80px', animationDelay: `${0.7 + index * 0.1}s` }}
                aria-label={`Rate ${item.label}`}
              >
                <div className="text-center">
                  <div style={{ fontSize: '36px' }} className="mb-2">{item.emoji}</div>
                  <p 
                    className={rating === item.value ? 'text-[#00a651]' : 'text-gray-600 dark:text-gray-400'}
                    style={{ fontSize: accessibilityMode ? '14px' : '12px', fontWeight: 600 }}
                  >
                    {language === 'en' ? item.label : item.labelUr}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {rating && (
            <div
              className="mt-8 p-5 bg-[#e8f5e9] dark:bg-[#00a651]/20 rounded-2xl text-center scale-in"
            >
              <p 
                className="text-[#00a651] dark:text-[#00D454]" 
                style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
              >
                {language === 'en' ? 'Thank you for your feedback!' : 'آپ کے تاثرات کا شکریہ!'}
              </p>
            </div>
          )}
        </div>

        {/* Driver Info (if available and not parcel) */}
        {!isParcel && rideData.driver && (
          <div
            className="gradient-card rounded-[24px] p-8 flex items-center gap-5 fade-in-up"
            style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)', animationDelay: '0.8s' }}
          >
            <div className="w-16 h-16 gradient-green rounded-full flex items-center justify-center flex-shrink-0 shadow-colored-green" style={{ boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 16px rgba(0, 166, 81, 0.3)' }}>
              <span style={{ fontSize: '24px' }}>👤</span>
            </div>
            <div className="flex-1">
              <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
                {language === 'en' ? 'Your Driver' : 'آپ کا ڈرائیور'}
              </p>
              <p className="text-[#00a651] dark:text-[#00D454]" style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}>
                {rideData.driver.name}
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#ffc107]/20 rounded-xl">
              <Star className="w-6 h-6 text-[#ffc107]" strokeWidth={2} />
              <span className="text-gray-900 dark:text-white" style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}>
                {rideData.driver.rating}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Premium Return Home Button */}
      <div className="bg-white dark:bg-gray-800 px-8 py-6 shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
        <button
          onClick={handleHome}
          className="w-full gradient-green text-white py-5 rounded-2xl flex items-center justify-center gap-3 shadow-colored-green transition-all fade-in-up home-button"
          style={{ minHeight: '72px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700, animationDelay: '0.9s' }}
        >
          <Home className="w-7 h-7" strokeWidth={2.5} />
          {t.returnHome}
        </button>
      </div>

      <style>{`
        @keyframes successIconAnimation {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          60% {
            transform: scale(1.1) rotate(10deg);
          }
          100% {
            transform: scale(1) rotate(0);
            opacity: 1;
          }
        }
        
        .success-icon-animation {
          animation: successIconAnimation 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }
        
        @keyframes checkmarkAnimation {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .checkmark-animation {
          animation: checkmarkAnimation 0.3s ease-out forwards;
          animation-delay: 0.5s;
          opacity: 0;
        }
        
        @keyframes drawCheckmark {
          to {
            stroke-dashoffset: 0;
          }
        }
        
        .checkmark-path {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: drawCheckmark 0.5s ease-out forwards;
          animation-delay: 0.7s;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
          animation-delay: var(--delay, 0s);
          opacity: 0;
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .scale-in {
          animation: scaleIn 0.3s ease-out;
        }
        
        .rating-button {
          animation: fadeInUp 0.3s ease-out forwards;
          animation-delay: var(--delay, 0s);
          opacity: 0;
        }
        
        .rating-button:hover {
          transform: scale(1.1) translateY(-5px);
        }
        
        .rating-button:active {
          transform: scale(0.95);
        }
        
        .home-button:hover {
          transform: scale(1.02);
        }
        
        .home-button:active {
          transform: scale(0.95);
        }
      `}</style>
    </div>
  );
}
