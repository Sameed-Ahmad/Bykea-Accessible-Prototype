import { useState, useEffect } from 'react';
import { Phone, MessageCircle, AlertCircle, Volume2, Mic, Navigation, Share2, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { GoogleMapComponent } from './GoogleMapComponent';

interface ActiveRideScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  pickupLocation: { lat: number; lng: number; address: string } | null;
  dropoffLocation: { lat: number; lng: number; address: string } | null;
  driver?: any;
  onRideComplete: () => void;
}

export default function ActiveRideScreen({
  accessibilityMode,
  darkMode = false,
  pickupLocation,
  dropoffLocation,
  driver,
  onRideComplete,
}: ActiveRideScreenProps) {
  const [showChat, setShowChat] = useState(false);
  const [showEmergencyMenu, setShowEmergencyMenu] = useState(false);
  const [eta, setEta] = useState(15);
  const [rideStatus, setRideStatus] = useState<'arriving' | 'in-progress'>('arriving');
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    // Simulate ride progress
    const statusTimer = setTimeout(() => {
      setRideStatus('in-progress');
      if (accessibilityMode) {
        alert('📳 Haptic: Ride started');
        alert('🔊 Text-to-Speech: Your ride has started');
      }
    }, 3000);

    const completeTimer = setTimeout(() => {
      if (accessibilityMode) {
        alert('📳 Haptic: Arriving at destination');
        alert('🔊 Text-to-Speech: You are arriving at your destination');
      }
      onRideComplete();
    }, 10000);

    // ETA countdown
    const etaInterval = setInterval(() => {
      setEta(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearTimeout(statusTimer);
      clearTimeout(completeTimer);
      clearInterval(etaInterval);
    };
  }, [onRideComplete, accessibilityMode]);

  const handleShareRide = () => {
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Share ride link via WhatsApp or SMS');
    }
    alert('📲 Sharing ride tracking link...\nWhatsApp: Track ride - Ali Khan (BKA-1234)\nLink: https://bykea.com/track/ABC123');
  };

  const handleEmergency = (type: string) => {
    if (accessibilityMode) {
      alert(`🔊 Text-to-Speech: Calling ${type}`);
      alert('📳 Haptic: Emergency call initiated');
    }
    alert(`📞 Calling ${type}...`);
    setShowEmergencyMenu(false);
  };

  const quickMessages = [
    "I'm waiting here / میں یہاں انتظار کر رہا ہوں",
    "Please come to main gate / براہ کرم مین گیٹ پر آئیں",
    "I'll be there in 2 minutes / میں 2 منٹ میں آؤں گا",
    "Thank you / شکریہ",
  ];

  return (
    <div className="h-full flex flex-col bg-[#E8F5E9]">
      {/* Header */}
      <div className="px-4 py-3 bg-[#008037] text-white">
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
              {rideStatus === 'arriving' ? '🚴 Driver Arriving' : '🚴 Ride in Progress'}
            </p>
            <p style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
              {rideStatus === 'arriving' ? 'ڈرائیور آ رہا ہے' : 'سواری جاری ہے'}
            </p>
          </div>
          <div className="text-right">
            <p style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>ETA: {eta} min</p>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <GoogleMapComponent 
          center={pickupLocation || { lat: 24.8607, lng: 67.0011 }}
          showPin={true}
          showRoute={true}
          destinationMarker={dropoffLocation || undefined}
          onZoomIn={() => setZoomLevel(prev => Math.min(prev + 0.2, 2))}
          onZoomOut={() => setZoomLevel(prev => Math.max(prev - 0.2, 0.5))}
          zoomLevel={zoomLevel}
        />

        {/* Current Location Indicator */}
        <div className="absolute top-4 left-4 bg-white/95 rounded-lg px-3 py-2 shadow-lg border border-[#008037]/30 flex items-center gap-2">
          <Navigation className="w-4 h-4 text-[#008037]" />
          <p className="text-[#000000]" style={{ fontSize: '14px' }}>
            Following route
          </p>
        </div>
      </div>

      {/* Driver Info Card */}
      <div className="px-4 py-4 bg-white border-t-2 border-[#008037]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-[#008037] rounded-full flex items-center justify-center text-white" style={{ fontSize: '24px' }}>
            A
          </div>
          <div className="flex-1">
            <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              Ali Khan
            </p>
            <p className="text-[#000000]/70" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
              ⭐ 4.8 • 🏍️ BKA-1234
            </p>
            <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>
              {rideStatus === 'arriving' ? '2 min away' : 'On the way to destination'}
            </p>
          </div>
          <button
            className="p-2 rounded-lg hover:bg-[#E8F5E9]"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Text to speech for driver info"
            onClick={() => {
              if (accessibilityMode) {
                alert('🔊 Text-to-Speech: Driver Ali Khan, rating 4.8 stars, bike number BKA-1234, 2 minutes away');
              }
            }}
          >
            <Volume2 className="w-6 h-6 text-[#008037]" />
          </button>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <Button
            onClick={() => {
              if (accessibilityMode) alert('🔊 Text-to-Speech: Calling driver Ali');
              alert('📞 Calling driver Ali...');
            }}
            className="bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
            style={{ minHeight: '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
            aria-label="Call driver"
          >
            <Phone className="w-5 h-5 mr-1" />
            Call
          </Button>

          <Button
            onClick={() => {
              if (accessibilityMode) alert('🔊 Text-to-Speech: Opening chat');
              setShowChat(!showChat);
            }}
            className="bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
            style={{ minHeight: '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
            aria-label="Message driver"
          >
            <MessageCircle className="w-5 h-5 mr-1" />
            Chat
          </Button>

          <Button
            onClick={handleShareRide}
            variant="outline"
            className="border-2 border-[#008037] text-[#008037] hover:bg-[#008037] hover:text-white rounded-xl"
            style={{ minHeight: '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
            aria-label="Share ride"
          >
            <Share2 className="w-5 h-5 mr-1" />
            Share
          </Button>

          <Button
            onClick={() => {
              if (accessibilityMode) alert('🔊 Text-to-Speech: Opening emergency options');
              setShowEmergencyMenu(true);
            }}
            variant="outline"
            className="border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white rounded-xl"
            style={{ minHeight: '52px', fontSize: accessibilityMode ? '18px' : '16px' }}
            aria-label="Emergency"
          >
            <Shield className="w-5 h-5 mr-1" />
            Safety
          </Button>
        </div>

        {/* Voice Command Button */}
        <Button
          onClick={() => {
            if (accessibilityMode) {
              alert('🔊 Text-to-Speech: Voice command activated. Say your message.');
            }
            alert('🎤 Voice command activated');
          }}
          variant="outline"
          className="w-full border-2 border-[#FFD966] bg-[#FFD966] hover:bg-[#FFD966]/80 text-[#000000] rounded-xl"
          style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
          aria-label="Voice command"
        >
          <Mic className="w-5 h-5 mr-2" />
          Voice Command / صوتی حکم
        </Button>
      </div>

      {/* SOS Button - Always Visible */}
      <button
        className="absolute bottom-44 right-4 bg-[#E53935] text-white rounded-full shadow-2xl hover:bg-[#d32f2f] transition-all flex flex-col items-center justify-center"
        style={{ width: '64px', height: '64px' }}
        aria-label="Emergency SOS"
        onClick={() => {
          if (accessibilityMode) {
            alert('🔊 Text-to-Speech: Emergency SOS activated');
            alert('📳 Haptic: Emergency alert');
          }
          alert('🚨 SOS Alert sent to emergency contacts');
        }}
      >
        <AlertCircle className="w-8 h-8" />
        <p style={{ fontSize: '10px' }}>SOS</p>
      </button>

      {/* Emergency Menu */}
      {showEmergencyMenu && (
        <div className="absolute inset-0 bg-black/60 flex items-end justify-center">
          <div className="bg-white rounded-t-3xl p-6 w-full shadow-2xl border-t-4 border-[#E53935]">
            <h2 className="text-[#000000] mb-4 text-center" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              🚨 Emergency Options
              <br />
              <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>ایمرجنسی اختیارات</span>
            </h2>
            
            <div className="space-y-3 mb-4">
              <Button
                onClick={() => handleEmergency('Police 15')}
                className="w-full bg-[#E53935] hover:bg-[#d32f2f] text-white rounded-xl"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
              >
                🚔 Call Police / پولیس کو کال کریں (15)
              </Button>

              <Button
                onClick={() => handleEmergency('Ambulance 1122')}
                className="w-full bg-[#E53935] hover:bg-[#d32f2f] text-white rounded-xl"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
              >
                🚑 Call Ambulance / ایمبولینس کال (1122)
              </Button>

              <Button
                onClick={() => handleEmergency('Female Safety Helpline')}
                className="w-full bg-[#E53935] hover:bg-[#d32f2f] text-white rounded-xl"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
              >
                👩 Female Safety / خواتین کی حفاظت
              </Button>
            </div>

            <Button
              onClick={() => setShowEmergencyMenu(false)}
              variant="outline"
              className="w-full border-2 border-[#008037] text-[#008037] rounded-xl"
              style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
            >
              Cancel / منسوخ کریں
            </Button>
          </div>
        </div>
      )}

      {/* Chat Panel */}
      {showChat && (
        <div className="absolute inset-0 bg-white flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-4 py-4 bg-[#008037] text-white border-b-2 border-[#006b2e]">
            <h2 style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
              Chat with Ali / علی سے چیٹ
            </h2>
            <button
              onClick={() => setShowChat(false)}
              className="p-2 rounded-lg hover:bg-[#006b2e]"
              style={{ minWidth: '48px', minHeight: '48px' }}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 px-4 py-4 overflow-y-auto bg-[#E8F5E9]">
            <div className="bg-white rounded-lg px-4 py-3 mb-3 shadow">
              <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>Driver</p>
              <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
                On my way! I'll be there in 2 minutes.
              </p>
            </div>
          </div>

          {/* Quick Messages */}
          <div className="px-4 py-3 bg-white border-t-2 border-[#008037]">
            <p className="text-[#000000] mb-2" style={{ fontSize: '14px' }}>
              Quick Messages / فوری پیغامات
            </p>
            <div className="grid grid-cols-1 gap-2 mb-3">
              {quickMessages.map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (accessibilityMode) {
                      alert(`🔊 Text-to-Speech: Message sent - ${msg.split(' / ')[0]}`);
                      alert('📳 Haptic: Message sent');
                    }
                    alert(`Message sent: ${msg.split(' / ')[0]}`);
                  }}
                  className="px-3 py-2 bg-[#E8F5E9] hover:bg-[#008037] hover:text-white rounded-lg text-left transition-colors"
                  style={{ fontSize: accessibilityMode ? '16px' : '14px', minHeight: '44px' }}
                >
                  {msg}
                </button>
              ))}
            </div>

            {/* Custom Message Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type message..."
                className="flex-1 px-3 py-2 border-2 border-[#008037] rounded-lg"
                style={{ fontSize: '16px', minHeight: '48px' }}
                aria-label="Type custom message"
              />
              <button
                className="p-3 bg-[#FFD966] rounded-lg"
                style={{ minWidth: '48px', minHeight: '48px' }}
                aria-label="Voice message"
                onClick={() => {
                  if (accessibilityMode) alert('🔊 Text-to-Speech: Recording voice message');
                  alert('🎤 Recording voice message...');
                }}
              >
                <Mic className="w-5 h-5 text-[#000000]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}