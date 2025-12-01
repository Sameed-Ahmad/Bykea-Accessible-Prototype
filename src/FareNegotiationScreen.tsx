import { useState, useEffect } from 'react';
import { ArrowLeft, DollarSign, Star, MapPin, User } from 'lucide-react';
import { Button } from './ui/button';
import type { DriverBid } from '../App';

interface FareNegotiationScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onBack: () => void;
  onConfirm: (bids: DriverBid[]) => void;
}

export default function FareNegotiationScreen({
  accessibilityMode,
  darkMode = false,
  onBack,
  onConfirm,
}: FareNegotiationScreenProps) {
  const [myFareOffer, setMyFareOffer] = useState(200);
  const [driverBids, setDriverBids] = useState<DriverBid[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'distance' | 'price'>('price');

  useEffect(() => {
    // Simulate driver bids coming in
    const timer = setTimeout(() => {
      const mockBids: DriverBid[] = [
        {
          id: '1',
          name: 'Ali Khan',
          rating: 4.9,
          distance: 1.2,
          vehicleType: 'Motorbike',
          vehiclePlate: 'BKA-1234',
          offerPrice: 180,
          avatar: 'A',
        },
        {
          id: '2',
          name: 'Hassan Ahmed',
          rating: 4.7,
          distance: 2.5,
          vehicleType: 'Motorbike',
          vehiclePlate: 'BKA-5678',
          offerPrice: 190,
          avatar: 'H',
        },
        {
          id: '3',
          name: 'Usman Malik',
          rating: 4.8,
          distance: 0.8,
          vehicleType: 'Motorbike',
          vehiclePlate: 'BKA-9012',
          offerPrice: 170,
          avatar: 'U',
        },
        {
          id: '4',
          name: 'Bilal Sheikh',
          rating: 5.0,
          distance: 1.5,
          vehicleType: 'Motorbike',
          vehiclePlate: 'BKA-3456',
          offerPrice: 200,
          avatar: 'B',
        },
      ];
      setDriverBids(mockBids);
      if (accessibilityMode) {
        alert('🔊 Text-to-Speech: 4 drivers have responded with offers');
        alert('📳 Haptic: New driver bids received');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [accessibilityMode]);

  const handleFareChange = (value: number) => {
    setMyFareOffer(value);
    if (accessibilityMode) {
      alert(`🔊 Text-to-Speech: Fare set to ${value} rupees`);
    }
  };

  const sortedBids = [...driverBids].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'distance') return a.distance - b.distance;
    return a.offerPrice - b.offerPrice;
  });

  const handleSelectDriver = (driver: DriverBid) => {
    setSelectedDriver(driver.id);
    if (accessibilityMode) {
      alert(`🔊 Text-to-Speech: Driver ${driver.name} selected. Rating ${driver.rating} stars. ${driver.distance} kilometers away. Offered fare ${driver.offerPrice} rupees.`);
      alert('📳 Haptic: Driver selected');
    }
  };

  const handleConfirm = () => {
    if (!selectedDriver) {
      alert('⚠️ Please select a driver');
      return;
    }
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Confirming driver selection');
      alert('📳 Haptic: Confirmed');
    }
    onConfirm(driverBids);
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
        <h1 
          className="flex-1 text-[#000000]" 
          style={{ fontSize: accessibilityMode ? '22px' : '20px' }}
        >
          Set Fare & Choose Driver
          <br />
          <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>کرایہ سیٹ کریں اور ڈرائیور منتخب کریں</span>
        </h1>
      </div>

      {/* Fare Offer Section */}
      <div className="px-4 py-4 bg-white border-b border-[#008037]/20">
        <label 
          className="flex items-center gap-2 text-[#000000] mb-3" 
          style={{ fontSize: accessibilityMode ? '20px' : '18px' }}
        >
          <DollarSign className="w-5 h-5 text-[#008037]" />
          Your Fare Offer / آپ کی کرایہ کی پیشکش
        </label>
        
        {/* Fare Slider */}
        <input
          type="range"
          min="100"
          max="500"
          step="10"
          value={myFareOffer}
          onChange={(e) => handleFareChange(Number(e.target.value))}
          className="w-full h-3 bg-[#E8F5E9] rounded-lg appearance-none cursor-pointer accent-[#008037]"
          style={{ minHeight: accessibilityMode ? '56px' : '48px' }}
          aria-label="Set your fare offer"
        />
        
        <div className="flex justify-between items-center mt-3">
          <span className="text-[#000000]/70" style={{ fontSize: '14px' }}>Rs. 100</span>
          <div 
            className="px-4 py-2 bg-[#008037] text-white rounded-xl" 
            style={{ fontSize: accessibilityMode ? '24px' : '20px' }}
          >
            Rs. {myFareOffer}
          </div>
          <span className="text-[#000000]/70" style={{ fontSize: '14px' }}>Rs. 500</span>
        </div>
      </div>

      {/* Sort Options */}
      <div className="px-4 py-3 bg-white border-b border-[#008037]/20">
        <div className="flex gap-2 overflow-x-auto">
          {[
            { value: 'price', label: 'Best Price / بہترین قیمت' },
            { value: 'rating', label: 'Highest Rating / اعلیٰ درجہ' },
            { value: 'distance', label: 'Nearest / قریب ترین' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setSortBy(option.value as typeof sortBy);
                if (accessibilityMode) {
                  alert(`🔊 Text-to-Speech: Sorting by ${option.label.split(' / ')[0]}`);
                }
              }}
              className={`px-3 py-2 rounded-lg whitespace-nowrap transition-all ${
                sortBy === option.value
                  ? 'bg-[#008037] text-white'
                  : 'bg-[#E8F5E9] text-[#000000] hover:bg-[#008037]/20'
              }`}
              style={{ fontSize: accessibilityMode ? '16px' : '14px', minHeight: '44px' }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Driver Bids List */}
      <div className="flex-1 px-4 py-4 overflow-y-auto">
        {driverBids.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-20 h-20 bg-[#008037]/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
              <User className="w-10 h-10 text-[#008037]" />
            </div>
            <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
              Waiting for driver bids...
              <br />
              <span style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>ڈرائیوروں کی پیشکشوں کا انتظار...</span>
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedBids.map((driver) => (
              <button
                key={driver.id}
                onClick={() => handleSelectDriver(driver)}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  selectedDriver === driver.id
                    ? 'border-[#008037] bg-[#FFD966] shadow-lg scale-[1.02]'
                    : 'border-[#008037] bg-white hover:bg-[#E8F5E9]'
                }`}
                style={{ minHeight: accessibilityMode ? '120px' : '110px' }}
                aria-label={`Select driver ${driver.name}`}
                aria-pressed={selectedDriver === driver.id}
              >
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      selectedDriver === driver.id ? 'bg-[#008037] text-white' : 'bg-[#008037] text-white'
                    }`}
                    style={{ fontSize: '24px' }}
                  >
                    {driver.avatar}
                  </div>

                  {/* Driver Info */}
                  <div className="flex-1 text-left">
                    <p 
                      className="text-[#000000]" 
                      style={{ fontSize: accessibilityMode ? '20px' : '18px' }}
                    >
                      {driver.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-4 h-4 fill-[#FFD966] text-[#FFD966]" />
                      <span 
                        className="text-[#000000]" 
                        style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
                      >
                        {driver.rating}
                      </span>
                      <MapPin className="w-4 h-4 text-[#008037] ml-2" />
                      <span 
                        className="text-[#000000]" 
                        style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
                      >
                        {driver.distance} km
                      </span>
                    </div>
                    <p 
                      className="text-[#000000]/70 mt-1" 
                      style={{ fontSize: accessibilityMode ? '14px' : '12px' }}
                    >
                      {driver.vehicleType} • {driver.vehiclePlate}
                    </p>
                  </div>

                  {/* Offer Price */}
                  <div className="text-right">
                    <p 
                      className={selectedDriver === driver.id ? 'text-[#008037]' : 'text-[#000000]'} 
                      style={{ fontSize: accessibilityMode ? '22px' : '20px' }}
                    >
                      Rs. {driver.offerPrice}
                    </p>
                    {selectedDriver === driver.id && (
                      <div className="w-6 h-6 bg-[#008037] rounded-full flex items-center justify-center text-white mt-1 ml-auto">
                        ✓
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Confirm Button */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037]">
        <Button
          onClick={handleConfirm}
          disabled={!selectedDriver}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Confirm driver selection"
        >
          Confirm Driver / ڈرائیور کی تصدیق کریں
        </Button>
      </div>
    </div>
  );
}
