import { useState, useEffect } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { PickupLocation } from './components/PickupLocation';
import { DestinationLocation } from './components/DestinationLocation';
import { SelectVehicle } from './components/SelectVehicle';
import { SetFareDriverSelection } from './components/SetFareDriverSelection';
import { DriverSearch } from './components/DriverSearch';
import { ActiveRide } from './components/ActiveRide';
import { RideCompleted } from './components/RideCompleted';
import { ParcelDetails } from './components/ParcelDetails';
import { ParcelTracking } from './components/ParcelTracking';
import { SOSScreen } from './components/SOSScreen';
import { ShareRideScreen } from './components/ShareRideScreen';
import { DriverMessageScreen } from './components/DriverMessageScreen';
import { AccessibilityContext } from './contexts/AccessibilityContext';
import { VoiceAssistant } from './components/VoiceAssistant';
import './styles/globals.css';

export type Screen = 
  | 'home' 
  | 'pickup' 
  | 'destination' 
  | 'vehicle' 
  | 'fare' 
  | 'search' 
  | 'active' 
  | 'completed'
  | 'parcel-details'
  | 'parcel-pickup'
  | 'parcel-dropoff'
  | 'parcel-tracking'
  | 'parcel-delivered'
  | 'share-ride'
  | 'driver-message'
  | 'sos';

export type Language = 'en' | 'ur';

export type VehicleType = 'motorbike' | 'rickshaw' | 'mini' | 'standard' | 'luxury';

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface RideData {
  pickup?: Location;
  destination?: Location;
  vehicleType?: VehicleType;
  fare?: number;
  driver?: {
    name: string;
    photo: string;
    rating: number;
    distance: string;
    offer: number;
    plate: string;
    phone: string;
    carModel?: string;
    carColor?: string;
  };
}

export interface ParcelData {
  senderName?: string;
  senderPhone?: string;
  senderAddress?: string;
  recipientName?: string;
  recipientPhone?: string;
  recipientAddress?: string;
  landmark?: string;
  insurance?: boolean;
  pickup?: Location;
  dropoff?: Location;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [accessibilityMode, setAccessibilityMode] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [rideData, setRideData] = useState<RideData>({});
  const [parcelData, setParcelData] = useState<ParcelData>({});
  const [journeyType, setJourneyType] = useState<'ride' | 'parcel'>('ride');
  const [previousScreen, setPreviousScreen] = useState<Screen | null>(null);

  // Simulate haptic feedback
  const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'medium') => {
    if (!accessibilityMode) return;
    console.log(`Haptic feedback: ${type}`);
    // Visual indicator
    document.body.style.animation = 'none';
    setTimeout(() => {
      document.body.style.animation = 'haptic 0.1s ease-in-out';
    }, 10);
  };

  // Text-to-speech with improved queue management
  const speak = (text: string) => {
    if (!voiceEnabled || !accessibilityMode) return;
    
    // Cancel any ongoing speech to prevent overlapping
    window.speechSynthesis.cancel();
    
    // Small delay to ensure cancellation is complete
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'en' ? 'en-US' : 'ur-PK';
      utterance.rate = 0.9;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  const toggleAccessibility = () => {
    setAccessibilityMode(!accessibilityMode);
    triggerHaptic('medium');
    speak(accessibilityMode 
      ? (language === 'en' ? 'Accessibility mode disabled' : 'رسائی موڈ غیر فعال')
      : (language === 'en' ? 'Accessibility mode enabled' : 'رسائی موڈ فعال')
    );
  };

  // Play sound and speak when accessibility mode is toggled (only on user action, not on initial mount)
  // Removed the automatic announcement on mount to prevent repetitive announcements

  const contextValue = {
    language,
    setLanguage,
    accessibilityMode,
    setAccessibilityMode,
    darkMode,
    setDarkMode,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
    voiceEnabled,
    setVoiceEnabled,
    triggerHaptic,
    speak,
    screen,
    setScreen,
    rideData,
    setRideData,
    parcelData,
    setParcelData,
    journeyType,
    setJourneyType,
    previousScreen,
    setPreviousScreen,
    toggleAccessibility,
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScreen />;
      case 'pickup':
        return <PickupLocation />;
      case 'destination':
        return <DestinationLocation />;
      case 'vehicle':
        return <SelectVehicle />;
      case 'fare':
        return <SetFareDriverSelection />;
      case 'search':
        return <DriverSearch />;
      case 'active':
        return <ActiveRide />;
      case 'completed':
        return <RideCompleted />;
      case 'parcel-details':
        return <ParcelDetails />;
      case 'parcel-pickup':
        return <PickupLocation isParcel />;
      case 'parcel-dropoff':
        return <DestinationLocation isParcel />;
      case 'parcel-tracking':
        return <ParcelTracking />;
      case 'parcel-delivered':
        return <RideCompleted isParcel />;
      case 'share-ride':
        return <ShareRideScreen />;
      case 'driver-message':
        return <DriverMessageScreen />;
      case 'sos':
        return <SOSScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      <div className="relative w-full h-screen overflow-hidden bg-[#E8F5E9] dark:bg-gray-900 flex items-center justify-center">
        {/* Mobile viewport container */}
        <div className="relative w-[360px] h-[800px] bg-[#E8F5E9] dark:bg-gray-900 overflow-hidden shadow-2xl">
          {renderScreen()}
          <VoiceAssistant />
        </div>
      </div>
    </AccessibilityContext.Provider>
  );
}