import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import type { VehicleType } from '../App';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Select Vehicle Type',
    back: 'Back',
    continue: 'Continue',
    estimatedFare: 'Estimated Fare',
  },
  ur: {
    title: 'گاڑی کی قسم منتخب کریں',
    back: 'واپس',
    continue: 'جاری رکھیں',
    estimatedFare: 'تخمینہ کرایہ',
  },
};

const vehicles: Array<{
  type: VehicleType;
  nameEn: string;
  nameUr: string;
  descEn: string;
  descUr: string;
  fare: number;
  emoji: string;
}> = [
  {
    type: 'motorbike',
    nameEn: 'Motorbike',
    nameUr: 'موٹر سائیکل',
    descEn: 'Fast and affordable',
    descUr: 'تیز اور سستا',
    fare: 150,
    emoji: '🏍️',
  },
  {
    type: 'rickshaw',
    nameEn: 'Rickshaw',
    nameUr: 'رکشہ',
    descEn: 'Best for short distances',
    descUr: 'چھوٹے فاصلے کے لیے بہترین',
    fare: 200,
    emoji: '🛺',
  },
  {
    type: 'mini',
    nameEn: 'Mini Car',
    nameUr: 'چھوٹی کار',
    descEn: 'Comfortable ride',
    descUr: 'آرام دہ سفر',
    fare: 300,
    emoji: '🚗',
  },
  {
    type: 'standard',
    nameEn: 'Standard Car',
    nameUr: 'معیاری کار',
    descEn: 'Spacious and reliable',
    descUr: 'کشادہ اور قابل اعتماد',
    fare: 400,
    emoji: '🚙',
  },
  {
    type: 'luxury',
    nameEn: 'Luxury Car',
    nameUr: 'لگژری کار',
    descEn: 'Premium experience',
    descUr: 'پریمیم تجربہ',
    fare: 600,
    emoji: '🚘',
  },
];

export function SelectVehicle() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
    setRideData,
  } = useAccessibility();

  const t = translations[language];
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);

  const handleVehicleSelect = (vehicle: typeof vehicles[0]) => {
    triggerHaptic('medium');
    setSelectedVehicle(vehicle.type);
    
    const message = language === 'en'
      ? `${vehicle.nameEn} selected. Estimated fare: ${vehicle.fare} rupees`
      : `${vehicle.nameUr} منتخب کیا گیا۔ تخمینہ کرایہ: ${vehicle.fare} روپے`;
    
    speak(message);
  };

  const handleContinue = () => {
    if (!selectedVehicle) return;
    
    triggerHaptic('heavy');
    
    const vehicle = vehicles.find(v => v.type === selectedVehicle);
    if (vehicle) {
      setRideData({ ...rideData, vehicleType: vehicle.type, fare: vehicle.fare });
    }
    
    speak(language === 'en' ? 'Proceeding to fare selection' : 'کرایہ کی منتخبی کی طرف بڑھ رہے ہیں');
    setScreen('fare');
  };

  const handleBack = () => {
    triggerHaptic('light');
    speak(language === 'en' ? 'Going back' : 'واپس جا رہے ہیں');
    setScreen('destination');
  };

  return (
    <div className="relative w-full h-full bg-[#f8f9fa] dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Compact Header */}
      <div className="gradient-green px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.15)] z-[50]">
        <div className="flex items-center gap-3">
          <Button
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-xl transition-all shadow-md backdrop-blur-sm"
            style={{ minWidth: '44px', minHeight: '44px' }}
            aria-label={t.back}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
          </Button>
          <h1 
            className="text-white flex-1 text-shadow" 
            style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
          >
            {t.title}
          </h1>
        </div>
      </div>

      {/* Read Aloud + Quick Actions */}
      <div className="absolute top-20 right-6 flex flex-col gap-3 z-[90]">
        <ReadAloudButton 
          message={language === 'en' 
            ? `Select your vehicle type. ${vehicles.length} options available.`
            : `اپنی گاڑی کی قسم منتخب کریں۔ ${vehicles.length} اختیارات دستیاب ہیں۔`
          }
        />
        <QuickActionsButton />
      </div>

      {/* Vehicle Cards - All visible without scrolling, compact */}
      <div className="flex-1 px-6 py-4 space-y-3 overflow-y-auto">
        {vehicles.map((vehicle) => {
          const isSelected = selectedVehicle === vehicle.type;
          
          return (
            <motion.button
              key={vehicle.type}
              onClick={() => handleVehicleSelect(vehicle)}
              className={`w-full bg-white dark:bg-gray-800 rounded-2xl p-4 flex items-center gap-4 transition-all border-2 ${
                isSelected 
                  ? 'border-[#00a651] dark:border-[#00D454] shadow-[0_8px_24px_rgba(0,166,81,0.25)]' 
                  : 'border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Vehicle Emoji Icon */}
              <div 
                className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected 
                    ? 'bg-[#00a651] dark:bg-[#00D454]' 
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                <span className="text-3xl">{vehicle.emoji}</span>
              </div>

              {/* Vehicle Info */}
              <div className="flex-1 text-left min-w-0">
                <h3 
                  className={`mb-1 transition-colors truncate ${
                    isSelected 
                      ? 'text-[#00a651] dark:text-[#00D454]' 
                      : 'text-gray-900 dark:text-white'
                  }`}
                  style={{ fontSize: accessibilityMode ? '17px' : '15px', fontWeight: 700 }}
                >
                  {language === 'en' ? vehicle.nameEn : vehicle.nameUr}
                </h3>
                <p 
                  className="text-gray-600 dark:text-gray-400 truncate" 
                  style={{ fontSize: accessibilityMode ? '13px' : '11px' }}
                >
                  {language === 'en' ? vehicle.descEn : vehicle.descUr}
                </p>
              </div>

              {/* Price - Highlighted Horizontally */}
              <div 
                className={`px-4 py-2 rounded-2xl flex items-center gap-1 ${
                  isSelected 
                    ? 'bg-[#00a651] text-white' 
                    : 'bg-[#e8f5e9] dark:bg-gray-700 text-[#00a651]'
                }`}
                style={{ 
                  boxShadow: isSelected ? '0 4px 12px rgba(0, 166, 81, 0.3)' : '0 2px 8px rgba(0, 166, 81, 0.15)'
                }}
              >
                <span style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 700 }}>
                  PKR
                </span>
                <span style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 700 }}>
                  {vehicle.fare}
                </span>
              </div>

              {/* Selection Indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 gradient-green rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Continue Button - Only show when vehicle selected */}
      {selectedVehicle && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white dark:bg-gray-800 px-6 py-5 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] rounded-t-[28px] z-[100]"
        >
          <Button
            onClick={handleContinue}
            className="w-full gradient-green text-white py-4 rounded-xl shadow-colored-green transition-all hover:scale-[1.02] active:scale-95"
            style={{ minHeight: '56px', fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 700 }}
          >
            {t.continue}
          </Button>
        </motion.div>
      )}
    </div>
  );
}