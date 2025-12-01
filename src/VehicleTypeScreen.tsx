import { useState } from 'react';
import { ArrowLeft, Bike, Car, Wind, Snowflake, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import type { VehicleType } from '../App';

interface VehicleTypeScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onBack: () => void;
  onConfirm: (vehicleType: VehicleType) => void;
}

interface VehicleOption {
  type: VehicleType;
  name: string;
  urduName: string;
  icon: React.ReactNode;
  description: string;
  urduDescription: string;
  estimatedFare: string;
}

export default function VehicleTypeScreen({
  accessibilityMode,
  darkMode = false,
  onBack,
  onConfirm,
}: VehicleTypeScreenProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);

  const vehicleOptions: VehicleOption[] = [
    {
      type: 'bike',
      name: 'Motorbike',
      urduName: 'موٹر سائیکل',
      icon: <Bike className="w-10 h-10" />,
      description: 'Fast & affordable',
      urduDescription: 'تیز اور سستا',
      estimatedFare: 'Rs. 80-120',
    },
    {
      type: 'rickshaw',
      name: 'Rickshaw',
      urduName: 'رکشہ',
      icon: <div className="text-4xl">🛺</div>,
      description: 'Comfortable for 2-3 people',
      urduDescription: '2-3 افراد کے لیے آرام دہ',
      estimatedFare: 'Rs. 150-200',
    },
    {
      type: 'mini',
      name: 'Mini (Car without AC)',
      urduName: 'منی (کار بغیر AC)',
      icon: <Car className="w-10 h-10" />,
      description: 'Budget car option',
      urduDescription: 'بجٹ کار آپشن',
      estimatedFare: 'Rs. 200-280',
    },
    {
      type: 'standard',
      name: 'Standard (Car with AC)',
      urduName: 'معیاری (کار AC کے ساتھ)',
      icon: <div className="relative"><Car className="w-10 h-10" /><Snowflake className="w-4 h-4 absolute -top-1 -right-1 text-blue-500" /></div>,
      description: 'Comfortable AC car',
      urduDescription: 'آرام دہ AC کار',
      estimatedFare: 'Rs. 300-400',
    },
    {
      type: 'luxury',
      name: 'Luxury (Premium AC)',
      urduName: 'لگژری (پریمیم AC)',
      icon: <div className="relative"><Car className="w-10 h-10" /><Sparkles className="w-5 h-5 absolute -top-1 -right-1 text-yellow-500" /></div>,
      description: 'Premium comfort experience',
      urduDescription: 'پریمیم آرام کا تجربہ',
      estimatedFare: 'Rs. 500-700',
    },
  ];

  const handleSelect = (vehicle: VehicleOption) => {
    setSelectedVehicle(vehicle.type);
    if (accessibilityMode) {
      alert(`🔊 Text-to-Speech: ${vehicle.name} selected. ${vehicle.description}. Estimated fare ${vehicle.estimatedFare}`);
      alert('📳 Haptic: Vehicle type selected');
    }
  };

  const handleConfirm = () => {
    if (!selectedVehicle) {
      alert('⚠️ Please select a vehicle type');
      return;
    }
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Proceeding to fare negotiation');
      alert('📳 Haptic: Confirmed');
    }
    onConfirm(selectedVehicle);
  };

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 bg-white border-b-2 border-[#008037]">
        <button
          onClick={() => {
            if (accessibilityMode) {
              alert('🔊 Text-to-Speech: Going back');
            }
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
          Select Vehicle Type
          <br />
          <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>گاڑی کی قسم منتخب کریں</span>
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-4 overflow-y-auto">
        <div className="space-y-3">
          {vehicleOptions.map((vehicle) => (
            <button
              key={vehicle.type}
              onClick={() => handleSelect(vehicle)}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                selectedVehicle === vehicle.type
                  ? 'border-[#008037] bg-[#FFD966] shadow-lg scale-[1.02]'
                  : 'border-[#008037] bg-white hover:bg-[#E8F5E9]'
              }`}
              style={{ minHeight: accessibilityMode ? '110px' : '100px' }}
              aria-label={`Select ${vehicle.name}`}
              aria-pressed={selectedVehicle === vehicle.type}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`flex items-center justify-center w-16 h-16 rounded-full ${
                  selectedVehicle === vehicle.type ? 'bg-[#008037] text-white' : 'bg-[#E8F5E9] text-[#008037]'
                }`}>
                  {vehicle.icon}
                </div>

                {/* Details */}
                <div className="flex-1 text-left">
                  <p 
                    className="text-[#000000]" 
                    style={{ fontSize: accessibilityMode ? '20px' : '18px' }}
                  >
                    {vehicle.name}
                  </p>
                  <p 
                    className="text-[#000000]/80" 
                    style={{ fontSize: accessibilityMode ? '18px' : '16px' }}
                  >
                    {vehicle.urduName}
                  </p>
                  <p 
                    className="text-[#000000]/70" 
                    style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
                  >
                    {vehicle.description}
                  </p>
                  <p 
                    className={selectedVehicle === vehicle.type ? 'text-[#008037]' : 'text-[#000000]/90'} 
                    style={{ fontSize: accessibilityMode ? '18px' : '16px' }}
                  >
                    {vehicle.estimatedFare}
                  </p>
                </div>

                {/* Checkmark */}
                {selectedVehicle === vehicle.type && (
                  <div className="w-8 h-8 bg-[#008037] rounded-full flex items-center justify-center text-white">
                    ✓
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037]">
        <Button
          onClick={handleConfirm}
          disabled={!selectedVehicle}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Continue to fare negotiation"
        >
          Continue to Fare / کرایہ پر جائیں
        </Button>
      </div>
    </div>
  );
}
