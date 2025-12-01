import { useState } from 'react';
import { ArrowLeft, Star, MapPin, Filter, Check, X as XIcon, SlidersHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { useVoiceAssistant } from './VoiceAssistant';

interface Driver {
  id: string;
  name: string;
  photo: string;
  rating: number;
  distance: number;
  vehicleType: string;
  vehiclePlate: string;
  offerPrice: number;
  trips: number;
}

interface DriverSearchEnhancedProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onDriverAccepted: (driver: Driver) => void;
  onCancel: () => void;
}

const mockDrivers: Driver[] = [
  {
    id: '1',
    name: 'Ali Khan',
    photo: 'AK',
    rating: 4.9,
    distance: 0.5,
    vehicleType: 'Bike',
    vehiclePlate: 'BKA-1234',
    offerPrice: 180,
    trips: 1240
  },
  {
    id: '2',
    name: 'Hassan Ahmed',
    photo: 'HA',
    rating: 4.7,
    distance: 0.8,
    vehicleType: 'Bike',
    vehiclePlate: 'BKA-5678',
    offerPrice: 150,
    trips: 890
  },
  {
    id: '3',
    name: 'Usman Ali',
    photo: 'UA',
    rating: 4.8,
    distance: 1.2,
    vehicleType: 'Bike',
    vehiclePlate: 'BKA-9012',
    offerPrice: 160,
    trips: 1560
  },
  {
    id: '4',
    name: 'Ahmed Raza',
    photo: 'AR',
    rating: 4.6,
    distance: 1.5,
    vehicleType: 'Bike',
    vehiclePlate: 'BKA-3456',
    offerPrice: 140,
    trips: 670
  },
  {
    id: '5',
    name: 'Bilal Shah',
    photo: 'BS',
    rating: 4.9,
    distance: 0.9,
    vehicleType: 'Bike',
    vehiclePlate: 'BKA-7890',
    offerPrice: 190,
    trips: 2100
  }
];

type SortType = 'nearest' | 'rating' | 'price';

