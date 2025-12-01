import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Package, CheckCircle2, Truck, Home as HomeIcon } from 'lucide-react';
import { Button } from './ui/button';
import MapComponent from './MapComponent';

interface ParcelTrackingScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  pickupLocation: { lat: number; lng: number; address: string } | null;
  dropoffLocation: { lat: number; lng: number; address: string } | null;
  onDeliveryComplete: () => void;
  onReturnHome: () => void;
}

export default function ParcelTrackingScreen({
  accessibilityMode,
  darkMode = false,
  pickupLocation,
  dropoffLocation,
  onDeliveryComplete,
  onReturnHome,
}: ParcelTrackingScreenProps) {
  const [trackingStage, setTrackingStage] = useState<'picked-up' | 'in-transit' | 'delivered'>('picked-up');
  const [progress, setProgress] = useState(33);
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    // Simulate parcel delivery stages
    const timer1 = setTimeout(() => {
      setTrackingStage('in-transit');
      setProgress(66);
      if (accessibilityMode) {
        alert('📳 Haptic: Parcel in transit');
        alert('🔊 Text-to-Speech: Your parcel is in transit');
      }
    }, 3000);

    const timer2 = setTimeout(() => {
      setTrackingStage('delivered');
      setProgress(100);
      if (accessibilityMode) {
        alert('📳 Haptic: Parcel delivered');
        alert('🔊 Text-to-Speech: Your parcel has been delivered');
      }
    }, 7000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [accessibilityMode]);

  const stages = [
    { 
      id: 'picked-up', 
      label: 'Picked Up', 
      urduLabel: 'اٹھایا گیا',
      icon: Package,
      color: '#008037'
    },
    { 
      id: 'in-transit', 
      label: 'In Transit', 
      urduLabel: 'راستے میں',
      icon: Truck,
      color: '#008037'
    },
    { 
      id: 'delivered', 
      label: 'Delivered', 
      urduLabel: 'پہنچایا گیا',
      icon: CheckCircle2,
      color: '#008037'
    },
  ];

  const getStageIndex = (stage: string) => {
    return stages.findIndex(s => s.id === stage);
  };

  const currentStageIndex = getStageIndex(trackingStage);

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="px-4 py-3 bg-[#008037] text-white">
        <h1 className="text-center" style={{ fontSize: '20px' }}>
          Parcel Tracking
          <br />
          <span style={{ fontSize: '18px' }}>پارسل ٹریکنگ</span>
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-4 bg-white border-b border-[#008037]/20">
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-[#008037] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Delivery progress"
          />
        </div>

        {/* Stage Indicators */}
        <div className="flex justify-between items-start">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isActive = index <= currentStageIndex;
            const isCurrent = index === currentStageIndex;
            
            return (
              <div 
                key={stage.id} 
                className="flex flex-col items-center flex-1"
              >
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                    isActive 
                      ? 'bg-[#008037] text-white scale-110' 
                      : 'bg-gray-200 text-gray-400'
                  } ${isCurrent ? 'ring-4 ring-[#FFD966]' : ''}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <p 
                  className={`text-center ${
                    isActive ? 'text-[#000000]' : 'text-[#000000]/50'
                  }`} 
                  style={{ fontSize: '12px' }}
                >
                  {stage.label}
                  <br />
                  {stage.urduLabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <MapComponent 
          center={pickupLocation || { lat: 24.8607, lng: 67.0011 }}
          showPin={true}
          showRoute={true}
          destinationMarker={dropoffLocation || undefined}
          zoomLevel={zoomLevel}
        />

        {/* Current Status Badge */}
        <div className="absolute top-4 left-4 right-4 bg-white/95 rounded-lg px-4 py-3 shadow-lg border-2 border-[#008037]">
          <p className="text-[#008037]" style={{ fontSize: '16px' }}>
            📦 Status: {stages[currentStageIndex].label}
          </p>
          <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>
            {stages[currentStageIndex].urduLabel}
          </p>
        </div>
      </div>

      {/* Driver/Rider Info */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-[#008037] rounded-full flex items-center justify-center text-white" style={{ fontSize: '24px' }}>
            H
          </div>
          <div className="flex-1">
            <p className="text-[#000000]" style={{ fontSize: '18px' }}>Hassan Ali</p>
            <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>
              Delivery Rider • ⭐ 4.9
            </p>
            <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>
              🏍️ BKA-5678
            </p>
          </div>
        </div>

        {/* Contact Buttons */}
        {trackingStage !== 'delivered' && (
          <div className="grid grid-cols-2 gap-3 mb-3">
            <Button
              onClick={() => alert('📞 Calling delivery rider Hassan...')}
              className="bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
              style={{ minHeight: '56px', fontSize: '16px' }}
              aria-label="Contact driver"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call / کال
            </Button>

            <Button
              onClick={() => alert('💬 Opening chat with Hassan...')}
              className="bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
              style={{ minHeight: '56px', fontSize: '16px' }}
              aria-label="Message driver"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat / چیٹ
            </Button>
          </div>
        )}

        {/* Delivery Details */}
        <div className="bg-[#E8F5E9] rounded-xl p-4 mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[#000000]/70" style={{ fontSize: '14px' }}>From:</span>
            <span className="text-[#000000] text-right flex-1 ml-2" style={{ fontSize: '14px' }}>
              {pickupLocation?.address || 'Pickup Location'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#000000]/70" style={{ fontSize: '14px' }}>To:</span>
            <span className="text-[#000000] text-right flex-1 ml-2" style={{ fontSize: '14px' }}>
              {dropoffLocation?.address || 'Delivery Location'}
            </span>
          </div>
        </div>

        {/* Action Button */}
        {trackingStage === 'delivered' ? (
          <Button
            onClick={onDeliveryComplete}
            className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
            style={{ minHeight: '56px', fontSize: '18px' }}
            aria-label="View delivery summary"
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            View Summary / خلاصہ دیک��یں
          </Button>
        ) : (
          <Button
            onClick={() => alert('💬 Opening support chat...')}
            variant="outline"
            className="w-full border-2 border-[#008037] text-[#008037] hover:bg-[#008037] hover:text-white rounded-xl"
            style={{ minHeight: '56px', fontSize: '16px' }}
            aria-label="Contact recipient"
          >
            Contact Recipient / وصول کنندہ سے رابطہ کریں
          </Button>
        )}
      </div>
    </div>
  );
}