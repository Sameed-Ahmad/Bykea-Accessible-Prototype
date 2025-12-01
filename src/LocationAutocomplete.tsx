import { useState, useRef, useEffect } from 'react';
import { Autocomplete, useLoadScript } from '@react-google-maps/api';
import { MapPin, Mic, Loader2 } from 'lucide-react';

const libraries: ("places" | "geometry" | "drawing")[] = ['places'];

interface LocationAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onPlaceSelect: (place: { lat: number; lng: number; address: string }) => void;
  onVoiceSearch?: () => void;
  placeholder?: string;
  darkMode?: boolean;
  accessibilityMode?: boolean;
  onFocus?: () => void;
}

export function LocationAutocomplete({
  value,
  onChange,
  onPlaceSelect,
  onVoiceSearch,
  placeholder = "Search location / مقام تلاش کریں",
  darkMode = false,
  accessibilityMode = false,
  onFocus,
}: LocationAutocompleteProps) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY', // Replace with your API key
    libraries,
  });

  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const onLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
    
    // Bias results to Pakistan
    autocompleteInstance.setComponentRestrictions({ country: 'pk' });
    autocompleteInstance.setFields(['formatted_address', 'geometry', 'name']);
  };

  const onPlaceChanged = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      
      if (place.geometry && place.geometry.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const address = place.formatted_address || place.name || '';
        
        onChange(address);
        onPlaceSelect({ lat, lng, address });
      }
    }
  };

  // Handle manual text changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  if (loadError) {
    return (
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <MapPin className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
            darkMode ? 'text-[#00C853]' : 'text-[#008037]'
          }`} />
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={handleInputChange}
            placeholder={placeholder}
            className={`w-full pl-11 pr-4 py-3 border-2 ${
              darkMode 
                ? 'bg-gray-700 border-[#00C853] text-white placeholder-gray-400' 
                : 'bg-white border-[#008037] text-[#000000]'
            } rounded-xl`}
            style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
            aria-label={placeholder}
            onFocus={onFocus}
          />
        </div>
        {onVoiceSearch && (
          <button
            className="p-3 bg-[#FFD966] rounded-xl"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Voice search"
            onClick={onVoiceSearch}
          >
            <Mic className="w-5 h-5 text-[#000000]" />
          </button>
        )}
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Loader2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 animate-spin ${
            darkMode ? 'text-[#00C853]' : 'text-[#008037]'
          }`} />
          <input
            type="text"
            disabled
            placeholder="Loading..."
            className={`w-full pl-11 pr-4 py-3 border-2 ${
              darkMode 
                ? 'bg-gray-700 border-[#00C853] text-white placeholder-gray-400' 
                : 'bg-white border-[#008037] text-[#000000]'
            } rounded-xl opacity-50`}
            style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
          />
        </div>
        {onVoiceSearch && (
          <button
            className="p-3 bg-[#FFD966] rounded-xl opacity-50"
            style={{ minWidth: '48px', minHeight: '48px' }}
            disabled
          >
            <Mic className="w-5 h-5 text-[#000000]" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <div className="flex-1 relative">
        <MapPin className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
          darkMode ? 'text-[#00C853]' : 'text-[#008037]'
        } z-10 pointer-events-none`} />
        <Autocomplete
          onLoad={onLoad}
          onPlaceChanged={onPlaceChanged}
        >
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={handleInputChange}
            placeholder={placeholder}
            className={`w-full pl-11 pr-4 py-3 border-2 ${
              darkMode 
                ? 'bg-gray-700 border-[#00C853] text-white placeholder-gray-400' 
                : 'bg-white border-[#008037] text-[#000000]'
            } rounded-xl`}
            style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
            aria-label={placeholder}
            onFocus={onFocus}
          />
        </Autocomplete>
      </div>
      {onVoiceSearch && (
        <button
          className="p-3 bg-[#FFD966] rounded-xl"
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Voice search"
          onClick={onVoiceSearch}
        >
          <Mic className="w-5 h-5 text-[#000000]" />
        </button>
      )}
    </div>
  );
}
