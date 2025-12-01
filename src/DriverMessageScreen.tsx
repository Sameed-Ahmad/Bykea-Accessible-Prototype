import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { ArrowLeft, Send, Mic } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

const translations = {
  en: {
    title: 'Message Driver',
    placeholder: 'Type your message...',
    send: 'Send',
    voice: 'Voice',
    quickReplies: 'Quick Replies',
    reply1: "I'm on my way",
    reply2: 'Please wait 2 minutes',
    reply3: 'Where are you?',
    reply4: 'Thank you',
  },
  ur: {
    title: 'ڈرائیور کو میسج کریں',
    placeholder: 'اپنا میسج لکھیں...',
    send: 'بھیجیں',
    voice: 'آواز',
    quickReplies: 'فوری جوابات',
    reply1: 'میں راستے میں ہوں',
    reply2: 'براہ کرم 2 منٹ انتظار کریں',
    reply3: 'آپ کہاں ہیں؟',
    reply4: 'شکریہ',
  },
};

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'driver';
  timestamp: string;
}

export function DriverMessageScreen() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
  } = useAccessibility();

  const t = translations[language];
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: language === 'en' ? 'Hello! I will be there in 3 minutes.' : 'ہیلو! میں 3 منٹ میں پہنچ جاؤں گا۔',
      sender: 'driver',
      timestamp: '2:45 PM',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const quickReplies = [
    t.reply1,
    t.reply2,
    t.reply3,
    t.reply4,
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    triggerHaptic('light');
    const newMessage: Message = {
      id: messages.length + 1,
      text,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setInputText('');
    speak(language === 'en' ? 'Message sent' : 'میسج بھیج دیا گیا');
  };

  const handleBack = () => {
    triggerHaptic('light');
    setScreen('active');
  };

  return (
    <div className="relative w-full h-full gradient-background dark:bg-gray-900 flex flex-col">
      {/* Premium Header */}
      <div className="relative gradient-emerald px-6 py-5 shadow-lg">
        <div className="flex items-center gap-4">
          <Button
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all backdrop-blur-sm"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Back"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2} />
          </Button>
          
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center shadow-gold">
              <span style={{ fontSize: '24px' }}>👤</span>
            </div>
            <div>
              <h1 
                className="text-white" 
                style={{ fontSize: accessibilityMode ? '22px' : '20px', fontWeight: 700 }}
              >
                {rideData.driver?.name || 'Driver'}
              </h1>
              <p className="text-white/80" style={{ fontSize: '14px' }}>
                {language === 'en' ? 'Active' : 'فعال'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 scroll-area">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-5 py-4 rounded-[20px] ${
                message.sender === 'user'
                  ? 'gradient-emerald text-white shadow-emerald'
                  : 'bg-white dark:bg-gray-700 text-neutral-900 dark:text-white shadow-soft'
              }`}
              style={{
                borderBottomRightRadius: message.sender === 'user' ? '4px' : '20px',
                borderBottomLeftRadius: message.sender === 'driver' ? '4px' : '20px',
              }}
            >
              <p style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 500 }}>
                {message.text}
              </p>
              <p 
                className={message.sender === 'user' ? 'text-white/70' : 'text-neutral-500'} 
                style={{ fontSize: '12px', marginTop: '4px' }}
              >
                {message.timestamp}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="px-6 py-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <p className="text-neutral-600 dark:text-neutral-400 mb-3" style={{ fontSize: '14px', fontWeight: 600 }}>
          {t.quickReplies}
        </p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {quickReplies.map((reply, index) => (
            <motion.button
              key={index}
              onClick={() => handleSendMessage(reply)}
              className="px-5 py-3 bg-emerald-mint dark:bg-emerald-deep/20 hover:bg-emerald-light/30 text-emerald-deep dark:text-emerald-light rounded-full whitespace-nowrap transition-all flex-shrink-0"
              style={{ fontSize: '14px', fontWeight: 600 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {reply}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white dark:bg-gray-800 px-6 py-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            placeholder={t.placeholder}
            className="flex-1 px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[20px] text-neutral-900 dark:text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
            style={{ fontSize: '16px' }}
          />
          
          <Button
            onClick={() => {
              triggerHaptic('light');
              speak(language === 'en' ? 'Voice message' : 'آواز کا میسج');
            }}
            className="bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-emerald-deep dark:text-emerald-light p-4 rounded-full transition-all"
            style={{ minWidth: '56px', minHeight: '56px' }}
            aria-label={t.voice}
          >
            <Mic className="w-6 h-6" strokeWidth={2} />
          </Button>
          
          <Button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim()}
            className={`p-4 rounded-full transition-all ${
              inputText.trim()
                ? 'gradient-emerald text-white shadow-emerald'
                : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-400'
            }`}
            style={{ minWidth: '56px', minHeight: '56px' }}
            aria-label={t.send}
          >
            <Send className="w-6 h-6" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </div>
  );
}
