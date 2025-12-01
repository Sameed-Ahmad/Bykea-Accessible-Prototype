import { useState } from 'react';
import { ArrowLeft, Phone, AlertTriangle, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { motion } from 'motion/react';

const translations = {
  en: {
    title: 'Emergency SOS',
    subtitle: 'ایمرجنسی ایس او ایس',
    police: 'Police',
    policeUrdu: 'پولیس',
    ambulance: 'Ambulance',
    ambulanceUrdu: 'ایمبولینس',
    womenHelpline: 'Women Helpline',
    womenHelplineUrdu: 'خواتین ہیلپ لائن',
    shareLocation: 'Share Location with Emergency Contact',
    shareLocationUrdu: 'ایمرجنسی رابطے کے ساتھ مقام شیئر کریں',
    backToRide: 'Go Back',
    backToRideUrdu: 'واپس جائیں',
    confirmCall: 'Confirm Emergency Call',
    confirmMessage: 'Are you sure you want to call',
    cancel: 'Cancel',
    cancelUrdu: 'منسوخ کریں',
    confirm: 'Call Now',
    confirmUrdu: 'ابھی کال کریں',
  },
  ur: {
    title: 'ایمرجنسی ایس او ایس',
    subtitle: 'Emergency SOS',
    police: 'پولیس',
    policeUrdu: 'Police',
    ambulance: 'ایمبولینس',
    ambulanceUrdu: 'Ambulance',
    womenHelpline: 'خواتین ہیلپ لائن',
    womenHelplineUrdu: 'Women Helpline',
    shareLocation: 'ایمرجنسی رابطے کے ساتھ مقام شیئر کریں',
    shareLocationUrdu: 'Share Location with Emergency Contact',
    backToRide: 'واپس جائیں',
    backToRideUrdu: 'Go Back',
    confirmCall: 'ایمرجنسی کال کی تصدیق کریں',
    confirmMessage: 'کیا آپ واقعی کال کرنا چاہتے ہیں',
    cancel: 'منسوخ کریں',
    cancelUrdu: 'Cancel',
    confirm: 'ابھی کال کریں',
    confirmUrdu: 'Call Now',
  },
};

export function SOSScreen() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    previousScreen,
  } = useAccessibility();

  const t = translations[language];
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedEmergency, setSelectedEmergency] = useState<{
    name: string;
    number: string;
    icon: string;
  } | null>(null);

  const emergencyServices = [
    {
      name: t.police,
      nameUrdu: t.policeUrdu,
      number: '15',
      icon: '🚨',
    },
    {
      name: t.ambulance,
      nameUrdu: t.ambulanceUrdu,
      number: '1122',
      icon: '🚑',
    },
    {
      name: t.womenHelpline,
      nameUrdu: t.womenHelplineUrdu,
      number: '1043',
      icon: '👩‍🦰',
    },
  ];

  const handleEmergencyClick = (service: typeof emergencyServices[0]) => {
    triggerHaptic('heavy');
    speak(
      language === 'en'
        ? `Opening ${service.name} emergency call`
        : `${service.nameUrdu} ایمرجنسی کال کھول رہے ہیں`
    );
    setSelectedEmergency({
      name: service.name,
      number: service.number,
      icon: service.icon,
    });
    setShowConfirmDialog(true);
  };

  const handleConfirmCall = () => {
    if (!selectedEmergency) return;

    triggerHaptic('heavy');
    speak(
      language === 'en'
        ? `Calling ${selectedEmergency.name} at ${selectedEmergency.number}`
        : `${selectedEmergency.number} پر ${selectedEmergency.name} کو کال کر رہے ہیں`
    );

    alert(
      `📞 Emergency Call Initiated\n\nCalling ${selectedEmergency.name}: ${selectedEmergency.number}\n\nYour location has been shared with emergency services.`
    );

    setShowConfirmDialog(false);
    setSelectedEmergency(null);
  };

  const handleShareLocation = () => {
    triggerHaptic('medium');
    speak(
      language === 'en'
        ? 'Sharing your location with emergency contacts'
        : 'آپ کا مقام ایمرجنسی رابطوں کے ساتھ شیئر کیا جا رہا ہے'
    );

    alert(
      '📍 Location Shared\n\nYour current location has been sent to your emergency contacts via SMS.\n\nLocation: Karachi, Pakistan (24.8607, 67.0011)'
    );
  };

  const handleBack = () => {
    triggerHaptic('light');
    const targetScreen = previousScreen || 'active';
    speak(language === 'en' ? 'Going back' : 'واپس جا رہے ہیں');
    setScreen(targetScreen);
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#ffe5e5] to-[#ffd5d5] dark:bg-gray-900 flex flex-col">
      {/* Premium Emergency Header with Gradient */}
      <div className="relative gradient-red px-6 py-6 shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-2xl transition-all shadow-lg backdrop-blur-sm"
            style={{ minWidth: '56px', minHeight: '56px' }}
            aria-label="Go back"
          >
            <ArrowLeft className="w-7 h-7" strokeWidth={2.5} />
          </button>
          <div className="flex-1">
            <h1
              className="text-white text-shadow"
              style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700 }}
            >
              {t.title}
            </h1>
            <p
              className="text-white/90"
              style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 600 }}
            >
              {t.subtitle}
            </p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse" style={{ animation: 'pulse-glow 2s infinite' }}>
            <AlertTriangle className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* Premium Emergency Services */}
      <div className="flex-1 px-8 py-8 space-y-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {emergencyServices.map((service, index) => (
            <motion.button
              key={service.number}
              onClick={() => handleEmergencyClick(service)}
              className="w-full gradient-card rounded-[24px] p-8 border-4 border-[#ef5350] hover:border-[#d32f2f] transition-all"
              style={{ 
                minHeight: '140px',
                boxShadow: '0 8px 24px rgba(239, 83, 80, 0.3), 0 2px 8px rgba(0, 0, 0, 0.08)'
              }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 12px 32px rgba(239, 83, 80, 0.4), 0 4px 12px rgba(0, 0, 0, 0.1)'
              }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Call ${service.name} at ${service.number}`}
            >
              <div className="flex items-center gap-5">
                <div
                  className="w-24 h-24 gradient-red rounded-full flex items-center justify-center flex-shrink-0 shadow-colored-red"
                  style={{ 
                    fontSize: '48px',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(239, 83, 80, 0.4)',
                    animation: 'pulse-glow 2s infinite'
                  }}
                >
                  {service.icon}
                </div>
                <div className="flex-1 text-left">
                  <p
                    className="text-gray-900 dark:text-white"
                    style={{ fontSize: accessibilityMode ? '24px' : '22px', fontWeight: 700 }}
                  >
                    {service.name}
                  </p>
                  <p
                    className="text-gray-600 dark:text-gray-300 mt-1"
                    style={{ fontSize: accessibilityMode ? '20px' : '18px' }}
                  >
                    {service.nameUrdu}
                  </p>
                  <div className="flex items-center gap-3 mt-3 px-4 py-2 bg-[#ef5350]/10 rounded-xl">
                    <Phone className="w-6 h-6 text-[#ef5350]" strokeWidth={2.5} />
                    <p
                      className="text-[#ef5350]"
                      style={{ fontSize: accessibilityMode ? '24px' : '22px', fontWeight: 700 }}
                    >
                      {service.number}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Premium Share Location Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Button
            onClick={handleShareLocation}
            className="w-full bg-[#ffc107] hover:bg-[#ffca28] text-black rounded-[24px] flex items-center justify-center gap-4 border-4 border-[#00a651] shadow-[0_8px_24px_rgba(255,193,7,0.3)]"
            style={{
              minHeight: accessibilityMode ? '88px' : '80px',
              fontSize: accessibilityMode ? '20px' : '18px',
              fontWeight: 700,
            }}
            aria-label={t.shareLocation}
          >
            <Share2 className="w-7 h-7" strokeWidth={2.5} />
            <div className="text-left">
              <p>{t.shareLocation}</p>
              <p style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}>
                {t.shareLocationUrdu}
              </p>
            </div>
          </Button>
        </motion.div>
      </div>

      {/* Premium Back Button */}
      <div className="bg-white dark:bg-gray-800 px-8 py-6 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] border-t-4 border-[#ef5350]">
        <Button
          onClick={handleBack}
          className="w-full gradient-green text-white rounded-2xl shadow-colored-green"
          style={{
            minHeight: accessibilityMode ? '72px' : '64px',
            fontSize: accessibilityMode ? '20px' : '18px',
            fontWeight: 700,
          }}
          aria-label={t.backToRide}
        >
          <ArrowLeft className="w-7 h-7 mr-3" strokeWidth={2.5} />
          <div>
            <p>{t.backToRide}</p>
            <p style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}>
              {t.backToRideUrdu}
            </p>
          </div>
        </Button>
      </div>

      {/* Premium Confirmation Dialog with Dramatic Backdrop */}
      {showConfirmDialog && selectedEmergency && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center px-8 z-50"
          style={{ 
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(12px)'
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="gradient-card rounded-[28px] p-10 w-full max-w-sm border-4 border-[#ef5350]"
            style={{ boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)' }}
          >
            <div className="flex flex-col items-center mb-8">
              <div
                className="w-28 h-28 gradient-red rounded-full flex items-center justify-center mb-6 shadow-colored-red"
                style={{ 
                  fontSize: '56px',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 12px 32px rgba(239, 83, 80, 0.5)',
                  animation: 'pulse-glow 2s infinite'
                }}
              >
                {selectedEmergency.icon}
              </div>
              <h2
                className="text-gray-900 dark:text-white text-center text-shadow"
                style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700 }}
              >
                {t.confirmCall}
              </h2>
              <p
                className="text-gray-600 dark:text-gray-300 mt-4 text-center"
                style={{ fontSize: accessibilityMode ? '20px' : '18px' }}
              >
                {t.confirmMessage} {selectedEmergency.name}?
              </p>
              <div className="mt-5 px-6 py-3 bg-[#ef5350]/20 rounded-2xl">
                <p
                  className="text-[#ef5350]"
                  style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700 }}
                >
                  📞 {selectedEmergency.number}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setShowConfirmDialog(false);
                  setSelectedEmergency(null);
                  speak(language === 'en' ? 'Cancelled' : 'منسوخ');
                }}
                variant="outline"
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-2xl border-2 border-gray-300 dark:border-gray-600"
                style={{
                  minHeight: '64px',
                  fontSize: accessibilityMode ? '18px' : '16px',
                  fontWeight: 600,
                }}
              >
                {t.cancel}
                <br />
                {t.cancelUrdu}
              </Button>
              <Button
                onClick={handleConfirmCall}
                className="flex-1 gradient-red text-white rounded-2xl shadow-colored-red"
                style={{
                  minHeight: '64px',
                  fontSize: accessibilityMode ? '18px' : '16px',
                  fontWeight: 700,
                }}
              >
                {t.confirm}
                <br />
                {t.confirmUrdu}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
