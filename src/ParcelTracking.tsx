import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState, useEffect } from 'react';
import { Home, Phone, Package, MapPin, Navigation, CheckCircle, MessageCircle, Share2 } from './Icons';
import { Button } from './ui/button';
import { GoogleMapsComponent } from './GoogleMapsComponent';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';
import { SOSButton } from './SOSButton';

const translations = {
  en: {
    title: 'Parcel Tracking',
    status: 'Status',
    enroute: 'En Route to Destination',
    pickup: 'Pickup',
    dropoff: 'Dropoff',
    rider: 'Rider',
    callRider: 'Call',
    messageRider: 'Message',
    shareTracking: 'Share',
    eta: 'ETA',
    trackingId: 'Tracking ID',
    delivered: 'Delivered',
    complete: 'Parcel Delivered Successfully!',
    returnHome: 'Return to Home',
    viewSummary: 'View Summary',
  },
  ur: {
    title: 'پارسل ٹریکنگ',
    status: 'حالت',
    enroute: 'منزل کی طرف جا رہا ہے',
    pickup: 'پک اپ',
    dropoff: 'ڈراپ آف',
    rider: 'ڈیلیوری',
    callRider: 'کال کریں',
    messageRider: 'میسج',
    shareTracking: 'شیئر',
    eta: 'وقت',
    trackingId: 'ٹریکنگ نمبر',
    delivered: 'ڈیلیور ہو گیا',
    complete: 'پارسل کامیابی سے ڈیلیور ہو گیا!',
    returnHome: 'گھر واپس جائیں',
    viewSummary: 'خلاصہ دیکھیں',
  },
};

