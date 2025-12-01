import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Navigation, AlertCircle, Share2, Home } from './Icons';
import { Button } from './ui/button';
import { GoogleMapsComponent } from './GoogleMapsComponent';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';
import { SOSButton } from './SOSButton';

const translations = {
  en: {
    title: 'Your Ride',
    arriving: 'Driver Arriving In',
    driver: 'Your Driver',
    callDriver: 'Call',
    messageDriver: 'Message',
    shareRide: 'Share Ride',
    pickup: 'Pickup',
    destination: 'Destination',
    fare: 'Fare',
    distance: 'Distance',
    cancelRide: 'Cancel Ride',
  },
  ur: {
    title: 'آپ کی سواری',
    arriving: 'ڈرائیور پہنچ رہا ہے',
    driver: 'آپ کا ڈرائیور',
    callDriver: 'کال کریں',
    messageDriver: 'میسج کریں',
    shareRide: 'سواری شیئر کریں',
    pickup: 'پک اپ',
    destination: 'منزل',
    fare: 'کرایہ',
    distance: 'فاصلہ',
    cancelRide: 'سواری منسوخ کریں',
  },
};

export function ActiveRide() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
    setPreviousScreen,
    screen,
  } = useAccessibility();

  const t = translations[language];
  const [eta, setEta] = useState('3 min');

  const handleCallDriver = () => {
    triggerHaptic('medium');
    const driverPhone = rideData.driver?.phone || '03001234567';
    speak(language === 'en' ? `Calling driver at ${driverPhone}` : `ڈرائیور کو ${driverPhone} پر کال کر رہے ہیں`);
    
    if (window.confirm(`📞 Call Driver?\n\n${driverPhone}`)) {
      alert(`Calling driver at ${driverPhone}...`);
    }
  };

  const handleMessageDriver = () => {
    triggerHaptic('medium');
    speak(language === 'en' ? 'Opening message screen' : 'میسج اسکرین کھول رہے ہیں');
    setScreen('driver-message');
  };

  const handleShareRide = () => {
    triggerHaptic('medium');
    speak(language === 'en' ? 'Opening share ride screen' : 'سواری شیئر اسکرین کھول رہے ہیں');
    setScreen('share-ride');
  };

  const handleGoHome = () => {
    triggerHaptic('medium');
    if (window.confirm(language === 'en' ? 'Return to home? Your ride will continue in background.' : 'ہوم پر واپس جائیں؟ آپ کی سواری پس منظر میں جاری رہے گی۔')) {
      setScreen('home');
    }
  };

  const handleCancelRide = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Canceling ride' : 'سواری منسوخ کر رہے ہیں');
    
    if (window.confirm(language === 'en' ? 'Are you sure you want to cancel this ride?' : 'کیا آپ واقعی یہ سواری منسوخ کرنا چاہتے ہیں؟')) {
      setScreen('home');
    }
  };

  return (
    <div className="relative w-full h-full gradient-background dark:bg-gray-900 flex flex-col no-overflow-x">
      {/* Premium Header */}
      <div className="relative gradient-emerald px-6 py-5 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 
            className="text-white" 
            style={{ 
              fontSize: accessibilityMode ? '28px' : '24px', 
              fontWeight: 700,
              letterSpacing: '-0.02em'
            }}
          >
            {t.title}
          </h1>
          
          <div className="flex gap-3">
            {/* Home Button - New Addition */}
            <Button
              onClick={handleGoHome}
              className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full shadow-lg"
              style={{ minWidth: '48px', minHeight: '48px' }}
              aria-label={language === 'en' ? 'Go Home' : 'ہوم پر جائیں'}
              title={language === 'en' ? 'Go Home' : 'ہوم پر جائیں'}
            >
              <Home className="w-6 h-6" />
            </Button>
            
            <ReadAloudButton 
              message={language === 'en' 
                ? `Your ride is active. Driver ${rideData.driver?.name || 'is coming'}. ETA: ${eta}.` 
                : `آپ کی سواری فعال ہے۔ ڈرائیور ${rideData.driver?.name || 'آ رہا ہے'}۔ وقت: ${eta}۔`
              }
            />
            <QuickActionsButton />
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="flex-1 relative">
        <GoogleMapsComponent 
          center={rideData.pickup || { lat: 24.8607, lng: 67.0011, address: 'Karachi, Pakistan' }} 
          zoom={15}
        />

        {/* Floating SOS Button */}
        <div className="absolute bottom-40 right-6 z-40">
          <SOSButton />
        </div>

        {/* ETA Badge - More Compact */}
        <div
          className="absolute top-4 left-4 glass px-4 py-2 rounded-full z-20 badge-animation"
          style={{ boxShadow: 'var(--shadow-md)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-primary rounded-full pulse-dot" />
            <div>
              <p className="text-neutral-900 dark:text-white" style={{ fontSize: '18px', fontWeight: 700 }}>
                {eta}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Bottom Sheet */}
      <div
        className="bg-white dark:bg-gray-800 rounded-t-[32px] shadow-2xl slide-up"
        style={{ boxShadow: 'var(--shadow-2xl)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-4 pb-3">
          <div className="w-12 h-1.5 bg-neutral-300 dark:bg-neutral-600 rounded-full" />
        </div>

        <div className="px-6 pb-6 space-y-6 scroll-area" style={{ maxHeight: '400px' }}>
          {/* Driver Card */}
          {rideData.driver && (
            <div
              className="gradient-card p-6 rounded-[24px] card-slide-in"
              style={{ boxShadow: 'var(--shadow-md)' }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 gradient-emerald rounded-full flex items-center justify-center shadow-emerald">
                  <span style={{ fontSize: '28px' }}>👤</span>
                </div>
                <div className="flex-1">
                  <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                    {t.driver}
                  </p>
                  <p className="text-neutral-900 dark:text-white" style={{ fontSize: '20px', fontWeight: 700 }}>
                    {rideData.driver.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <div className="flex items-center gap-1 px-2 py-1 bg-accent-gold/20 rounded-lg">
                      <span style={{ fontSize: '14px' }}>⭐</span>
                      <span className="text-neutral-900 dark:text-white" style={{ fontSize: '14px', fontWeight: 600 }}>
                        {rideData.driver.rating}
                      </span>
                    </div>
                    <span className="text-neutral-500" style={{ fontSize: '14px' }}>
                      {rideData.driver.plate}
                    </span>
                  </div>
                  {/* Car Details */}
                  {(rideData.driver as any).carModel && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-neutral-700 dark:text-neutral-300" style={{ fontSize: '13px', fontWeight: 600 }}>
                        🚗 {(rideData.driver as any).carModel}
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400" style={{ fontSize: '13px' }}>
                        • {(rideData.driver as any).carColor}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons - With Card Background - Fixed Visibility */}
              <div className="bg-emerald-mint/30 dark:bg-emerald-deep/10 rounded-2xl p-3">
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    onClick={handleCallDriver}
                    className="flex flex-col items-center gap-2 gradient-green text-white rounded-[16px] p-3 border-none shadow-md hover:opacity-90 transition-all"
                    style={{ minHeight: '68px' }}
                  >
                    <Phone className="w-5 h-5 text-white" strokeWidth={2} />
                    <span className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>{t.callDriver}</span>
                  </Button>
                  
                  <Button
                    onClick={handleMessageDriver}
                    className="flex flex-col items-center gap-2 gradient-green text-white rounded-[16px] p-3 border-none shadow-md hover:opacity-90 transition-all"
                    style={{ minHeight: '68px' }}
                  >
                    <MessageCircle className="w-5 h-5 text-white" strokeWidth={2} />
                    <span className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>{t.messageDriver}</span>
                  </Button>
                  
                  <Button
                    onClick={handleShareRide}
                    className="flex flex-col items-center gap-2 gradient-gold rounded-[16px] p-3 border-none shadow-md hover:opacity-90 transition-all"
                    style={{ minHeight: '68px' }}
                  >
                    <Share2 className="w-5 h-5 text-[#008037]" strokeWidth={2} />
                    <span className="text-[#008037]" style={{ fontSize: '13px', fontWeight: 600 }}>{t.shareRide}</span>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Trip Details */}
          <div
            className="space-y-4 card-slide-in"
            style={{ animationDelay: '0.1s' }}
          >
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
                <Navigation className="w-5 h-5 text-accent-red dark:text-accent-red" strokeWidth={2} />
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

            {/* Fare & Distance */}
            <div className="flex items-center justify-between p-4 bg-emerald-mint dark:bg-emerald-deep/20 rounded-[20px]">
              <div>
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                  {t.fare}
                </p>
                <p className="text-emerald-deep dark:text-emerald-light" style={{ fontSize: '24px', fontWeight: 700 }}>
                  ₨{rideData.driver?.offer || rideData.fare || 180}
                </p>
              </div>
              <div className="text-right">
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                  {t.distance}
                </p>
                <p className="text-neutral-900 dark:text-white" style={{ fontSize: '20px', fontWeight: 600 }}>
                  5.2 km
                </p>
              </div>
            </div>
          </div>

          {/* Cancel Button */}
          <button
            onClick={handleCancelRide}
            className="w-full py-4 rounded-[20px] flex items-center justify-center gap-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-accent-red transition-all card-slide-in"
            style={{ minHeight: '56px', fontSize: '16px', fontWeight: 600, animationDelay: '0.2s' }}
          >
            <AlertCircle className="w-5 h-5" strokeWidth={2} />
            {t.cancelRide}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes badgeAnimation {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .badge-animation {
          animation: badgeAnimation 0.3s ease-out;
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .slide-up {
          animation: slideUp 0.3s ease-out;
        }
        
        @keyframes cardSlideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .card-slide-in {
          animation: cardSlideIn 0.3s ease-out forwards;
          animation-delay: var(--delay, 0s);
        }
        
        @keyframes pulseDot {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .pulse-dot {
          animation: pulseDot 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}