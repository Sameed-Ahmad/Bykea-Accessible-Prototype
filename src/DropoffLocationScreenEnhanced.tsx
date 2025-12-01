import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { GoogleMapComponent } from './GoogleMapComponent';
import { LocationAutocomplete } from './LocationAutocomplete';
import { useVoiceAssistant } from './VoiceAssistant';

interface DropoffLocationScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onBack: () => void;
  onConfirm: (location: { lat: number; lng: number; address: string }) => void;
}

export default function DropoffLocationScreen({
  accessibilityMode,
  darkMode = false,
  onBack,
  onConfirm,
}: DropoffLocationScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState({
    lat: 24.8707,
    lng: 67.0311,
    address: 'Destination, Karachi',
  });
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const voiceAssist = useVoiceAssistant?.();

  const handlePlaceSelect = (place: { lat: number; lng: number; address: string }) => {
    setSelectedLocation(place);
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Map updated to ' + place.address);
    }
    voiceAssist?.speak('Map updated to ' + place.address, 'نقشہ اپ ڈیٹ کیا گیا');
  };

  const handleLocationChange = (location: { lat: number; lng: number; address: string }) => {
    setSelectedLocation(location);
    setSearchQuery(location.address);
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Location updated to ' + location.address);
    }
    voiceAssist?.speak('Location updated', 'مقام اپ ڈیٹ ہو گیا');
  };

  const handleVoiceSearch = () => {
    if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
    voiceAssist?.speak('Voice input activated. Say destination location.', 'آواز ان پٹ فعال ہے۔ منزل کا مقام بولیں۔');
    
    voiceAssist?.startListening((text) => {
      setSearchQuery(text);
    });
  };

  const handleConfirmDropoff = () => {
    setShowConfirmDialog(true);
    voiceAssist?.speak('Confirm drop-off location?', 'ڈراپ آف مقام کی تصدیق کریں؟');
  };

  const confirmLocation = () => {
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Drop-off location set to ' + selectedLocation.address);
      alert('📳 Haptic: Drop-off confirmed');
    }
    voiceAssist?.speak('Drop-off location confirmed', 'ڈراپ آف مقام کی تصدیق ہو گئی');
    onConfirm(selectedLocation);
  };

  return (
    <div className={`h-full flex flex-col ${darkMode ? 'bg-[#121212]' : 'bg-[#E8F5E9]'}`}>
      {/* Header */}
      <div className={`flex items-center gap-3 px-4 py-4 ${
        darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-white border-[#008037]'
      } border-b-2`}>
        <button
          onClick={() => {
            if (accessibilityMode) alert('🔊 Text-to-Speech: Going back');
            voiceAssist?.speak('Going back', 'واپس جا رہے ہیں');
            onBack();
          }}
          className={`p-2 rounded-lg ${
            darkMode ? 'hover:bg-gray-700' : 'hover:bg-[#E8F5E9]'
          } transition-colors`}
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Go back"
        >
          <ArrowLeft className={`w-6 h-6 ${darkMode ? 'text-[#00C853]' : 'text-[#008037]'}`} />
        </button>
        <h1 className={`flex-1 ${darkMode ? 'text-white' : 'text-[#000000]'}`} style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
          Drop-off Location / اتارنے کا مقام
        </h1>
      </div>

      {/* Search Bar */}
      <div className={`px-4 py-4 ${\n        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#008037]/20'\n      } border-b`}>
        <LocationAutocomplete
          value={searchQuery}
          onChange={setSearchQuery}
          onPlaceSelect={handlePlaceSelect}
          onVoiceSearch={handleVoiceSearch}
          placeholder="Search destination / منزل تلاش کریں"
          darkMode={darkMode}
          accessibilityMode={accessibilityMode}
          onFocus={() => {
            if (accessibilityMode) alert('🔊 Text-to-Speech: Search for drop-off location');
            voiceAssist?.speak('Search for drop-off location', 'ڈراپ آف مقام تلاش کریں');
          }}
        />
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <GoogleMapComponent
          center={selectedLocation}
          onLocationChange={handleLocationChange}
          zoomLevel={zoomLevel}
          onZoomIn={() => {
            setZoomLevel(prev => Math.min(prev + 0.2, 2));
            if (accessibilityMode) alert('🔊 Text-to-Speech: Zoomed in');
            voiceAssist?.speak('Zoomed in', 'زوم ان');
          }}
          onZoomOut={() => {
            setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
            if (accessibilityMode) alert('🔊 Text-to-Speech: Zoomed out');
            voiceAssist?.speak('Zoomed out', 'زوم آؤٹ');
          }}
          darkMode={darkMode}
          accessibilityMode={accessibilityMode}
          showConfidenceCircle={true}
          accuracyRadius={35}
        />
        
        {/* Accuracy Info */}
        <div className={`absolute top-4 left-4 right-16 ${
          darkMode ? 'bg-gray-800/95 border-[#00C853]/30' : 'bg-white/95 border-[#008037]/30'
        } rounded-lg px-4 py-3 shadow-lg border`}>
          <p className={darkMode ? 'text-white' : 'text-[#000000]'} style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
            📍 Location Accuracy: ±35 meters
            <br />
            مقام کی درستگی: ±35 میٹر
          </p>
        </div>
      </div>

      {/* Action Button */}
      <div className={`px-4 py-4 ${
        darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-white border-[#008037]'
      } border-t-2`}>
        <Button
          onClick={handleConfirmDropoff}
          className={`w-full ${
            darkMode ? 'bg-[#00C853]' : 'bg-[#008037]'
          } hover:opacity-90 text-white rounded-xl`}
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Confirm drop-off location"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          Confirm Drop-off / تصدیق کریں
        </Button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6">
          <div className={`${
            darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-white border-[#008037]'
          } rounded-xl p-6 w-full max-w-sm shadow-2xl border-2`}>
            <h2 className={darkMode ? 'text-white' : 'text-[#000000]'} style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              Confirm Destination
              <br />
              <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>منزل کی تصدیق</span>
            </h2>
            <p className={`${darkMode ? 'text-gray-300' : 'text-[#000000]'} mb-6 mt-3 break-words`} style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
              {selectedLocation.address}
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowConfirmDialog(false)}
                variant="outline"
                className={`flex-1 border-2 ${
                  darkMode 
                    ? 'border-[#00C853] text-[#00C853]' 
                    : 'border-[#008037] text-[#008037]'
                } rounded-xl`}
                style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                Change / تبدیل
              </Button>
              <Button
                onClick={confirmLocation}
                className={`flex-1 ${
                  darkMode ? 'bg-[#00C853]' : 'bg-[#008037]'
                } hover:opacity-90 text-white rounded-xl`}
                style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                Confirm / تصدیق
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}