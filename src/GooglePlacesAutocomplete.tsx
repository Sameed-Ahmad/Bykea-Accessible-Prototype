import { useEffect, useRef, useState } from 'react';
import { Mic } from 'lucide-react';
import { Button } from './ui/button';
import { GOOGLE_MAPS_CONFIG } from '../config';

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface GooglePlacesAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onPlaceSelect: (location: Location) => void;
  onVoiceSearch?: () => void;
  placeholder: string;
  language?: 'en' | 'ur';
  className?: string;
}

export function GooglePlacesAutocomplete({
  value,
  onChange,
  onPlaceSelect,
  onVoiceSearch,
  placeholder,
  language = 'en',
  className = '',
}: GooglePlacesAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Wait for Google Maps to be loaded
  useEffect(() => {
    // Skip if in demo mode
    if (GOOGLE_MAPS_CONFIG.useDemoMode) {
      return;
    }

    const checkGoogleMaps = () => {
      if (window.google && window.google.maps && window.google.maps.places) {
        setIsLoaded(true);
        return true;
      }
      return false;
    };

    // Check immediately
    if (checkGoogleMaps()) {
      return;
    }

    // Poll for Google Maps to be loaded
    const interval = setInterval(() => {
      if (checkGoogleMaps()) {
        clearInterval(interval);
      }
    }, 100);

    // Cleanup after 10 seconds
    const timeout = setTimeout(() => {
      clearInterval(interval);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  // Initialize autocomplete
  useEffect(() => {
    if (!isLoaded || !inputRef.current || autocompleteRef.current) return;

    try {
      const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
        componentRestrictions: { country: 'pk' }, // Restrict to Pakistan
        fields: ['formatted_address', 'geometry', 'name'],
        types: ['geocode', 'establishment'],
      });

      autocompleteRef.current = autocomplete;

      // Listen for place selection
      autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();

        if (place.geometry && place.geometry.location) {
          const location: Location = {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
            address: place.formatted_address || place.name || '',
          };

          onPlaceSelect(location);
          onChange(location.address);
        }
      });
    } catch (error) {
      console.error('Error initializing Places Autocomplete:', error);
    }
  }, [isLoaded, onPlaceSelect, onChange]);

  return (
    <div className={`relative ${className}`}>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-4 pr-12 rounded-xl border-2 border-transparent focus:border-[#008037] focus:outline-none"
        style={{ fontSize: '16px' }}
      />
      {onVoiceSearch && (
        <Button
          onClick={onVoiceSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#008037] text-white p-2 rounded-lg hover:bg-[#006B2E]"
        >
          <Mic className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}
