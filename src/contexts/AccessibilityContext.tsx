import { createContext, useContext } from 'react';
import type { Screen, Language, RideData, ParcelData } from '../App';

interface AccessibilityContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  accessibilityMode: boolean;
  setAccessibilityMode: (enabled: boolean) => void;
  darkMode: boolean;
  setDarkMode: (enabled: boolean) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (enabled: boolean) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  triggerHaptic: (type?: 'light' | 'medium' | 'heavy') => void;
  speak: (text: string) => void;
  screen: Screen;
  setScreen: (screen: Screen) => void;
  rideData: RideData;
  setRideData: (data: RideData) => void;
  parcelData: ParcelData;
  setParcelData: (data: ParcelData) => void;
  journeyType: 'ride' | 'parcel';
  setJourneyType: (type: 'ride' | 'parcel') => void;
  previousScreen: Screen | null;
  setPreviousScreen: (screen: Screen | null) => void;
  toggleAccessibility: () => void;
}

export const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};