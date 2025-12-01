import { useState, useEffect } from 'react';
import { MapPin, Plus, Minus, Navigation, AlertCircle } from 'lucide-react';

interface InteractiveMapProps {
  center: { lat: number; lng: number; address: string };
  onLocationChange?: (location: { lat: number; lng: number; address: string }) => void;
  showPin?: boolean;
  showConfidenceCircle?: boolean;
  accuracyRadius?: number;
  zoomLevel?: number;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  darkMode?: boolean;
  accessibilityMode?: boolean;
  interactive?: boolean;
}

export default function InteractiveMap({
  center,
  onLocationChange,
  showPin = true,
  showConfidenceCircle = true,
  accuracyRadius = 35,
  zoomLevel = 1,
  onZoomIn,
  onZoomOut,
  darkMode = false,
  accessibilityMode = false,
  interactive = true
}: InteractiveMapProps) {
  const [pinPosition, setPinPosition] = useState({ x: 50, y: 50 }); // Percentage position
  const [isDragging, setIsDragging] = useState(false);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });

  // Simulate pin glow when accuracy is poor
  const shouldPinGlow = accuracyRadius > 50;

  const handlePinDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (!interactive) return;
    
    setIsDragging(true);
    if (accessibilityMode) {
      alert('📳 Haptic: Pin grabbed');
    }
  };

  const handlePinDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !interactive) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    let clientX: number, clientY: number;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    setPinPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  const handlePinDragEnd = () => {
    if (!interactive) return;
    
    setIsDragging(false);
    
    // Simulate location update based on new pin position
    const newLat = center.lat + (pinPosition.y - 50) * 0.001;
    const newLng = center.lng + (pinPosition.x - 50) * 0.001;
    
    if (onLocationChange) {
      onLocationChange({
        lat: newLat,
        lng: newLng,
        address: `Updated Location (${newLat.toFixed(4)}, ${newLng.toFixed(4)})`
      });
    }

    if (accessibilityMode) {
      alert('📳 Haptic: Pin placed');
      alert('🔊 Location updated');
    }
  };

  const handleMapClick = (e: React.MouseEvent) => {
    if (!interactive) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPinPosition({ x, y });

    const newLat = center.lat + (y - 50) * 0.001;
    const newLng = center.lng + (x - 50) * 0.001;
    
    if (onLocationChange) {
      onLocationChange({
        lat: newLat,
        lng: newLng,
        address: `Selected Location (${newLat.toFixed(4)}, ${newLng.toFixed(4)})`
      });
    }

    if (accessibilityMode) {
      alert('📳 Haptic: Location selected');
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Map Background - Simulated with gradient */}
      <div
        className={`absolute inset-0 ${
          darkMode 
            ? 'bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900' 
            : 'bg-gradient-to-br from-green-100 via-blue-100 to-green-200'
        } transition-all duration-300`}
        style={{
          transform: `scale(${zoomLevel}) translate(${mapOffset.x}px, ${mapOffset.y}px)`,
        }}
        onClick={handleMapClick}
        onMouseMove={handlePinDrag}
        onMouseUp={handlePinDragEnd}
        onTouchMove={handlePinDrag}
        onTouchEnd={handlePinDragEnd}
      >
        {/* Simulated Street Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke={darkMode ? '#ffffff' : '#000000'}
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Simulated Roads */}
        <svg className="absolute inset-0 w-full h-full opacity-50" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke={darkMode ? '#888' : '#666'} strokeWidth="3" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke={darkMode ? '#888' : '#666'} strokeWidth="3" />
          <line x1="0" y1="30%" x2="100%" y2="30%" stroke={darkMode ? '#999' : '#777'} strokeWidth="2" />
          <line x1="30%" y1="0" x2="30%" y2="100%" stroke={darkMode ? '#999' : '#777'} strokeWidth="2" />
        </svg>

        {/* Confidence Circle */}
        {showConfidenceCircle && (
          <div
            className="absolute bg-[#008037]/20 dark:bg-[#00C853]/20 rounded-full border-2 border-[#008037] dark:border-[#00C853] border-dashed animate-pulse"
            style={{
              left: `${pinPosition.x}%`,
              top: `${pinPosition.y}%`,
              width: `${accuracyRadius * 2}px`,
              height: `${accuracyRadius * 2}px`,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none'
            }}
          />
        )}

        {/* Location Pin */}
        {showPin && (
          <div
            className={`absolute cursor-move ${shouldPinGlow ? 'animate-bounce' : ''}`}
            style={{
              left: `${pinPosition.x}%`,
              top: `${pinPosition.y}%`,
              transform: 'translate(-50%, -100%)',
              zIndex: 10
            }}
            onMouseDown={handlePinDragStart}
            onTouchStart={handlePinDragStart}
          >
            <MapPin
              className={`w-12 h-12 ${
                shouldPinGlow 
                  ? 'text-[#FFD966] drop-shadow-[0_0_8px_rgba(255,217,102,0.8)]' 
                  : 'text-[#008037] dark:text-[#00C853]'
              } drop-shadow-lg`}
              fill="currentColor"
              strokeWidth={2}
            />
            {/* Pin shadow */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-1 bg-black/30 rounded-full blur-sm" />
          </div>
        )}
      </div>

      {/* Zoom Controls */}
      {interactive && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <button
            onClick={onZoomIn}
            className={`${
              darkMode ? 'bg-gray-800 text-white' : 'bg-white text-[#000000]'
            } p-3 rounded-lg shadow-lg border-2 ${
              darkMode ? 'border-[#00C853]' : 'border-[#008037]'
            } hover:scale-110 transition-transform`}
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom in"
          >
            <Plus className="w-6 h-6" />
          </button>
          <button
            onClick={onZoomOut}
            className={`${
              darkMode ? 'bg-gray-800 text-white' : 'bg-white text-[#000000]'
            } p-3 rounded-lg shadow-lg border-2 ${
              darkMode ? 'border-[#00C853]' : 'border-[#008037]'
            } hover:scale-110 transition-transform`}
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom out"
          >
            <Minus className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Current Location Button */}
      {interactive && (
        <button
          onClick={() => {
            setPinPosition({ x: 50, y: 50 });
            if (accessibilityMode) {
              alert('🔊 Centered on current location');
            }
          }}
          className={`absolute bottom-4 right-4 ${
            darkMode ? 'bg-gray-800 text-white' : 'bg-white text-[#000000]'
          } p-3 rounded-full shadow-lg border-2 ${
            darkMode ? 'border-[#00C853]' : 'border-[#008037]'
          } hover:scale-110 transition-transform z-20`}
          style={{ minWidth: '56px', minHeight: '56px' }}
          aria-label="Center on current location"
        >
          <Navigation className="w-6 h-6" />
        </button>
      )}

      {/* Accuracy Warning */}
      {shouldPinGlow && (
        <div className={`absolute bottom-4 left-4 ${
          darkMode ? 'bg-gray-800 border-[#FFD966]' : 'bg-white border-[#FFD966]'
        } rounded-lg px-3 py-2 shadow-lg border-2 flex items-center gap-2 z-20`}>
          <AlertCircle className="w-5 h-5 text-[#FFD966]" />
          <span className={`${darkMode ? 'text-white' : 'text-[#000000]'}`} style={{ fontSize: '12px' }}>
            Low GPS accuracy
          </span>
        </div>
      )}
    </div>
  );
}
