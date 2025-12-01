import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface MapComponentProps {
  center: Location;
  zoom: number;
  onLocationChange?: (location: Location) => void;
  showRoute?: boolean;
  driverLocation?: { lat: number; lng: number };
}

export function MapComponent({ 
  center, 
  zoom, 
  onLocationChange,
  showRoute = false,
  driverLocation 
}: MapComponentProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [pinPosition, setPinPosition] = useState({ x: 0, y: 0 });

  // Simulate map tile loading
  const mapStyle = {
    backgroundImage: `
      linear-gradient(rgba(0, 128, 55, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 128, 55, 0.05) 1px, transparent 1px)
    `,
    backgroundSize: `${zoom * 2}px ${zoom * 2}px`,
    backgroundColor: '#f0f7f4',
  };

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDrag = (event: any, info: any) => {
    setPinPosition({ x: info.offset.x, y: info.offset.y });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    // Simulate location update
    if (onLocationChange) {
      const newLat = center.lat + (pinPosition.y * 0.0001);
      const newLng = center.lng + (pinPosition.x * 0.0001);
      onLocationChange({
        lat: newLat,
        lng: newLng,
        address: `${center.address} (adjusted)`,
      });
    }
    setPinPosition({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full h-full overflow-hidden" style={mapStyle}>
      {/* Map roads/streets simulation */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" className="opacity-20">
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#008037" strokeWidth="3" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#008037" strokeWidth="3" />
          <line x1="0" y1="30%" x2="100%" y2="30%" stroke="#008037" strokeWidth="2" />
          <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#008037" strokeWidth="2" />
          <line x1="0" y1="70%" x2="100%" y2="70%" stroke="#008037" strokeWidth="2" />
          <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#008037" strokeWidth="2" />
        </svg>
      </div>

      {/* Confidence Circle (±35m accuracy) */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#008037] bg-[#008037]/10"
        style={{ width: '140px', height: '140px' }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Route line (if showing active ride) */}
      {showRoute && driverLocation && (
        <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
          <line
            x1="50%"
            y1="50%"
            x2={`${50 + (driverLocation.lng - center.lng) * 1000}%`}
            y2={`${50 + (driverLocation.lat - center.lat) * 1000}%`}
            stroke="#FFD966"
            strokeWidth="4"
            strokeDasharray="8,4"
          />
        </svg>
      )}

      {/* Driver marker (if provided) */}
      {driverLocation && (
        <motion.div
          className="absolute top-1/2 left-1/2 w-10 h-10 bg-[#FFD966] rounded-full border-4 border-white shadow-lg flex items-center justify-center"
          style={{
            transform: `translate(${(driverLocation.lng - center.lng) * 1000 - 20}px, ${(driverLocation.lat - center.lat) * 1000 - 20}px)`,
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className="w-3 h-3 bg-[#008037] rounded-full" />
        </motion.div>
      )}

      {/* Draggable Pin */}
      <motion.div
        className="absolute top-1/2 left-1/2 cursor-grab active:cursor-grabbing"
        style={{ marginLeft: '-24px', marginTop: '-60px' }}
        drag
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        whileHover={{ scale: 1.1 }}
        whileDrag={{ scale: 1.2 }}
        dragElastic={0.2}
      >
        <MapPin 
          className={`w-12 h-12 ${isDragging ? 'text-[#FFD966]' : 'text-[#E53935]'} drop-shadow-lg`}
          fill={isDragging ? '#FFD966' : '#E53935'}
        />
        {isDragging && (
          <motion.div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/30 rounded-full blur-sm"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Map Labels */}
      <div className="absolute top-8 left-8 bg-white/90 dark:bg-gray-800/90 px-3 py-2 rounded-lg shadow text-xs">
        Karachi
      </div>
      <div className="absolute bottom-8 right-8 bg-white/90 dark:bg-gray-800/90 px-3 py-2 rounded-lg shadow text-xs">
        Saddar
      </div>
    </div>
  );
}