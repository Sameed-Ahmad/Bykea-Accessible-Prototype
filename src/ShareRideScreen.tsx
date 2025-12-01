import { useState } from 'react';
import { ArrowLeft, Copy, MessageCircle, Mail, Share2, Check, Phone, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from './ui/button';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { motion } from 'motion/react';
import { GoogleMapsComponent } from './GoogleMapsComponent';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Share Ride',
    subtitle: 'سواری شیئر کریں',
    sharingWith: 'You are sharing your ride with',
    sharingWithUrdu: 'آپ اپنی سواری شیئر کر رہے ہیں',
    copyLink: 'Copy Link',
    copyLinkUrdu: 'لنک کاپی کریں',
    shareWhatsApp: 'Share via WhatsApp',
    shareWhatsAppUrdu: 'واٹس ایپ کے ذریعے شیئر کریں',
    shareSMS: 'Share via SMS',
    shareSMSUrdu: 'ایس ایم ایس کے ذریعے شیئر کریں',
    shareEmail: 'Share via Email',
    shareEmailUrdu: 'ای میل کے ذریعے شیئر کریں',
    stopSharing: 'Stop Sharing',
    stopSharingUrdu: 'شیئرنگ بند کریں',
    backToRide: 'Back to Ride',
    backToRideUrdu: 'سواری پر واپس',
    linkCopied: 'Link copied to clipboard!',
    rideShared: 'Ride shared successfully!',
    stopSharingConfirm: 'Stop sharing your ride?',
    stopSharingMessage: 'Your emergency contacts will no longer receive updates',
    cancel: 'Cancel',
    cancelUrdu: 'منسوخ کریں',
    confirm: 'Stop',
    confirmUrdu: 'بند کریں',
    driverInfo: 'Driver Information',
    driverInfoUrdu: 'ڈرائیور کی معلومات',
  },
  ur: {
    title: 'سواری شیئر کریں',
    subtitle: 'Share Ride',
    sharingWith: 'آپ اپنی سواری شیئر کر رہے ہیں',
    sharingWithUrdu: 'You are sharing your ride with',
    copyLink: 'لنک کاپی کریں',
    copyLinkUrdu: 'Copy Link',
    shareWhatsApp: 'واٹس ایپ کے ذریعے شیئر کریں',
    shareWhatsAppUrdu: 'Share via WhatsApp',
    shareSMS: 'ایس ایم ایس کے ذریعے شیئر کریں',
    shareSMSUrdu: 'Share via SMS',
    shareEmail: 'ای میل کے ذریعے شیئر کریں',
    shareEmailUrdu: 'Share via Email',
    stopSharing: 'شیئرنگ بند کریں',
    stopSharingUrdu: 'Stop Sharing',
    backToRide: 'سواری پر واپس',
    backToRideUrdu: 'Back to Ride',
    linkCopied: 'لنک کاپی بورڈ پر کاپی ہو گیا!',
    rideShared: 'سواری کامیابی سے شیئر کی گئی!',
    stopSharingConfirm: 'سواری شیئرنگ بند کریں؟',
    stopSharingMessage: 'آپ کے ایمرجنسی رابطے اب اپ ڈیٹس نہیں ملیں گے',
    cancel: 'منسوخ کریں',
    cancelUrdu: 'Cancel',
    confirm: 'بند کریں',
    confirmUrdu: 'Stop',
    driverInfo: 'ڈرائیور کی معلومات',
    driverInfoUrdu: 'Driver Information',
  },
};

interface ShareRideScreenProps {
  driverData?: {
    name: string;
    phone: string;
    plate: string;
    rating: number;
  };
  pickupLocation?: { lat: number; lng: number; address: string };
  dropoffLocation?: { lat: number; lng: number; address: string };
}

