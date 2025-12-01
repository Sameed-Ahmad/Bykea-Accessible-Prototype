import { useState, useEffect } from 'react';
import { Bike, X } from 'lucide-react';
import { Button } from './ui/button';

interface DriverSearchScreenProps {
  accessibilityMode: boolean;
  onDriverFound: () => void;
  onCancel: () => void;
}

export default function DriverSearchScreen({
  accessibilityMode,
  onDriverFound,
  onCancel,
}: DriverSearchScreenProps) {
  const [searchStage, setSearchStage] = useState<'searching' | 'found' | 'on-the-way'>('searching');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate driver search stages
    const timer1 = setTimeout(() => {
      setSearchStage('found');
      alert('🔊 Audio: Driver found! Ali is accepting your request.');
      setProgress(50);
    }, 2000);

    const timer2 = setTimeout(() => {
      setSearchStage('on-the-way');
      alert('🔊 Audio: Your driver Ali is 2 minutes away.');
      setProgress(100);
    }, 4000);

    const timer3 = setTimeout(() => {
      onDriverFound();
    }, 6000);

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearInterval(progressInterval);
    };
  }, [onDriverFound]);

  const handleCancelConfirm = () => {
    alert('🔊 Audio: Ride cancelled');
    onCancel();
  };

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b-2 border-[#008037]">
        <h1 className="text-center text-[#000000]" style={{ fontSize: '20px' }}>
          Finding Your Ride
          <br />
          <span style={{ fontSize: '18px' }}>آپ کی سواری تلاش کی جا رہی ہے</span>
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-4 bg-white border-b border-[#008037]/20">
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#008037] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Search progress"
          />
        </div>
        
        {/* Stage Indicators */}
        <div className="flex justify-between mt-4">
          <div className={`flex flex-col items-center ${searchStage === 'searching' ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`w-3 h-3 rounded-full ${searchStage === 'searching' ? 'bg-[#008037]' : 'bg-gray-300'}`} />
            <span className="text-[#000000] mt-1" style={{ fontSize: '12px' }}>Searching</span>
          </div>
          <div className={`flex flex-col items-center ${searchStage === 'found' ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`w-3 h-3 rounded-full ${searchStage === 'found' || searchStage === 'on-the-way' ? 'bg-[#008037]' : 'bg-gray-300'}`} />
            <span className="text-[#000000] mt-1" style={{ fontSize: '12px' }}>Driver Found</span>
          </div>
          <div className={`flex flex-col items-center ${searchStage === 'on-the-way' ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`w-3 h-3 rounded-full ${searchStage === 'on-the-way' ? 'bg-[#008037]' : 'bg-gray-300'}`} />
            <span className="text-[#000000] mt-1" style={{ fontSize: '12px' }}>On the Way</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Animated Bike Icon */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-[#008037]/20 rounded-full animate-ping" style={{ width: '120px', height: '120px' }} />
          <div className="relative bg-[#008037] text-white rounded-full flex items-center justify-center shadow-2xl" style={{ width: '120px', height: '120px' }}>
            <Bike className="w-16 h-16" strokeWidth={2} />
          </div>
        </div>

        {/* Status Text */}
        <div className="text-center mb-6">
          {searchStage === 'searching' && (
            <p className="text-[#000000]" style={{ fontSize: '22px' }}>
              Searching for nearby drivers...
              <br />
              <span style={{ fontSize: '18px' }}>قریبی ڈرائیور تلاش کیے جا رہے ہیں...</span>
            </p>
          )}
          
          {searchStage === 'found' && (
            <div>
              <p className="text-[#008037]" style={{ fontSize: '24px' }}>✓ Driver Found!</p>
              <p className="text-[#000000] mt-2" style={{ fontSize: '20px' }}>
                Ali is accepting your request
                <br />
                <span style={{ fontSize: '18px' }}>علی آپ کی درخواست قبول کر رہے ہیں</span>
              </p>
            </div>
          )}
          
          {searchStage === 'on-the-way' && (
            <div>
              <p className="text-[#008037]" style={{ fontSize: '24px' }}>✓ Driver On the Way!</p>
              <p className="text-[#000000] mt-2" style={{ fontSize: '20px' }}>
                Ali is 2 minutes away
                <br />
                <span style={{ fontSize: '18px' }}>علی 2 منٹ کی دوری پر ہیں</span>
              </p>
            </div>
          )}
        </div>

        {/* Driver Info (when found) */}
        {(searchStage === 'found' || searchStage === 'on-the-way') && (
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#008037] w-full max-w-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#008037] rounded-full flex items-center justify-center text-white" style={{ fontSize: '24px' }}>
                A
              </div>
              <div className="flex-1">
                <p className="text-[#000000]" style={{ fontSize: '18px' }}>Ali Khan</p>
                <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>⭐ 4.8 Rating</p>
                <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>🏍️ BKA-1234</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cancel Button */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037]">
        <Button
          onClick={() => setShowCancelDialog(true)}
          variant="outline"
          className="w-full border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white rounded-xl"
          style={{ minHeight: '56px', fontSize: '18px' }}
          aria-label="Cancel ride"
        >
          <X className="w-5 h-5 mr-2" />
          Cancel Ride / سواری منسوخ کریں
        </Button>
      </div>

      {/* Cancel Confirmation Dialog */}
      {showCancelDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl border-2 border-[#E53935]">
            <h2 className="text-[#000000] mb-3" style={{ fontSize: '20px' }}>
              Cancel Ride?
              <br />
              <span style={{ fontSize: '18px' }}>سواری منسوخ کریں؟</span>
            </h2>
            <p className="text-[#000000]/70 mb-6" style={{ fontSize: '16px' }}>
              Are you sure you want to cancel this ride request?
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowCancelDialog(false)}
                variant="outline"
                className="flex-1 border-2 border-[#008037] text-[#008037] rounded-xl"
                style={{ minHeight: '48px', fontSize: '16px' }}
              >
                No / نہیں
              </Button>
              <Button
                onClick={handleCancelConfirm}
                className="flex-1 bg-[#E53935] hover:bg-[#d32f2f] text-white rounded-xl"
                style={{ minHeight: '48px', fontSize: '16px' }}
              >
                Yes, Cancel / ہاں
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
