import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { AlertCircle, Phone, X, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function SOSButton() {
  const { accessibilityMode, triggerHaptic, speak, language } = useAccessibility();
  const [showEmergencyMenu, setShowEmergencyMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleEmergency = (type: string, number: string) => {
    triggerHaptic('heavy');
    
    const message = language === 'en' 
      ? `Emergency alert activated. Calling ${type} at ${number}`
      : `ہنگامی الرٹ فعال۔ ${type} کو ${number} پر کال کر رہے ہیں`;
    
    speak(message);
    
    if (window.confirm(`📞 Emergency Call\n\n${type}\n${number}\n\nProceed with call?`)) {
      alert(`Calling ${type} at ${number}...`);
    }
    
    setShowEmergencyMenu(false);
  };

  const handleShareRide = (method: string) => {
    triggerHaptic('medium');
    
    const message = language === 'en' 
      ? `Sharing ride details via ${method}`
      : `${method} کے ذریعے سواری کی تفصیلات شیئر کر رہے ہیں`;
    
    speak(message);
    alert(`Ride tracking link shared via ${method}`);
    setShowShareMenu(false);
  };

  const handleOpenEmergency = () => {
    triggerHaptic('heavy');
    setShowEmergencyMenu(true);
    speak(language === 'en' ? 'Emergency menu opened' : 'ہنگامی مینو کھل گیا');
  };

  return (
    <>
      {/* Premium SOS Button */}
      <motion.button
        onClick={handleOpenEmergency}
        className="gradient-red text-white rounded-full p-4 flex items-center justify-center shadow-red"
        style={{ minWidth: '64px', minHeight: '64px' }}
        aria-label="Emergency SOS button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <AlertCircle className="w-8 h-8" strokeWidth={2.5} />
      </motion.button>

      {/* Emergency Menu Modal */}
      {showEmergencyMenu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50"
          onClick={() => setShowEmergencyMenu(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-[28px] p-8 w-full max-w-md shadow-2xl border-4 border-accent-red"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 
                  className="text-neutral-900 dark:text-white mb-1" 
                  style={{ fontSize: accessibilityMode ? '24px' : '22px', fontWeight: 700 }}
                >
                  {language === 'en' ? 'Emergency Help' : 'ہنگامی مدد'}
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px' }}>
                  {language === 'en' ? 'Call for immediate assistance' : 'فوری مدد کے لیے کال کریں'}
                </p>
              </div>
              <button
                onClick={() => setShowEmergencyMenu(false)}
                className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full transition-all"
                aria-label="Close emergency menu"
              >
                <X className="w-6 h-6 text-neutral-900 dark:text-white" strokeWidth={2} />
              </button>
            </div>

            {/* Emergency Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => handleEmergency(language === 'en' ? 'Police' : 'پولیس', '15')}
                className="w-full gradient-red text-white rounded-[20px] flex items-center justify-between shadow-red"
                style={{ minHeight: '64px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                <span>{language === 'en' ? 'Call Police' : 'پولیس'}</span>
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  <span>15</span>
                </div>
              </Button>

              <Button
                onClick={() => handleEmergency(language === 'en' ? 'Ambulance' : 'ایمبولینس', '1122')}
                className="w-full gradient-red text-white rounded-[20px] flex items-center justify-between shadow-red"
                style={{ minHeight: '64px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                <span>{language === 'en' ? 'Call Ambulance' : 'ایمبولینس'}</span>
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  <span>1122</span>
                </div>
              </Button>

              <Button
                onClick={() => handleEmergency(language === 'en' ? 'Women Safety Helpline' : 'خواتین کی حفاظت', '1043')}
                className="w-full gradient-red text-white rounded-[20px] flex items-center justify-between shadow-red"
                style={{ minHeight: '64px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                <span>{language === 'en' ? 'Women Safety' : 'خواتین کی حفاظت'}</span>
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                  <span>1043</span>
                </div>
              </Button>

              <Button
                onClick={() => {
                  setShowEmergencyMenu(false);
                  setShowShareMenu(true);
                }}
                variant="outline"
                className="w-full border-2 border-emerald-primary text-emerald-primary hover:bg-emerald-mint dark:hover:bg-emerald-deep/20 rounded-[20px] flex items-center justify-center gap-2"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                <Share2 className="w-5 h-5" strokeWidth={2} />
                {language === 'en' ? 'Share Ride' : 'سواری شیئر کریں'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Share Ride Menu Modal */}
      {showShareMenu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50"
          onClick={() => setShowShareMenu(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-[28px] p-8 w-full max-w-md shadow-2xl border-2 border-emerald-primary"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 
                  className="text-neutral-900 dark:text-white mb-1" 
                  style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
                >
                  {language === 'en' ? 'Share Ride Details' : 'سواری کی تفصیلات شیئر کریں'}
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px' }}>
                  {language === 'en' ? 'Share your location with family' : 'اپنا مقام خاندان کے ساتھ شیئر کریں'}
                </p>
              </div>
              <button
                onClick={() => setShowShareMenu(false)}
                className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full transition-all"
                aria-label="Close share menu"
              >
                <X className="w-6 h-6 text-neutral-900 dark:text-white" strokeWidth={2} />
              </button>
            </div>

            {/* Share Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => handleShareRide('WhatsApp')}
                className="w-full gradient-emerald text-white rounded-[20px] shadow-emerald"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                {language === 'en' ? 'Share via WhatsApp' : 'WhatsApp کے ذریعے شیئر کریں'}
              </Button>

              <Button
                onClick={() => handleShareRide('SMS')}
                className="w-full gradient-emerald text-white rounded-[20px] shadow-emerald"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                {language === 'en' ? 'Share via SMS' : 'SMS کے ذریعے شیئر کریں'}
              </Button>

              <Button
                onClick={() => handleShareRide('Link')}
                variant="outline"
                className="w-full border-2 border-emerald-primary text-emerald-primary hover:bg-emerald-mint dark:hover:bg-emerald-deep/20 rounded-[20px]"
                style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
              >
                {language === 'en' ? 'Copy Tracking Link' : 'ٹریکنگ لنک کاپی کریں'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
