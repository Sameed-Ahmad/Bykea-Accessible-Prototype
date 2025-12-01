import { useState } from 'react';
import { Bot, Mic, X, Volume2 } from './Icons';
import { Button } from './ui/button';
import { useAccessibility } from '../contexts/AccessibilityContext';

const translations = {
  en: {
    assistant: 'Voice Assistant',
    listening: 'Listening...',
    speaking: 'Speaking...',
    tapToSpeak: 'Tap to speak',
    close: 'Close',
    help: 'How can I help you?',
    suggestions: [
      'Book a ride',
      'Send a parcel',
      'Emergency help',
    ],
  },
  ur: {
    assistant: 'آواز کا معاون',
    listening: 'سن رہا ہوں...',
    speaking: 'بول رہا ہوں...',
    tapToSpeak: 'بولنے کے لیے ٹیپ کریں',
    close: 'بند کریں',
    help: 'میں آپ کی کیسے مدد کر سکتا ہوں؟',
    suggestions: [
      'سواری بک کریں',
      'پارسل بھیجیں',
      'ایمرجنسی مدد',
    ],
  },
};

export function VoiceAssistant() {
  const {
    language,
    accessibilityMode,
    voiceEnabled,
    triggerHaptic,
    speak,
    screen,
    setScreen,
    setJourneyType,
  } = useAccessibility();

  const t = translations[language];
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');

  const handleToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    triggerHaptic('medium');
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    if (newState) {
      setTimeout(() => {
        speak(language === 'en' ? 'Voice assistant opened' : 'آواز کا معاون کھلا');
      }, 100);
    }
  };

  const handleStartListening = () => {
    if (!voiceEnabled) {
      window.speechSynthesis.cancel();
      setTimeout(() => {
        speak(language === 'en' ? 'Voice is disabled. Enable it from home screen.' : 'آواز غیر فعال ہے۔ ہوم اسکرین سے فعال کریں۔');
      }, 100);
      return;
    }

    setIsListening(true);
    triggerHaptic('light');
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    setTimeout(() => {
      speak(language === 'en' ? 'Listening' : 'سن رہا ہوں');
    }, 100);

    // Simulate voice recognition
    setTimeout(() => {
      const mockTranscripts = language === 'en' 
        ? ['Book a ride to Clifton', 'Send a parcel', 'Where is my driver?', 'Call emergency services']
        : ['کلفٹن کی سواری بک کریں', 'پارسل بھیجیں', 'میرا ڈرائیور کہاں ہے؟', 'ایمرجنسی سروسز کو کال کریں'];
      
      const randomTranscript = mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];
      setTranscript(randomTranscript);
      setIsListening(false);
      setIsSpeaking(true);
      
      setTimeout(() => {
        const response = language === 'en' 
          ? 'I understand. Let me help you with that.'
          : 'میں سمجھ گیا۔ میں اس میں آپ کی مدد کرتا ہوں۔';
        speak(response);
        setIsSpeaking(false);
      }, 1000);
    }, 2000);
  };

  const handleSuggestion = (suggestion: string) => {
    triggerHaptic('medium');
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    setTranscript(suggestion);
    
    // Announce the suggestion
    setTimeout(() => {
      speak(suggestion);
    }, 100);
    
    // Navigate based on suggestion
    setTimeout(() => {
      const lowerSuggestion = suggestion.toLowerCase();
      
      if (lowerSuggestion.includes('ride') || lowerSuggestion.includes('سواری')) {
        // Book a ride
        setJourneyType('ride');
        setScreen('pickup');
        setIsOpen(false);
        setTimeout(() => {
          speak(language === 'en' ? 'Opening ride booking' : 'سواری بکنگ کھول رہے ہیں');
        }, 500);
      } else if (lowerSuggestion.includes('parcel') || lowerSuggestion.includes('پارسل')) {
        // Send a parcel
        setJourneyType('parcel');
        setScreen('parcel-details');
        setIsOpen(false);
        setTimeout(() => {
          speak(language === 'en' ? 'Opening parcel delivery' : 'پارسل ڈیلیوری کھول رہے ہیں');
        }, 500);
      } else if (lowerSuggestion.includes('emergency') || lowerSuggestion.includes('ایمرجنسی')) {
        // Emergency help
        setScreen('sos');
        setIsOpen(false);
        setTimeout(() => {
          speak(language === 'en' ? 'Opening emergency help' : 'ایمرجنسی مدد کھول رہے ہیں');
        }, 500);
      }
    }, 1500);
  };

  const getScreenContext = () => {
    switch (screen) {
      case 'home':
        return language === 'en' ? 'You are on the home screen. You can book a ride or send a parcel.' : 'آپ ہوم اسکرین پر ہیں۔ آپ سواری بک کر سکتے ہیں یا پارسل بھیج سکتے ہیں۔';
      case 'pickup':
        return language === 'en' ? 'You are selecting a pickup location.' : 'آپ پک اپ مقام منتخب کر رہے ہیں۔';
      case 'destination':
        return language === 'en' ? 'You are selecting a destination.' : 'آپ منزل منتخب کر رہے ہیں۔';
      case 'vehicle':
        return language === 'en' ? 'You are selecting a vehicle type.' : 'آپ گاڑی کی قسم منتخب کر رہے ہیں۔';
      case 'fare':
        return language === 'en' ? 'You are setting fare and selecting a driver.' : 'آپ کرایہ مقرر کر رہے ہیں اور ڈرائیور منتخب کر رہے ہیں۔';
      case 'active':
        return language === 'en' ? 'Your ride is active. The driver is on the way.' : 'آپ کی سواری فعال ہے۔ ڈرائیور راستے میں ہے۔';
      default:
        return t.help;
    }
  };

  return (
    <>
      {/* Floating Assistant Button (only on Home Screen) */}
      {!isOpen && screen === 'home' && (
        <button
          onClick={handleToggle}
          className="absolute bottom-24 left-6 w-14 h-14 bg-[#FFD966] rounded-full shadow-xl flex items-center justify-center z-50 voice-assistant-float"
          aria-label={t.assistant}
        >
          <Bot className="w-8 h-8 text-[#008037]" />
        </button>
      )}

      {/* Assistant Panel */}
      {isOpen && (
        <div
          className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-800 rounded-t-3xl shadow-2xl z-50 max-h-[500px] flex flex-col slide-up-panel"
        >
          {/* Header */}
          <div className="bg-[#008037] dark:bg-gray-700 px-4 py-4 rounded-t-3xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FFD966] rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-[#008037]" />
              </div>
              <h3 
                className="text-white" 
                style={{ fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                {t.assistant}
              </h3>
            </div>
            <Button
              onClick={handleToggle}
              className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg"
              style={{ minWidth: '40px', minHeight: '40px' }}
              aria-label={t.close}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {/* Context Message */}
            <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Volume2 className="w-5 h-5 text-[#008037] dark:text-[#00D454] mt-1 flex-shrink-0" />
                <p 
                  className="text-gray-700 dark:text-gray-300" 
                  style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
                >
                  {getScreenContext()}
                </p>
              </div>
            </div>

            {/* Transcript */}
            {transcript && (
              <div
                className="bg-[#E8F5E9] dark:bg-gray-700 rounded-xl p-4 fade-in"
              >
                <p 
                  className="text-[#008037] dark:text-[#00D454]" 
                  style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
                >
                  "{transcript}"
                </p>
              </div>
            )}

            {/* Suggestions */}
            <div>
              <p 
                className="text-gray-600 dark:text-gray-400 mb-2" 
                style={{ fontSize: accessibilityMode ? '14px' : '12px' }}
              >
                {language === 'en' ? 'Quick Actions:' : 'فوری کارروائیاں:'}
              </p>
              <div className="space-y-2">
                {t.suggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    onClick={() => handleSuggestion(suggestion)}
                    className="w-full bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-600 py-3 px-4 rounded-xl text-left"
                    style={{ minHeight: '48px', fontSize: accessibilityMode ? '14px' : '12px' }}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Voice Input Button */}
          <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleStartListening}
              disabled={isListening || isSpeaking}
              className={`w-full rounded-xl py-4 flex items-center justify-center gap-3 transition-all ${
                isListening 
                  ? 'bg-[#E53935] text-white' 
                  : isSpeaking
                  ? 'bg-[#FFD966] text-[#008037]'
                  : 'bg-[#008037] hover:bg-[#006B2E] dark:bg-[#00A045] text-white'
              } ${isListening ? 'pulse-animation' : ''}`}
              style={{ minHeight: '56px', fontSize: accessibilityMode ? '18px' : '16px' }}
            >
              {isListening ? (
                <>
                  <div className="scale-animation">
                    <Mic className="w-6 h-6" />
                  </div>
                  {t.listening}
                </>
              ) : isSpeaking ? (
                <>
                  <Volume2 className="w-6 h-6" />
                  {t.speaking}
                </>
              ) : (
                <>
                  <Mic className="w-6 h-6" />
                  {t.tapToSpeak}
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes floatAnimation {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        
        .voice-assistant-float {
          animation: floatAnimation 2s ease-in-out infinite;
          transition: transform 0.2s;
        }
        
        .voice-assistant-float:hover {
          transform: scale(1.1);
        }
        
        .voice-assistant-float:active {
          transform: scale(0.9);
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(100px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .slide-up-panel {
          animation: slideUp 0.3s ease-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        @keyframes scaleAnimation {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
        
        .scale-animation {
          animation: scaleAnimation 0.8s ease-in-out infinite;
        }
        
        @keyframes pulseAnimation {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .pulse-animation {
          animation: pulseAnimation 1s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
