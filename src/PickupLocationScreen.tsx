import { useState } from 'react';
import { ArrowLeft, MapPin, Mic, Navigation, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import MapComponent from './MapComponent';

interface PickupLocationScreenProps {
  accessibilityMode: boolean;
  onBack: () => void;
  onConfirm: (location: { lat: number; lng: number; address: string }) => void;
}

export default function PickupLocationScreen({
  accessibilityMode,
  onBack,
  onConfirm,
}: PickupLocationScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState({
    lat: 24.8607,
    lng: 67.0011,
    address: 'Karachi, Pakistan',
  });
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Simulate map update
    if (query.toLowerCase().includes('mall')) {
      setSelectedLocation({
        lat: 24.8700,
        lng: 67.0600,
        address: 'Dolmen Mall, Tariq Road, Karachi',
      });
      if (accessibilityMode) {
        alert('🔊 Text-to-Speech: Map updated to Dolmen Mall, Tariq Road');
      }
    }
  };

  const handleUseCurrentLocation = () => {
    setSelectedLocation({
      lat: 24.8607,
      lng: 67.0011,
      address: 'Current Location, Karachi',
    });
    setSearchQuery('Current Location');
    if (accessibilityMode) {
      alert('📳 Haptic: Location updated');
      alert('🔊 Text-to-Speech: Using current location - Karachi, Pakistan');
    }
  };

  const handleConfirmPickup = () => {
    setShowConfirmDialog(true);
  };

  const confirmLocation = () => {
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Pickup location set to ' + selectedLocation.address);
      alert('📳 Haptic: Pickup confirmed');
    }
    onConfirm(selectedLocation);
  };

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 bg-white border-b-2 border-[#008037]">
        <button
          onClick={() => {
            if (accessibilityMode) alert('🔊 Text-to-Speech: Going back');
            onBack();
          }}
          className="p-2 rounded-lg hover:bg-[#E8F5E9] transition-colors"
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-[#008037]" />
        </button>
        <h1 className="flex-1 text-[#000000]" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
          Pickup Location / اٹھانے کا مقام
        </h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-white border-b border-[#008037]/20">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#008037]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search location / مقام تلاش کریں"
              className="w-full pl-11 pr-4 py-3 border-2 border-[#008037] rounded-xl"
              style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
              aria-label="Search for pickup location"
              onFocus={() => {
                if (accessibilityMode) alert('🔊 Text-to-Speech: Search for pickup location');
              }}
            />
          </div>
          <button
            className="p-3 bg-[#FFD966] rounded-xl"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Voice search"
            onClick={() => {
              if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
              alert('🎤 Voice input: Say location name');
              setSearchQuery('Dolmen Mall Karachi');
              handleSearch('Dolmen Mall Karachi');
            }}
          >
            <Mic className="w-5 h-5 text-[#000000]" />
          </button>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <MapComponent 
          center={selectedLocation}
          showPin={true}
          showConfidenceCircle={true}
          accuracyRadius={35}
          onZoomIn={() => {
            setZoomLevel(prev => Math.min(prev + 0.2, 2));
            if (accessibilityMode) alert('🔊 Text-to-Speech: Zoomed in');
          }}
          onZoomOut={() => {
            setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
            if (accessibilityMode) alert('🔊 Text-to-Speech: Zoomed out');
          }}
          zoomLevel={zoomLevel}
        />
        
        {/* Accuracy Info */}
        <div className="absolute top-4 left-4 right-16 bg-white/95 rounded-lg px-4 py-3 shadow-lg border border-[#008037]/30">
          <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
            📍 Location Accuracy: ±35 meters
            <br />
            مقام کی درستگی: ±35 میٹر
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037] space-y-3">
        <Button
          onClick={handleUseCurrentLocation}
          className="w-full bg-[#FFD966] hover:bg-[#FFD966]/90 text-[#000000] border-2 border-[#008037] rounded-xl"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Use current location"
        >
          <Navigation className="w-5 h-5 mr-2" />
          Use Current Location / موجودہ مقام استعمال کریں
        </Button>

        <Button
          onClick={handleConfirmPickup}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Confirm pickup location"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          Confirm Pickup / تصدیق کریں
        </Button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl border-2 border-[#008037]">
            <h2 className="text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              Confirm Location
              <br />
              <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>مقام کی تصدیق</span>
            </h2>
            <p className="text-[#000000] mb-6 break-words" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
              {selectedLocation.address}
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowConfirmDialog(false)}
                variant="outline"
                className="flex-1 border-2 border-[#008037] text-[#008037] rounded-xl"
                style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                Change / تبدیل
              </Button>
              <Button
                onClick={confirmLocation}
                className="flex-1 bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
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