export function ShareRideScreen({
  driverData = {
    name: 'Ali Khan',
    phone: '+92-300-1234567',
    plate: 'BKA-1234',
    rating: 4.9,
  },
  pickupLocation,
  dropoffLocation,
}: ShareRideScreenProps) {
  const {
    language,
    accessibilityMode,
    darkMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
  } = useAccessibility();

  const t = translations[language];
  const [linkCopied, setLinkCopied] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false);
  const [zoom, setZoom] = useState(15);

  // Use rideData from context if available
  const driver = rideData.driver || driverData;
  const pickup = rideData.pickup || pickupLocation;
  const destination = rideData.destination || dropoffLocation;

  const trackingLink = `https://bykea.com/track/${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const emergencyContact = 'Ahmad (Brother)';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(trackingLink).then(() => {
      setLinkCopied(true);
      triggerHaptic('medium');
      speak(language === 'en' ? t.linkCopied : t.linkCopied);

      setTimeout(() => setLinkCopied(false), 3000);
    });
  };

  const handleShareVia = (platform: string) => {
    triggerHaptic('medium');
    const message = `🚗 Track my Bykea ride in real-time!\n\nDriver: ${driver.name}\nVehicle: ${driver.plate}\nRating: ⭐${driver.rating}\n\n📍 Track here: ${trackingLink}`;

    speak(
      language === 'en'
        ? `Sharing ride via ${platform}`
        : `${platform} کے ذریعے سواری شیئر کر رہے ہیں`
    );

    if (platform === 'WhatsApp') {
      // Open WhatsApp with pre-filled message
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } else if (platform === 'SMS') {
      // Open SMS with pre-filled message
      const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
      window.location.href = smsUrl;
    } else if (platform === 'Email') {
      // Open Email with pre-filled subject and body
      const emailUrl = `mailto:?subject=${encodeURIComponent('Track my Bykea ride')}&body=${encodeURIComponent(message)}`;
      window.location.href = emailUrl;
    }
  };

  const handleStopSharing = () => {
    setShowStopConfirm(true);
    speak(
      language === 'en'
        ? 'Do you want to stop sharing?'
        : 'کیا آپ شیئرنگ بند کرنا چاہتے ہیں؟'
    );
  };

  const confirmStopSharing = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Ride sharing stopped' : 'سواری شیئرنگ بند');
    alert('🛑 Ride sharing has been stopped.\n\nYour emergency contacts will no longer receive updates.');
    setShowStopConfirm(false);
    setScreen('active');
  };

  const handleBack = () => {
    triggerHaptic('light');
    speak(language === 'en' ? 'Returning to active ride' : 'فعال سواری پر واپس جا رہے ہیں');
    setScreen('active');
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col ${
        darkMode ? 'bg-gray-900' : 'bg-[#E8F5E9]'
      }`}
    >
      {/* Header */}
      <div
        className={`${
          darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-[#008037] border-[#008037]'
        } px-4 py-4 shadow-lg border-b-2`}
      >
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={handleBack}
            className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex-1">
            <h1
              className="text-white"
              style={{ fontSize: accessibilityMode ? '24px' : '22px' }}
            >
              {t.title}
            </h1>
            <p
              className="text-white/90"
              style={{ fontSize: accessibilityMode ? '18px' : '16px' }}
            >
              {t.subtitle}
            </p>
          </div>
          <Share2 className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Map with Live Location */}
      <div className="flex-1 relative">
        <GoogleMapsComponent
          center={pickup || { lat: 24.8607, lng: 67.0011, address: 'Current Location' }}
          zoom={zoom}
          showRoute={true}
          destinationLocation={destination}
          showStaticPin={false}
        />

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-40">
          <Button
            onClick={() => {
              setZoom(Math.min(zoom + 1, 20));
              triggerHaptic('light');
            }}
            className="bg-white dark:bg-gray-800 text-[#008037] dark:text-[#00D454] p-3 rounded-lg shadow-lg"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom in"
          >
            <ZoomIn className="w-6 h-6" />
          </Button>
          <Button
            onClick={() => {
              setZoom(Math.max(zoom - 1, 10));
              triggerHaptic('light');
            }}
            className="bg-white dark:bg-gray-800 text-[#008037] dark:text-[#00D454] p-3 rounded-lg shadow-lg"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom out"
          >
            <ZoomOut className="w-6 h-6" />
          </Button>
        </div>

        {/* Read Aloud + Quick Actions */}
        <div className="absolute top-[150px] right-4 flex flex-col gap-3 z-30">
          <ReadAloudButton
            message={language === 'en'
              ? `You are on the share ride screen. Driver ${driver.name} is en route. You can share your ride via WhatsApp, SMS, or email.`
              : `آپ شیئر رائیڈ اسکرین پر ہیں۔ ڈرائیور ${driver.name} راستے میں ہے۔ آپ اپنی سواری واٹس ایپ، ایس ایم ایس، یا ای میل کے ذریعے شیئر کر سکتے ہیں۔`
            }
          />
          <QuickActionsButton />
        </div>

        {/* Accuracy Badge - Top Left */}
        <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-lg z-20">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#008037] dark:bg-[#00D454] rounded-full animate-pulse" />
            <span className="text-[#008037] dark:text-[#00D454]" style={{ fontSize: accessibilityMode ? '16px' : '14px' }}>
              Accuracy: ±35m
            </span>
          </div>
        </div>

        {/* Live Tracking Badge */}
        <div
          className={`absolute top-16 left-4 right-4 ${
            darkMode ? 'bg-gray-800/95 border-[#00C853]' : 'bg-white/95 border-[#008037]'
          } rounded-xl px-4 py-3 shadow-lg border-2`}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-[#00C853] rounded-full animate-pulse" />
            <p
              className={`${darkMode ? 'text-white' : 'text-[#000000]'}`}
              style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              Live Tracking Active • لائیو ٹریکنگ فعال
            </p>
          </div>
          <p
            className={`${darkMode ? 'text-gray-300' : 'text-[#000000]/70'}`}
            style={{ fontSize: accessibilityMode ? '14px' : '12px' }}
          >
            {t.sharingWith}: <span className="font-semibold">{emergencyContact}</span>
          </p>
        </div>
      </div>

      {/* Share Options */}
      <div
        className={`px-4 py-4 ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } border-t-2 space-y-3 overflow-y-auto max-h-[50%]`}
      >
        {/* Driver Info Card */}
        <div
          className={`${
            darkMode ? 'bg-gray-700 border-gray-600' : 'bg-[#E8F5E9] border-[#008037]/30'
          } rounded-xl p-4 border-2`}
        >
          <p
            className={`${darkMode ? 'text-gray-300' : 'text-[#000000]/70'} mb-2`}
            style={{ fontSize: accessibilityMode ? '14px' : '12px' }}
          >
            {t.driverInfo} • {t.driverInfoUrdu}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`${darkMode ? 'text-white' : 'text-[#000000]'}`}
                style={{ fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                {driver.name}
              </p>
              <p
                className={`${darkMode ? 'text-gray-400' : 'text-[#000000]/70'}`}
                style={{ fontSize: '14px' }}
              >
                🏍️ {driver.plate} • ⭐ {driver.rating}
              </p>
            </div>
            <a
              href={`tel:${driver.phone}`}
              className={`p-3 rounded-full ${
                darkMode ? 'bg-[#00C853]' : 'bg-[#008037]'
              } text-white hover:opacity-90`}
              style={{ minWidth: '48px', minHeight: '48px' }}
              aria-label="Call driver"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copy Link Button */}
        <Button
          onClick={handleCopyLink}
          className={`w-full ${
            linkCopied
              ? 'bg-[#00C853] border-[#00C853]'
              : darkMode
              ? 'bg-gray-700 border-gray-600'
              : 'bg-white border-[#008037]'
          } ${
            linkCopied ? 'text-white' : darkMode ? 'text-white' : 'text-[#008037]'
          } border-2 hover:opacity-90 rounded-xl flex items-center justify-center gap-3`}
          style={{
            minHeight: accessibilityMode ? '64px' : '56px',
            fontSize: accessibilityMode ? '18px' : '16px',
          }}
          aria-label={t.copyLink}
        >
          {linkCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          <div className="text-left">
            <p>{linkCopied ? '✓ ' : ''}{t.copyLink}</p>
            <p style={{ fontSize: accessibilityMode ? '14px' : '12px' }}>
              {t.copyLinkUrdu}
            </p>
          </div>
        </Button>

        {/* Share Options */}
        <div className="grid grid-cols-1 gap-2">
          <Button
            onClick={() => handleShareVia('WhatsApp')}
            className="w-full bg-[#25D366] hover:bg-[#20BA59] text-white border-2 border-[#25D366] rounded-xl"
            style={{
              minHeight: accessibilityMode ? '56px' : '52px',
              fontSize: accessibilityMode ? '16px' : '14px',
            }}
            aria-label={t.shareWhatsApp}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {t.shareWhatsApp}
          </Button>

          <Button
            onClick={() => handleShareVia('SMS')}
            className={`w-full ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white'
                : 'bg-white border-[#008037] text-[#008037]'
            } border-2 hover:opacity-90 rounded-xl`}
            style={{
              minHeight: accessibilityMode ? '56px' : '52px',
              fontSize: accessibilityMode ? '16px' : '14px',
            }}
            aria-label={t.shareSMS}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {t.shareSMS}
          </Button>

          <Button
            onClick={() => handleShareVia('Email')}
            className={`w-full ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white'
                : 'bg-white border-[#008037] text-[#008037]'
            } border-2 hover:opacity-90 rounded-xl`}
            style={{
              minHeight: accessibilityMode ? '56px' : '52px',
              fontSize: accessibilityMode ? '16px' : '14px',
            }}
            aria-label={t.shareEmail}
          >
            <Mail className="w-5 h-5 mr-2" />
            {t.shareEmail}
          </Button>
        </div>

        {/* Stop Sharing Button */}
        <Button
          onClick={handleStopSharing}
          variant="outline"
          className="w-full border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white rounded-xl"
          style={{
            minHeight: accessibilityMode ? '56px' : '52px',
            fontSize: accessibilityMode ? '16px' : '14px',
          }}
          aria-label={t.stopSharing}
        >
          {t.stopSharing} • {t.stopSharingUrdu}
        </Button>
      </div>

      {/* Stop Sharing Confirmation Dialog */}
      {showStopConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/70 flex items-center justify-center px-6 z-50"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`${
              darkMode ? 'bg-gray-800 border-[#E53935]' : 'bg-white border-[#E53935]'
            } rounded-2xl p-6 w-full max-w-sm shadow-2xl border-4`}
          >
            <h2
              className={`${darkMode ? 'text-white' : 'text-[#000000]'} text-center mb-2`}
              style={{ fontSize: accessibilityMode ? '22px' : '20px' }}
            >
              {t.stopSharingConfirm}
            </h2>
            <p
              className={`${
                darkMode ? 'text-gray-300' : 'text-[#000000]/70'
              } text-center mb-6`}
              style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              {t.stopSharingMessage}
            </p>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setShowStopConfirm(false);
                  speak(language === 'en' ? 'Cancelled' : 'منسوخ');
                }}
                variant="outline"
                className={`flex-1 border-2 ${
                  darkMode
                    ? 'border-gray-600 text-gray-300'
                    : 'border-gray-400 text-gray-700'
                } rounded-xl`}
                style={{
                  minHeight: '56px',
                  fontSize: accessibilityMode ? '18px' : '16px',
                }}
              >
                {t.cancel}
              </Button>
              <Button
                onClick={confirmStopSharing}
                className="flex-1 bg-[#E53935] hover:bg-[#d32f2f] text-white rounded-xl"
                style={{
                  minHeight: '56px',
                  fontSize: accessibilityMode ? '18px' : '16px',
                }}
              >
                {t.confirm}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}