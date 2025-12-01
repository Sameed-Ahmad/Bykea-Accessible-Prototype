import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { MapPin, Navigation, ArrowLeft, Check, ChevronDown } from './Icons';
import { Button } from './ui/button';
import { GoogleMapsComponent } from './GoogleMapsComponent';
import { GooglePlacesAutocomplete } from './GooglePlacesAutocomplete';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Pickup Location',
    searchPlaceholder: 'Search pickup location...',
    useCurrentLocation: 'Use Current Location',
    confirmPickup: 'Confirm Pickup',
    back: 'Back',
    closeSearch: 'Close Search',
  },
  ur: {
    title: 'پک اپ مقام',
    searchPlaceholder: 'پک اپ مقام تلاش کریں...',
    useCurrentLocation: 'موجودہ مقام استعمال کریں',
    confirmPickup: 'پک اپ مقام کی تصدیق کریں',
    back: 'واپس',
    closeSearch: 'تلاش بند کریں',
  },
};

interface PickupLocationProps {
  isParcel?: boolean;
}

export function PickupLocation({ isParcel = false }: PickupLocationProps) {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
    setRideData,
    parcelData,
    setParcelData,
  } = useAccessibility();

  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState({
    lat: 24.8607,
    lng: 67.0011,
    address: 'Karachi, Pakistan',
  });
  const [zoom, setZoom] = useState(15);
  const [isSearchExpanded, setIsSearchExpanded] = useState(true);

  const handleUseCurrentLocation = () => {
    triggerHaptic('medium');
    speak(language === 'en' ? 'Using current location' : 'موجودہ مقام استعمال کر رہے ہیں');
    setLocation({
      lat: 24.8607,
      lng: 67.0011,
      address: 'Saddar Town, Karachi, Pakistan',
    });
  };

  const handleConfirm = () => {
    triggerHaptic('heavy');
    
    window.speechSynthesis.cancel();
    
    setTimeout(() => {
      speak(language === 'en' ? 'Pickup location confirmed' : 'پک اپ مقام کی تصدیق ہو گئی');
    }, 100);
    
    if (isParcel) {
      setParcelData({ ...parcelData, pickup: location });
      setScreen('parcel-dropoff');
    } else {
      setRideData({ ...rideData, pickup: location });
      setScreen('destination');
    }
  };

  const handleBack = () => {
    triggerHaptic('light');
    window.speechSynthesis.cancel();
    
    if (isParcel) {
      setScreen('parcel-details');
    } else {
      setScreen('home');
    }
  };

  const handleVoiceSearch = () => {
    triggerHaptic('light');
    window.speechSynthesis.cancel();
    
    setTimeout(() => {
      speak(language === 'en' ? 'Voice search activated' : 'آواز سے تلاش فعال');
    }, 100);
    
    setTimeout(() => {
      setSearchQuery('Saddar Town');
      speak(language === 'en' ? 'Saddar Town' : 'صدر ٹاؤن');
    }, 1200);
  };

  const handlePlaceSelect = (newLocation: { lat: number; lng: number; address: string }) => {
    triggerHaptic('medium');
    setLocation(newLocation);
    speak(language === 'en' ? `Location updated to ${newLocation.address}` : `مقام ${newLocation.address} میں تبدیل کیا گیا`);
  };

  const toggleSearchBar = () => {
    setIsSearchExpanded(!isSearchExpanded);
    triggerHaptic('light');
    speak(isSearchExpanded 
      ? (language === 'en' ? 'Search bar minimized' : 'تلاش بار کم کیا گیا')
      : (language === 'en' ? 'Search bar expanded' : 'تلاش بار بڑھایا گیا')
    );
  };

  return (
    <div className="relative w-full h-full bg-[#f8f9fa] dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Compact Header - Reduced by 35% */}
      <div className="relative bg-gradient-to-r from-[#00a651] to-[#00833d] dark:bg-gray-800 px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.15)] z-[50]">
        <div className="flex items-center gap-3">
          <Button
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-xl transition-all shadow-md backdrop-blur-sm"
            style={{ minWidth: '44px', minHeight: '44px' }}
            aria-label={t.back}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
          </Button>
          <h1 
            className="text-white flex-1 text-shadow" 
            style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
          >
            {t.title}
          </h1>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <GoogleMapsComponent center={location} zoom={zoom} onLocationChange={setLocation} />

        {/* Read Aloud + Quick Actions - Left Side */}
        <div className="absolute top-6 left-6 flex flex-col gap-3 z-[90]">
          <ReadAloudButton 
            message={language === 'en' 
              ? `You are on the pickup location screen. Current location is ${location.address}.`
              : `آپ پک اپ مقام کی اسکرین پر ہیں۔ موجودہ مقام ${location.address} ہے۔`
            }
          />
          <QuickActionsButton />
        </div>

        {/* Compact Accuracy Indicator - Reduced by 50% */}
        <div className="absolute bottom-6 left-6 glassmorphism px-3 py-2 rounded-xl z-[80]" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#00a651] dark:bg-[#00D454] rounded-full animate-pulse shadow-[0_0_8px_rgba(0,166,81,0.5)]" />
            <span 
              className="text-[#00a651] dark:text-[#00D454]" 
              style={{ fontSize: accessibilityMode ? '13px' : '12px', fontWeight: 600 }}
            >
              ±35m
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Panel with Search - Proper z-index above map */}
      {isSearchExpanded && (
        <div
          className="bg-white dark:bg-gray-800 px-6 py-5 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] rounded-t-[28px] relative z-[110] slide-up-enter"
        >
          {/* Draggable Handle + Close Button */}
          <div className="flex justify-between items-center mb-4">
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full shadow-inner" />
            <Button
              onClick={toggleSearchBar}
              className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
              style={{ minWidth: '36px', minHeight: '36px' }}
              aria-label={t.closeSearch}
            >
              <ChevronDown className="w-5 h-5" />
            </Button>
          </div>

          <div className="mb-5">
            <GooglePlacesAutocomplete
              value={searchQuery}
              onChange={setSearchQuery}
              onPlaceSelect={handlePlaceSelect}
              onVoiceSearch={handleVoiceSearch}
              placeholder={t.searchPlaceholder}
              language={language}
            />
          </div>

          <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-2xl flex items-start gap-3 border-2 border-[#00a651]/20 shadow-sm">
            <div className="w-10 h-10 gradient-green rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
              <MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span 
              className="text-gray-900 dark:text-white flex-1" 
              style={{ fontSize: accessibilityMode ? '16px' : '15px', fontWeight: 600 }}
            >
              {location.address}
            </span>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={handleUseCurrentLocation} 
              className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-[#00a651] dark:text-[#00D454] py-3 rounded-2xl flex items-center justify-center gap-2 border-2 border-gray-300 dark:border-gray-600 transition-all shadow-sm hover:scale-[1.02] active:scale-95"
              style={{ minHeight: '56px', fontSize: accessibilityMode ? '15px' : '14px', fontWeight: 600 }}
            >
              <Navigation className="w-5 h-5" strokeWidth={2.5} />
              <span className="text-center leading-tight">{t.useCurrentLocation}</span>
            </Button>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full gradient-green text-white py-4 rounded-2xl flex items-center justify-center gap-2 shadow-colored-green transition-all hover:scale-[1.02] active:scale-95 mt-3"
            style={{ minHeight: '56px', fontSize: accessibilityMode ? '16px' : '15px', fontWeight: 700 }}
          >
            <Check className="w-6 h-6" strokeWidth={2.5} />
            {t.confirmPickup}
          </button>
        </div>
      )}

      {/* Floating Expand Button (when search is minimized) */}
      {!isSearchExpanded && (
        <button
          onClick={toggleSearchBar}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 gradient-green text-white px-6 py-4 rounded-2xl shadow-colored-green flex items-center gap-3 z-[110] slide-up-enter hover:scale-105 active:scale-95 transition-transform"
          style={{ minHeight: '56px', fontSize: '16px', fontWeight: 700 }}
        >
          <MapPin className="w-6 h-6" strokeWidth={2.5} />
          {t.searchPlaceholder}
        </button>
      )}
    </div>
  );
}