export function ParcelTracking() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    parcelData,
  } = useAccessibility();

  const t = translations[language];
  const [status, setStatus] = useState<'enroute' | 'delivered'>('enroute');
  const [eta, setEta] = useState('15 min');
  const trackingId = `PKG-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  useEffect(() => {
    speak(language === 'en' ? 'Parcel tracking screen. Your parcel is en route.' : 'پارسل ٹریکنگ اسکرین۔ آپ کا پارسل راستے میں ہے۔');

    // Simulate delivery after 10 seconds
    const timer = setTimeout(() => {
      setStatus('delivered');
      triggerHaptic('heavy');
      speak(language === 'en' ? 'Parcel delivered successfully!' : 'پارسل کامیابی سے ڈیلیور ہو گیا!');
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleCallRider = () => {
    triggerHaptic('medium');
    const riderPhone = '03001234567';
    speak(language === 'en' ? `Calling rider at ${riderPhone}` : `ڈیلیوری شخص کو ${riderPhone} پر کال کر رہے ہیں`);
    
    if (window.confirm(`📞 Call Rider?\n\n${riderPhone}`)) {
      alert(`Calling rider at ${riderPhone}...`);
    }
  };

  const handleMessageRider = () => {
    triggerHaptic('medium');
    speak(language === 'en' ? 'Opening message screen' : 'میسج اسکرین کھول رہے ہیں');
    setScreen('driver-message');
  };

  const handleShareTracking = () => {
    triggerHaptic('medium');
    speak(language === 'en' ? 'Sharing tracking link' : 'ٹریکنگ لنک شیئر کر رہے ہیں');
    
    const trackingLink = `https://bykea.app/track/${trackingId}`;
    if (navigator.share) {
      navigator.share({
        title: language === 'en' ? 'Bykea Parcel Tracking' : 'بائیکیا پارسل ٹریکنگ',
        text: language === 'en' ? `Track my parcel: ${trackingId}` : `میرے پارسل کی ٹریکنگ: ${trackingId}`,
        url: trackingLink,
      }).catch(() => {
        // Fallback to clipboard
        navigator.clipboard.writeText(trackingLink);
        alert(language === 'en' ? 'Tracking link copied to clipboard!' : 'ٹریکنگ لنک کلپ بورڈ میں کاپی ہو گیا!');
      });
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(trackingLink);
      alert(language === 'en' ? 'Tracking link copied to clipboard!' : 'ٹریکنگ لنک کلپ بورڈ میں کاپی ہو گیا!');
    }
  };

  const handleViewSummary = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Opening delivery summary' : 'ڈیلیوری کا خلاصہ کھول رہے ہیں');
    setScreen('parcel-delivered');
  };

  const handleReturnHome = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Returning to home' : 'گھر واپس جا رہے ہیں');
    setScreen('home');
  };

  if (status === 'delivered') {
    return (
      <div className="relative w-full h-full gradient-background dark:bg-gray-900 flex flex-col items-center justify-center px-8">
        {/* Success Animation */}
        <div
          className="w-32 h-32 gradient-emerald rounded-full flex items-center justify-center mb-8 shadow-emerald success-icon"
        >
          <div className="checkmark-scale">
            <CheckCircle className="w-20 h-20 text-white" strokeWidth={2.5} />
          </div>
        </div>

        <h1
          className="text-emerald-deep dark:text-emerald-light text-center mb-3 fade-in-delayed"
          style={{ fontSize: accessibilityMode ? '32px' : '28px', fontWeight: 700, animationDelay: '0.4s' }}
        >
          {t.complete}
        </h1>

        <p
          className="text-neutral-600 dark:text-neutral-400 text-center mb-12 fade-in-delayed"
          style={{ fontSize: '18px', animationDelay: '0.5s' }}
        >
          {t.trackingId}: {trackingId}
        </p>

        <button
          onClick={handleViewSummary}
          className="gradient-emerald text-white px-10 py-5 rounded-[20px] flex items-center gap-3 shadow-emerald mb-4 fade-in-delayed button-hover"
          style={{ minHeight: '64px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700, animationDelay: '0.6s' }}
        >
          {t.viewSummary}
        </button>

        <button
          onClick={handleReturnHome}
          className="bg-white dark:bg-gray-800 text-emerald-deep dark:text-emerald-light px-10 py-4 rounded-[20px] flex items-center gap-3 shadow-md fade-in-delayed button-hover"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 600, animationDelay: '0.7s' }}
        >
          <Home className="w-6 h-6" strokeWidth={2} />
          {t.returnHome}
        </button>

        <style>{`
          @keyframes successIcon {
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
          
          .success-icon {
            animation: successIcon 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          
          @keyframes checkmarkScale {
            from {
              transform: scale(0);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          .checkmark-scale {
            animation: checkmarkScale 0.3s ease-out;
            animation-delay: 0.3s;
            opacity: 0;
            animation-fill-mode: forwards;
          }
          
          @keyframes fadeInDelayed {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .fade-in-delayed {
            animation: fadeInDelayed 0.4s ease-out forwards;
            opacity: 0;
          }
          
          .button-hover {
            transition: transform 0.2s ease;
          }
          
          .button-hover:hover {
            transform: scale(1.02);
          }
          
          .button-hover:active {
            transform: scale(0.95);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full gradient-background dark:bg-gray-900 flex flex-col no-overflow-x">
      {/* Premium Header */}
      <div className="relative gradient-emerald px-6 py-5 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 
            className="text-white" 
            style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            {t.title}
          </h1>
          
          <div className="flex gap-3">
            <ReadAloudButton 
              message={language === 'en' 
                ? `Tracking your parcel. Status: En route. ETA: ${eta}.` 
                : `آپ کے پارسل کی ٹریکنگ۔ حالت: راستے میں۔ وقت: ${eta}۔`
              }
            />
            <QuickActionsButton />
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="flex-1 relative">
        <GoogleMapsComponent 
          center={parcelData.pickup || { lat: 24.8607, lng: 67.0011, address: 'Karachi, Pakistan' }} 
          zoom={14}
        />

        {/* Floating SOS Button */}
        <div className="absolute bottom-40 right-6 z-40">
          <SOSButton />
        </div>

        {/* Status Badge */}
        <div
          className="absolute top-6 left-6 glass px-6 py-4 rounded-[20px] z-20 badge-scale"
          style={{ boxShadow: 'var(--shadow-lg)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 gradient-emerald rounded-full flex items-center justify-center package-spin"
            >
              <Package className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '12px', fontWeight: 500 }}>
                {t.status}
              </p>
              <p className="text-emerald-deep dark:text-emerald-light" style={{ fontSize: '18px', fontWeight: 700 }}>
                {t.enroute}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Bottom Sheet */}
      <div
        className="bg-white dark:bg-gray-800 rounded-t-[32px] shadow-2xl slide-up-sheet"
        style={{ boxShadow: 'var(--shadow-2xl)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-4 pb-3">
          <div className="w-12 h-1.5 bg-neutral-300 dark:bg-neutral-600 rounded-full" />
        </div>

        <div className="px-6 pb-6 space-y-6">
          {/* Rider Card */}
          <div
            className="gradient-card p-6 rounded-[24px] card-fade-in"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 gradient-gold rounded-full flex items-center justify-center shadow-gold">
                <span style={{ fontSize: '24px' }}>🏍️</span>
              </div>
              <div className="flex-1">
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                  {t.rider}
                </p>
                <p className="text-neutral-900 dark:text-white" style={{ fontSize: '20px', fontWeight: 700 }}>
                  Ahmed Khan
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span style={{ fontSize: '14px' }}>⭐</span>
                  <span className="text-neutral-700 dark:text-neutral-300" style={{ fontSize: '14px', fontWeight: 600 }}>
                    4.8
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons - Call, Message, Share */}
            <div className="bg-emerald-mint/30 dark:bg-emerald-deep/10 rounded-2xl p-3">
              <div className="grid grid-cols-3 gap-3">
                <Button
                  onClick={handleCallRider}
                  className="flex flex-col items-center gap-2 bg-emerald-primary dark:bg-emerald-dark hover:bg-emerald-dark dark:hover:bg-emerald-primary text-white rounded-[16px] p-3 border-none shadow-md"
                  style={{ minHeight: '68px' }}
                  aria-label={t.callRider}
                >
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{t.callRider}</span>
                </Button>

                <Button
                  onClick={handleMessageRider}
                  className="flex flex-col items-center gap-2 bg-emerald-primary dark:bg-emerald-dark hover:bg-emerald-dark dark:hover:bg-emerald-primary text-white rounded-[16px] p-3 border-none shadow-md"
                  style={{ minHeight: '68px' }}
                  aria-label={t.messageRider}
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{t.messageRider}</span>
                </Button>

                <Button
                  onClick={handleShareTracking}
                  className="flex flex-col items-center gap-2 bg-[#FFD966] dark:bg-[#FFED99] hover:bg-[#FFED99] dark:hover:bg-[#FFD966] text-[#008037] dark:text-[#006B2E] rounded-[16px] p-3 border-none shadow-md"
                  style={{ minHeight: '68px' }}
                  aria-label={t.shareTracking}
                >
                  <Share2 className="w-5 h-5" strokeWidth={2} />
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{t.shareTracking}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div
            className="space-y-4 card-fade-in"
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
                  {parcelData.pickup?.address || parcelData.senderAddress || 'Saddar Town, Karachi'}
                </p>
              </div>
            </div>

            {/* Dropoff */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-accent-red/10 dark:bg-accent-red/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Navigation className="w-5 h-5 text-accent-red" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px', fontWeight: 500 }}>
                  {t.dropoff}
                </p>
                <p className="text-neutral-900 dark:text-white" style={{ fontSize: '16px', fontWeight: 600 }}>
                  {parcelData.dropoff?.address || parcelData.recipientAddress || 'Gulshan-e-Iqbal, Karachi'}
                </p>
              </div>
            </div>

            {/* ETA */}
            <div className="flex items-center justify-between p-5 bg-emerald-mint dark:bg-emerald-deep/20 rounded-[20px]">
              <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '16px', fontWeight: 500 }}>
                {t.eta}
              </p>
              <p className="text-emerald-deep dark:text-emerald-light" style={{ fontSize: '24px', fontWeight: 700 }}>
                {eta}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes badgeScale {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .badge-scale {
          animation: badgeScale 0.3s ease-out;
        }
        
        @keyframes packageSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .package-spin {
          animation: packageSpin 2s linear infinite;
        }
        
        @keyframes slideUpSheet {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .slide-up-sheet {
          animation: slideUpSheet 0.3s ease-out;
        }
        
        @keyframes cardFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .card-fade-in {
          animation: cardFadeIn 0.3s ease-out forwards;
          animation-delay: var(--delay, 0s);
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