export default function DriverSearchEnhanced({
  accessibilityMode,
  darkMode = false,
  onDriverAccepted,
  onCancel
}: DriverSearchEnhancedProps) {
  const [drivers, setDrivers] = useState<Driver[]>(mockDrivers);
  const [sortBy, setSortBy] = useState<SortType>('nearest');
  const [showFilters, setShowFilters] = useState(false);
  const voiceAssist = useVoiceAssistant?.();

  const sortedDrivers = [...drivers].sort((a, b) => {
    switch (sortBy) {
      case 'nearest':
        return a.distance - b.distance;
      case 'rating':
        return b.rating - a.rating;
      case 'price':
        return a.offerPrice - b.offerPrice;
      default:
        return 0;
    }
  });

  const handleAccept = (driver: Driver) => {
    if (accessibilityMode) {
      alert('📳 Haptic: Driver accepted');
      alert(`🔊 You accepted ${driver.name}'s offer of Rs.${driver.offerPrice}`);
    }
    
    voiceAssist?.speak(
      `Driver ${driver.name} accepted. Fare is ${driver.offerPrice} rupees.`,
      `ڈرائیور ${driver.name} قبول کیا۔ کرایہ ${driver.offerPrice} روپے ہے۔`
    );
    
    onDriverAccepted(driver);
  };

  const handleReject = (driverId: string) => {
    setDrivers(prev => prev.filter(d => d.id !== driverId));
    
    if (accessibilityMode) {
      alert('📳 Haptic: Driver rejected');
      alert('🔊 Driver offer rejected');
    }
    
    voiceAssist?.speak('Driver offer rejected', 'ڈرائیور کی پیشکش مسترد کر دی');
  };

  const handleSortChange = (newSort: SortType) => {
    setSortBy(newSort);
    setShowFilters(false);
    
    const sortNames = {
      nearest: 'Nearest',
      rating: 'Highest Rating',
      price: 'Lowest Fare'
    };
    
    if (accessibilityMode) {
      alert(`🔊 Sorted by ${sortNames[newSort]}`);
    }
    
    voiceAssist?.speak(`Sorted by ${sortNames[newSort]}`);
  };

  return (
    <div className={`h-full flex flex-col ${darkMode ? 'bg-[#121212]' : 'bg-[#E8F5E9]'}`}>
      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-4 ${
        darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-white border-[#008037]'
      } border-b-2`}>
        <button
          onClick={onCancel}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Go back"
        >
          <ArrowLeft className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-[#008037]'}`} />
        </button>
        
        <h1 className={`flex-1 text-center ${darkMode ? 'text-white' : 'text-[#000000]'}`} 
            style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
          Driver Offers
          <br />
          <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>ڈرائیور کی پیشکشیں</span>
        </h1>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`p-2 rounded-lg ${
            darkMode ? 'bg-[#00C853] text-white' : 'bg-[#008037] text-white'
          }`}
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Filter and sort"
        >
          <SlidersHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className={`px-4 py-4 ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#008037]/20'
        } border-b`}>
          <p className={`mb-3 ${darkMode ? 'text-white' : 'text-[#000000]'}`} 
             style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
            Sort by:
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => handleSortChange('nearest')}
              className={`flex-1 ${
                sortBy === 'nearest'
                  ? darkMode ? 'bg-[#00C853] text-white' : 'bg-[#008037] text-white'
                  : darkMode ? 'bg-gray-700 text-white' : 'bg-white text-[#008037] border-2 border-[#008037]'
              } rounded-xl`}
              style={{ minHeight: '48px', fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              Nearest
            </Button>
            <Button
              onClick={() => handleSortChange('rating')}
              className={`flex-1 ${
                sortBy === 'rating'
                  ? darkMode ? 'bg-[#00C853] text-white' : 'bg-[#008037] text-white'
                  : darkMode ? 'bg-gray-700 text-white' : 'bg-white text-[#008037] border-2 border-[#008037]'
              } rounded-xl`}
              style={{ minHeight: '48px', fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              ⭐ Rating
            </Button>
            <Button
              onClick={() => handleSortChange('price')}
              className={`flex-1 ${
                sortBy === 'price'
                  ? darkMode ? 'bg-[#00C853] text-white' : 'bg-[#008037] text-white'
                  : darkMode ? 'bg-gray-700 text-white' : 'bg-white text-[#008037] border-2 border-[#008037]'
              } rounded-xl`}
              style={{ minHeight: '48px', fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              💰 Price
            </Button>
          </div>
        </div>
      )}

      {/* Drivers List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {sortedDrivers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <p className={`${darkMode ? 'text-white' : 'text-[#000000]'}`} 
               style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
              No more drivers available
              <br />
              <span style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
                مزید ڈرائیور دستیاب نہیں
              </span>
            </p>
          </div>
        ) : (
          sortedDrivers.map((driver) => (
            <div
              key={driver.id}
              className={`${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#008037]'
              } rounded-xl p-4 border-2 shadow-lg`}
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Driver Photo */}
                <div className={`w-16 h-16 ${
                  darkMode ? 'bg-[#00C853]' : 'bg-[#008037]'
                } text-white rounded-full flex items-center justify-center flex-shrink-0`}
                     style={{ fontSize: '24px' }}>
                  {driver.photo}
                </div>

                {/* Driver Info */}
                <div className="flex-1">
                  <h3 className={`${darkMode ? 'text-white' : 'text-[#000000]'}`} 
                      style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
                    {driver.name}
                  </h3>
                  
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className={`w-4 h-4 ${darkMode ? 'text-[#FFD966]' : 'text-[#FFD966]'} fill-current`} />
                      <span className={`${darkMode ? 'text-gray-300' : 'text-[#000000]/70'}`} 
                            style={{ fontSize: '14px' }}>
                        {driver.rating}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <MapPin className={`w-4 h-4 ${darkMode ? 'text-gray-300' : 'text-[#000000]/70'}`} />
                      <span className={`${darkMode ? 'text-gray-300' : 'text-[#000000]/70'}`} 
                            style={{ fontSize: '14px' }}>
                        {driver.distance} km
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-1">
                    <p className={`${darkMode ? 'text-gray-300' : 'text-[#000000]/70'}`} 
                       style={{ fontSize: '14px' }}>
                      {driver.vehicleType} • {driver.vehiclePlate}
                    </p>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-[#000000]/60'}`} 
                       style={{ fontSize: '12px' }}>
                      {driver.trips} trips completed
                    </p>
                  </div>
                </div>

                {/* Fare */}
                <div className={`${
                  darkMode ? 'bg-[#FFD966]' : 'bg-[#FFD966]'
                } px-3 py-2 rounded-lg text-center flex-shrink-0`}>
                  <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
                    Rs.{driver.offerPrice}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={() => handleReject(driver.id)}
                  variant="outline"
                  className={`flex-1 ${
                    darkMode 
                      ? 'border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white' 
                      : 'border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white'
                  } rounded-xl`}
                  style={{ minHeight: accessibilityMode ? '56px' : '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
                  aria-label={`Reject ${driver.name}'s offer`}
                >
                  <XIcon className="w-5 h-5 mr-2" />
                  Reject / مسترد
                </Button>
                
                <Button
                  onClick={() => handleAccept(driver)}
                  className={`flex-1 ${
                    darkMode ? 'bg-[#00C853]' : 'bg-[#008037]'
                  } hover:opacity-90 text-white rounded-xl`}
                  style={{ minHeight: accessibilityMode ? '56px' : '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
                  aria-label={`Accept ${driver.name}'s offer of ${driver.offerPrice} rupees`}
                >
                  <Check className="w-5 h-5 mr-2" />
                  Accept / قبول
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
