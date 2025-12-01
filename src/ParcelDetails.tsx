import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState } from 'react';
import { ArrowLeft, Package, Shield, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Parcel Details',
    senderInfo: 'Sender Information',
    senderName: 'Your Name',
    senderPhone: 'Your Phone',
    senderAddress: 'Pickup Address',
    recipientInfo: 'Recipient Information',
    recipientName: 'Recipient Name',
    recipientPhone: 'Recipient Phone',
    recipientAddress: 'Delivery Address',
    landmark: 'Landmark (Optional)',
    insurance: 'Add Insurance',
    insuranceDesc: 'Protect your parcel up to ₨10,000',
    continue: 'Continue to Locations',
    back: 'Back',
  },
  ur: {
    title: 'پارسل کی تفصیلات',
    senderInfo: 'بھیجنے والے کی معلومات',
    senderName: 'آپ کا نام',
    senderPhone: 'آپ کا فون',
    senderAddress: 'پک اپ کا پتہ',
    recipientInfo: 'وصول کنندہ کی معلومات',
    recipientName: 'وصول کنندہ کا نام',
    recipientPhone: 'وصول کنندہ کا فون',
    recipientAddress: 'ڈیلیوری کا پتہ',
    landmark: 'نشان (اختیاری)',
    insurance: 'انشورنس شامل کریں',
    insuranceDesc: '₨10,000 تک اپنے پارسل کی حفاظت کریں',
    continue: 'مقامات کی طرف جائیں',
    back: 'واپس',
  },
};

export function ParcelDetails() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    parcelData,
    setParcelData,
  } = useAccessibility();

  const t = translations[language];
  const [formData, setFormData] = useState({
    senderName: parcelData.senderName || '',
    senderPhone: parcelData.senderPhone || '',
    senderAddress: parcelData.senderAddress || '',
    recipientName: parcelData.recipientName || '',
    recipientPhone: parcelData.recipientPhone || '',
    recipientAddress: parcelData.recipientAddress || '',
    landmark: parcelData.landmark || '',
    insurance: parcelData.insurance || false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleContinue = () => {
    triggerHaptic('heavy');
    setParcelData({ ...parcelData, ...formData });
    speak(language === 'en' ? 'Proceeding to pickup location' : 'پک اپ مقام کی طرف بڑھ رہے ہیں');
    setScreen('parcel-pickup');
  };

  const handleBack = () => {
    triggerHaptic('light');
    setScreen('home');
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
            aria-label={t.back}
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2} />
          </Button>
          <h1 
            className="text-white flex-1" 
            style={{ fontSize: accessibilityMode ? '28px' : '24px', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            {t.title}
          </h1>
          
          <div className="flex gap-3">
            <ReadAloudButton 
              message={language === 'en' 
                ? 'You are on the parcel details screen. Fill in sender and recipient information.' 
                : 'آپ پارسل کی تفصیلات کی اسکرین پر ہیں۔ بھیجنے والے اور وصول کنندہ کی معلومات بھریں۔'
              }
            />
            <QuickActionsButton />
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scroll-area">
        {/* Sender Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="gradient-card p-6 rounded-[24px] space-y-5"
          style={{ boxShadow: 'var(--shadow-md)' }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 gradient-emerald rounded-full flex items-center justify-center shadow-emerald">
              <MapPin className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-neutral-900 dark:text-white" style={{ fontSize: '20px', fontWeight: 700 }}>
              {t.senderInfo}
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.senderName}
              </label>
              <input
                type="text"
                value={formData.senderName}
                onChange={(e) => handleInputChange('senderName', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.senderPhone}
              </label>
              <input
                type="tel"
                value={formData.senderPhone}
                onChange={(e) => handleInputChange('senderPhone', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="03001234567"
              />
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.senderAddress}
              </label>
              <input
                type="text"
                value={formData.senderAddress}
                onChange={(e) => handleInputChange('senderAddress', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="Saddar Town, Karachi"
              />
            </div>
          </div>
        </motion.div>

        {/* Recipient Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="gradient-card p-6 rounded-[24px] space-y-5"
          style={{ boxShadow: 'var(--shadow-md)' }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-accent-red/10 dark:bg-accent-red/20 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-accent-red" strokeWidth={2} />
            </div>
            <h2 className="text-neutral-900 dark:text-white" style={{ fontSize: '20px', fontWeight: 700 }}>
              {t.recipientInfo}
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.recipientName}
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => handleInputChange('recipientName', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="Jane Smith"
              />
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.recipientPhone}
              </label>
              <input
                type="tel"
                value={formData.recipientPhone}
                onChange={(e) => handleInputChange('recipientPhone', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="03009876543"
              />
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.recipientAddress}
              </label>
              <input
                type="text"
                value={formData.recipientAddress}
                onChange={(e) => handleInputChange('recipientAddress', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="Gulshan-e-Iqbal, Karachi"
              />
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                {t.landmark}
              </label>
              <input
                type="text"
                value={formData.landmark}
                onChange={(e) => handleInputChange('landmark', e.target.value)}
                className="w-full px-5 py-4 bg-neutral-100 dark:bg-neutral-700 rounded-[16px] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-primary transition-all"
                style={{ fontSize: '16px' }}
                placeholder="Near City Mall"
              />
            </div>
          </div>
        </motion.div>

        {/* Insurance Option */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => {
            handleInputChange('insurance', !formData.insurance);
            triggerHaptic('light');
          }}
          className={`w-full gradient-card p-6 rounded-[24px] flex items-center gap-5 transition-all ${
            formData.insurance ? 'border-2 border-accent-gold shadow-gold' : 'border-2 border-transparent'
          }`}
          style={{ boxShadow: formData.insurance ? 'var(--shadow-gold)' : 'var(--shadow-md)' }}
        >
          <div className="w-12 h-12 bg-accent-gold/20 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-accent-gold" strokeWidth={2} />
          </div>
          <div className="flex-1 text-left">
            <p className="text-neutral-900 dark:text-white mb-1" style={{ fontSize: '18px', fontWeight: 700 }}>
              {t.insurance}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400" style={{ fontSize: '14px' }}>
              {t.insuranceDesc}
            </p>
          </div>
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
            formData.insurance ? 'bg-accent-gold border-accent-gold' : 'border-neutral-300'
          }`}>
            {formData.insurance && <div className="w-3 h-3 bg-white rounded-full" />}
          </div>
        </motion.button>
      </div>

      {/* Continue Button */}
      <div className="bg-white dark:bg-gray-800 px-6 py-5 shadow-2xl">
        <motion.button
          onClick={handleContinue}
          disabled={!formData.senderName || !formData.recipientName}
          className={`w-full py-5 rounded-[20px] flex items-center justify-center gap-2 transition-all ${
            formData.senderName && formData.recipientName
              ? 'gradient-emerald text-white shadow-emerald'
              : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-400 cursor-not-allowed'
          }`}
          style={{ minHeight: '64px', fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 700 }}
          whileHover={formData.senderName && formData.recipientName ? { scale: 1.02 } : {}}
          whileTap={formData.senderName && formData.recipientName ? { scale: 0.98 } : {}}
        >
          {t.continue}
        </motion.button>
      </div>
    </div>
  );
}
