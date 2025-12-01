import { useState } from 'react';
import { ArrowLeft, MapPin, Mic, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import MapComponent from './MapComponent';

interface DropoffLocationScreenProps {
  accessibilityMode: boolean;
  onBack: () => void;
  onConfirm: (location: { lat: number; lng: number; address: string }) => void;
}

export default function DropoffLocationScreen({
  accessibilityMode,
  onBack,
  onConfirm,
}: DropoffLocationScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState({
    lat: 24.8800,
    lng: 67.0700,
    address: 'Destination Address, Karachi',
  });
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Simulate map update
    if (query.toLowerCase().includes('airport')) {
      setSelectedLocation({
        lat: 24.9056,
        lng: 67.1608,
        address: 'Jinnah International Airport, Karachi',
      });
      if (accessibilityMode) {
        alert('🔊 Text-to-Speech: Map updated to Jinnah International Airport');
      }
    }
  };

  const handleConfirmDestination = () => {
    setShowConfirmDialog(true);
  };

  const confirmLocation = () => {
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Destination confirmed - ' + selectedLocation.address);
      alert('📳 Haptic: Destination confirmed');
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
          Drop-off Location / منزل
        </h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-white border-b border-[#008037]/20">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E53935]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search destination / منزل تلاش کریں"
              className="w-full pl-11 pr-4 py-3 border-2 border-[#008037] rounded-xl"
              style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
              aria-label="Search for drop-off location"
              onFocus={() => {
                if (accessibilityMode) alert('🔊 Text-to-Speech: Search for destination');
              }}
            />
          </div>
          <button
            className="p-3 bg-[#FFD966] rounded-xl"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Voice search"
            onClick={() => {
              if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
              alert('🎤 Voice input: Say destination name');
              setSearchQuery('Airport');
              handleSearch('Airport');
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
          showPin={false}
          destinationMarker={selectedLocation}
          onZoomIn={() => {
            setZoomLevel(prev => Math.min(prev + 0.2, 2));
            if (accessibilityMode) alert('���� Text-to-Speech: Zoomed in');
          }}
          onZoomOut={() => {
            setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
            if (accessibilityMode) alert('🔊 Text-to-Speech: Zoomed out');
          }}
          zoomLevel={zoomLevel}
        />
        
        {/* Selected Address Display */}
        <div className="absolute top-4 left-4 right-16 bg-white/95 rounded-lg px-4 py-3 shadow-lg border border-[#008037]/30">
          <p className="text-[#000000] break-words" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
            📍 Selected: {selectedLocation.address}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037] space-y-3">
        <Button
          onClick={handleConfirmDestination}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Confirm destination"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          Confirm Destination / منزل کی تصدیق
        </Button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl border-2 border-[#008037]">
            <h2 className="text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              Confirm Destination
              <br />
              <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>منزل کی تصدیق</span>
            </h2>
            <p className="text-[#000000] mb-2 break-words" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
              <strong>To:</strong> {selectedLocation.address}
            </p>
            <p className="text-[#000000]/70 mb-6" style={{ fontSize: '14px' }}>
              Make sure this is the correct destination address.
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