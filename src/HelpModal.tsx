import { X, Phone, HelpCircle, LifeBuoy, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { useAccessibility } from '../contexts/AccessibilityContext';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const translations = {
  en: {
    title: 'Help & Support',
    emergencyServices: 'Emergency Services',
    emergencyDesc: 'Police, Ambulance, Fire Brigade',
    appHelp: 'App Help Center',
    appHelpDesc: 'FAQs and troubleshooting',
    contactSupport: 'Contact Support',
    contactSupportDesc: 'Talk to our support team',
    bykeaHelpline: 'Bykea Helpline',
    bykeaHelplineDesc: 'Call customer support',
    close: 'Close',
  },
  ur: {
    title: 'مدد اور سپورٹ',
    emergencyServices: 'ایمرجنسی سروسز',
    emergencyDesc: 'پولیس، ایمبولینس، فائر بریگیڈ',
    appHelp: 'ایپ ہیلپ سینٹر',
    appHelpDesc: 'عمومی سوالات اور مسائل کا حل',
    contactSupport: 'سپورٹ سے رابطہ کریں',
    contactSupportDesc: 'ہماری سپورٹ ٹیم سے بات کریں',
    bykeaHelpline: 'بائیکیا ہیلپ لائن',
    bykeaHelplineDesc: 'کسٹمر سپورٹ کو کال کریں',
    close: 'بند کریں',
  },
};

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const { language, accessibilityMode, triggerHaptic, speak, setScreen, setPreviousScreen, screen } = useAccessibility();
  const t = translations[language];

  const helpOptions = [
    {
      icon: AlertCircle,
      title: t.emergencyServices,
      description: t.emergencyDesc,
      color: 'red',
      action: () => {
        triggerHaptic('heavy');
        setPreviousScreen(screen);
        setScreen('sos');
        onClose();
        speak(language === 'en' ? 'Opening emergency services' : 'ایمرجنسی سروسز کھول رہے ہیں');
      },
    },
    {
      icon: HelpCircle,
      title: t.appHelp,
      description: t.appHelpDesc,
      color: 'blue',
      action: () => {
        triggerHaptic('medium');
        speak(language === 'en' ? 'Opening app help center' : 'ایپ ہیلپ سینٹر کھول رہے ہیں');
        alert('📚 App Help Center\n\nFrequently Asked Questions:\n- How to book a ride?\n- How to send a parcel?\n- Payment methods\n- Safety features');
      },
    },
    {
      icon: LifeBuoy,
      title: t.contactSupport,
      description: t.contactSupportDesc,
      color: 'green',
      action: () => {
        triggerHaptic('medium');
        speak(language === 'en' ? 'Opening contact support' : 'سپورٹ سے رابطہ کھول رہے ہیں');
        alert('📧 Contact Support\n\nEmail: support@bykea.com\nChat: Available 24/7 in app\nResponse time: Within 2 hours');
      },
    },
    {
      icon: Phone,
      title: t.bykeaHelpline,
      description: t.bykeaHelplineDesc,
      color: 'gold',
      action: () => {
        triggerHaptic('medium');
        const bykeaHelpline = '3737';
        speak(language === 'en' ? `Bykea helpline: ${bykeaHelpline}` : `بائیکیا ہیلپ لائن: ${bykeaHelpline}`);
        if (window.confirm(`📞 Call Bykea Helpline?\n\n${bykeaHelpline}`)) {
          alert(`Calling Bykea helpline at ${bykeaHelpline}...`);
        }
      },
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'red':
        return 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400';
      case 'blue':
        return 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400';
      case 'green':
        return 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400';
      case 'gold':
        return 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400';
      default:
        return 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl z-[210] max-w-[360px] mx-auto max-h-[600px] flex flex-col"
          >
            {/* Header */}
            <div className="gradient-green px-6 py-5 rounded-t-3xl flex items-center justify-between">
              <h2 
                className="text-white" 
                style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
              >
                {t.title}
              </h2>
              <Button
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all"
                style={{ minWidth: '40px', minHeight: '40px' }}
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {helpOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={index}
                    onClick={option.action}
                    className="w-full bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 border-2 border-gray-200 dark:border-gray-600 rounded-2xl p-4 flex items-start gap-4 transition-all shadow-sm hover:shadow-md"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getColorClasses(option.color)}`}>
                      <Icon className="w-6 h-6" strokeWidth={2.5} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 
                        className="text-gray-900 dark:text-white mb-1" 
                        style={{ fontSize: accessibilityMode ? '16px' : '15px', fontWeight: 600 }}
                      >
                        {option.title}
                      </h3>
                      <p 
                        className="text-gray-600 dark:text-gray-400" 
                        style={{ fontSize: accessibilityMode ? '13px' : '12px' }}
                      >
                        {option.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
