import { useState } from 'react';
import { Home, MapPin, Package, Phone, HelpCircle, X, Bot } from './Icons';
import { Button } from './ui/button';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { HelpModal } from './HelpModal';

interface QuickActionsButtonProps {
  className?: string;
}

export function QuickActionsButton({ className = '' }: QuickActionsButtonProps) {
  const { speak, triggerHaptic, accessibilityMode, language, setScreen, screen, setPreviousScreen } = useAccessibility();
  const [isOpen, setIsOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const label = language === 'en' ? 'Quick Actions' : 'فوری کارروائیاں';

  const quickActions = [
    {
      icon: Home,
      labelEn: 'Home',
      labelUr: 'ہوم',
      action: () => {
        setScreen('home');
        speak(language === 'en' ? 'Going to home' : 'ہوم پر جا رہے ہیں');
      }
    },
    {
      icon: MapPin,
      labelEn: 'Book Ride',
      labelUr: 'سواری بک کریں',
      action: () => {
        setScreen('pickup');
        speak(language === 'en' ? 'Booking a ride' : 'سواری بک کر رہے ہیں');
      }
    },
    {
      icon: Package,
      labelEn: 'Send Parcel',
      labelUr: 'پارسل بھیجیں',
      action: () => {
        setScreen('parcel-details');
        speak(language === 'en' ? 'Sending a parcel' : 'پارسل بھیج رہے ہیں');
      }
    },
    {
      icon: Phone,
      labelEn: 'Emergency',
      labelUr: 'ایمرجنسی',
      action: () => {
        setPreviousScreen(screen);
        setScreen('sos');
        speak(language === 'en' 
          ? 'Opening emergency services' 
          : 'ایمرجنسی سروسز کھول رہے ہیں'
        );
      }
    },
    {
      icon: HelpCircle,
      labelEn: 'Help',
      labelUr: 'مدد',
      action: () => {
        setIsHelpModalOpen(true);
        setIsOpen(false);
        speak(language === 'en' ? 'Opening help and support' : 'مدد اور سپورٹ کھول رہے ہیں');
      }
    },
  ];

  const handleToggle = () => {
    setIsOpen(!isOpen);
    triggerHaptic('medium');
    if (!isOpen) {
      speak(language === 'en' ? 'Quick actions opened' : 'فوری کارروائیاں کھلیں');
    }
  };

  const handleAction = (action: () => void) => {
    triggerHaptic('medium');
    action();
    setIsOpen(false);
  };

  return (
    <>
      <Button
        onClick={handleToggle}
        className={`bg-[#008037] hover:bg-[#006B2E] dark:bg-[#00A045] text-white p-3 rounded-full shadow-lg ${className}`}
        style={{ minWidth: '48px', minHeight: '48px' }}
        aria-label={label}
        title={label}
      >
        <Bot className="w-6 h-6" />
      </Button>

      {/* Quick Actions Menu - Fixed positioning inside frame */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 z-[100]"
            onClick={() => setIsOpen(false)}
          />
          
          <div
            className="fixed top-[100px] right-4 left-4 max-w-[320px] mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-[#008037] dark:border-[#00A045] p-2 z-[120] popup-animation"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-gray-700 mb-2">
              <span 
                className="text-[#008037] dark:text-[#00D454]" 
                style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}
              >
                {label}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover-scale"
                aria-label={language === 'en' ? 'Close' : 'بند کریں'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Actions */}
            <div className="space-y-1">
              {quickActions.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleAction(item.action)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover-scale"
                  >
                    <div className="w-10 h-10 bg-[#008037]/10 dark:bg-[#00A045]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#008037] dark:text-[#00D454]" />
                    </div>
                    <span 
                      className="text-gray-900 dark:text-white text-left" 
                      style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 500 }}
                    >
                      {language === 'en' ? item.labelEn : item.labelUr}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Help Modal */}
      {isHelpModalOpen && (
        <HelpModal
          isOpen={isHelpModalOpen}
          onClose={() => setIsHelpModalOpen(false)}
        />
      )}

      <style>{`
        @keyframes popupScale {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        .popup-animation {
          animation: popupScale 0.2s ease-out;
        }
        
        .hover-scale {
          transition: transform 0.2s ease;
        }
        
        .hover-scale:hover {
          transform: scale(1.02);
        }
        
        .hover-scale:active {
          transform: scale(0.98);
        }
      `}</style>
    </>
  );
}
