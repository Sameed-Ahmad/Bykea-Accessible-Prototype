import { useAccessibility } from '../contexts/AccessibilityContext';
import { useEffect, useState } from 'react';
import { MapPin, Navigation } from './Icons';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Finding Your Driver',
    subtitle: 'Please wait while we match you with a driver',
    searching: 'Searching nearby drivers...',
    found: 'Driver Found!',
    connecting: 'Connecting you now',
    pickup: 'Pickup',
    destination: 'Destination',
    fare: 'Fare',
  },
  ur: {
    title: 'آپ کا ڈرائیور تلاش کر رہے ہیں',
    subtitle: 'براہ کرم انتظار کریں جب تک ہم آپ کو ڈرائیور سے ملاتے ہیں',
    searching: 'قریبی ڈرائیورز تلاش کر رہے ہیں...',
    found: 'ڈرائیور مل گیا!',
    connecting: 'آپ کو اب جوڑ رہے ہیں',
    pickup: 'پک اپ',
    destination: 'منزل',
    fare: 'کرایہ',
  },
};

export function DriverSearch() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
  } = useAccessibility();

  const t = translations[language];
  const [searchStatus, setSearchStatus] = useState<'searching' | 'found'>('searching');
  const [dots, setDots] = useState('');

  useEffect(() => {
    speak(language === 'en' ? 'Searching for drivers' : 'ڈرائیورز تلاش کر رہے ہیں');
    
    const dotInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    const timer = setTimeout(() => {
      setSearchStatus('found');
      triggerHaptic('heavy');
      speak(language === 'en' ? 'Driver found!' : 'ڈرائیور مل گیا!');
      
      setTimeout(() => {
        setScreen('active');
      }, 2000);
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearInterval(dotInterval);
    };
  }, []);

  return (
    <div className="relative w-full h-full gradient-background dark:bg-gray-900 flex flex-col">
      {/* Premium Header */}
      <div className="relative gradient-emerald px-6 py-5 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 
              className="text-white mb-1" 
              style={{ 
                fontSize: accessibilityMode ? '28px' : '24px', 
                fontWeight: 700,
                letterSpacing: '-0.02em'
              }}
            >
              {t.title}
            </h1>
            <p className="text-white/90" style={{ fontSize: '14px', fontWeight: 500 }}>
              {t.subtitle}
            </p>
          </div>
          
          <div className="flex gap-3">
            <ReadAloudButton 
              message={language === 'en' 
                ? 'Searching for drivers near you. Please wait.' 
                : 'آپ کے قریب ڈرائیورز تلاش کر رہے ہیں۔ براہ کرم انتظار کریں۔'
              }
            />
            <QuickActionsButton />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 space-y-8">
        {searchStatus === 'searching' ? (
          <>
            {/* Animated Search Circle */}
            <div
              className="relative w-48 h-48 flex items-center justify-center animate-scale-in"
            >
              {/* Outer Ring */}
              <div
                className="absolute inset-0 border-4 border-emerald-primary/30 rounded-full animate-pulse-ring"
                style={{ animationDelay: '0s' }}
              />
              
              {/* Middle Ring */}
              <div
                className="absolute inset-4 border-4 border-emerald-primary/50 rounded-full animate-pulse-ring"
                style={{ animationDelay: '0.3s' }}
              />
              
              {/* Inner Circle */}
              <div
                className="absolute inset-8 gradient-emerald rounded-full flex items-center justify-center shadow-emerald animate-pulse-scale"
              >
                <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            </div>

            {/* Status Text */}
            <div
              className="text-center animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <p 
                className="text-neutral-900 dark:text-white mb-2" 
                style={{ fontSize: accessibilityMode ? '24px' : '20px', fontWeight: 700 }}
              >
                {t.searching}{dots}
              </p>
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '16px' }}>
                {language === 'en' ? 'This usually takes 10-30 seconds' : 'اس میں عام طور پر 10-30 سیکنڈ لگتے ہیں'}
              </p>
            </div>
          </>
        ) : (
          <>
            {/* Success Animation */}
            <div
              className="w-32 h-32 gradient-emerald rounded-full flex items-center justify-center shadow-emerald animate-scale-in"
            >
              <div
                className="animate-scale-in"
                style={{ animationDelay: '0.2s' }}
              >
                <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path
                    className="animate-draw-check"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <div
              className="text-center animate-fade-in-up"
            >
              <p 
                className="text-emerald-deep dark:text-emerald-light mb-2" 
                style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700 }}
              >
                {t.found}
              </p>
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '16px' }}>
                {t.connecting}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Trip Summary Card */}
      <div
        className="bg-white dark:bg-gray-800 px-6 py-6 shadow-2xl rounded-t-[32px] animate-slide-up"
        style={{ animationDelay: '0.2s' }}
      >
        {/* Handle */}
        <div className="flex justify-center mb-5">
          <div className="w-12 h-1.5 bg-neutral-300 dark:bg-neutral-600 rounded-full" />
        </div>

        <div className="space-y-4">
          {/* Pickup */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-mint dark:bg-emerald-deep/20 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-emerald-deep dark:text-emerald-light" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                {t.pickup}
              </p>
              <p className="text-neutral-900 dark:text-white" style={{ fontSize: '16px', fontWeight: 600 }}>
                {rideData.pickup?.address || 'Saddar Town, Karachi'}
              </p>
            </div>
          </div>

          {/* Destination */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-accent-red/10 dark:bg-accent-red/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Navigation className="w-5 h-5 text-accent-red" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                {t.destination}
              </p>
              <p className="text-neutral-900 dark:text-white" style={{ fontSize: '16px', fontWeight: 600 }}>
                {rideData.destination?.address || 'Gulshan-e-Iqbal, Karachi'}
              </p>
            </div>
          </div>

          {/* Fare */}
          <div className="flex items-center justify-between p-4 bg-emerald-mint dark:bg-emerald-deep/20 rounded-[20px]">
            <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '16px', fontWeight: 500 }}>
              {t.fare}
            </p>
            <p className="text-emerald-deep dark:text-emerald-light" style={{ fontSize: '24px', fontWeight: 700 }}>
              ₨{rideData.fare || 180}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}