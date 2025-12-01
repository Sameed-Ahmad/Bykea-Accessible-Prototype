import { useState } from 'react';
import { ArrowLeft, Package, Mic, Weight, Ruler, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';

interface ParcelDetailsScreenProps {
  accessibilityMode: boolean;
  darkMode?: boolean;
  onBack: () => void;
  onContinue: () => void;
}

export default function ParcelDetailsScreen({
  accessibilityMode,
  darkMode = false,
  onBack,
  onContinue,
}: ParcelDetailsScreenProps) {
  const [packageSize, setPackageSize] = useState('');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [recipientLandmark, setRecipientLandmark] = useState('');
  const [insurance, setInsurance] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const packageSizes = [
    { value: 'small', label: 'Small / چھوٹا', icon: '📦', description: 'Up to 2 kg' },
    { value: 'medium', label: 'Medium / درمیانہ', icon: '📦📦', description: 'Up to 5 kg' },
    { value: 'large', label: 'Large / بڑا', icon: '📦📦📦', description: 'Up to 10 kg' },
  ];

  const handleContinue = () => {
    if (!packageSize) {
      alert('⚠️ Please select package size');
      return;
    }
    if (!senderName || !senderPhone || !recipientName || !recipientPhone) {
      alert('⚠️ Please fill in all required fields (Sender and Recipient details)');
      return;
    }
    setShowConfirmDialog(true);
  };

  const confirmDetails = () => {
    if (accessibilityMode) {
      alert('🔊 Text-to-Speech: Parcel details confirmed');
      alert('📳 Haptic: Moving to location selection');
    }
    onContinue();
  };

  return (
    <div className={`h-full flex flex-col ${darkMode ? 'bg-[#121212]' : 'bg-[#E8F5E9]'}`}>
      {/* Header */}
      <div className={`flex items-center gap-3 px-4 py-4 ${
        darkMode ? 'bg-gray-800 border-[#00C853]' : 'bg-white border-[#008037]'
      } border-b-2`}>
        <button
          onClick={() => {
            if (accessibilityMode) alert('🔊 Text-to-Speech: Going back');
            onBack();
          }}
          className="p-2 rounded-lg hover:bg-[#E8F5E9] transition-colors"
          style={{ minWidth: '48px', minHeight: '48px' }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-[#008037]" />
        </button>
        <h1 className="flex-1 text-[#000000]" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
          Parcel Details / پارسل کی تفصیلات
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 overflow-y-auto">
        {/* Package Size Selection */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
            <Package className="w-5 h-5 text-[#008037]" />
            Package Size / پیکیج کا سائز
          </label>
          <div className="grid grid-cols-1 gap-3">
            {packageSizes.map((size) => (
              <button
                key={size.value}
                onClick={() => {
                  setPackageSize(size.value);
                  if (accessibilityMode) {
                    alert(`🔊 Text-to-Speech: ${size.label.split(' / ')[0]} selected`);
                    alert('📳 Haptic: Selection confirmed');
                  }
                }}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                  packageSize === size.value
                    ? 'border-[#008037] bg-[#008037] text-white'
                    : 'border-[#008037] bg-white text-[#000000] hover:bg-[#E8F5E9]'
                }`}
                style={{ minHeight: '72px' }}
                aria-label={`Select ${size.label}`}
                aria-pressed={packageSize === size.value}
              >
                <span style={{ fontSize: '32px' }}>{size.icon}</span>
                <div className="flex-1 text-left">
                  <p style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>{size.label}</p>
                  <p 
                    className={packageSize === size.value ? 'text-white/80' : 'text-[#000000]/70'} 
                    style={{ fontSize: '14px' }}
                  >
                    {size.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sender Information */}
        <div className="mb-6 bg-white rounded-xl p-4 border-2 border-[#008037]/30">
          <h3 className="text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
            👤 Sender Information / بھیجنے والے کی معلومات
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="text-[#000000] mb-1 block" style={{ fontSize: '14px' }}>Name / نام *</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Enter sender name"
                className="w-full px-4 py-3 border-2 border-[#008037] rounded-xl"
                style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
                aria-label="Sender name"
              />
            </div>
            
            <div className="flex gap-2">
              <input
                type="tel"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="Phone / فون نمبر *"
                className="flex-1 px-4 py-3 border-2 border-[#008037] rounded-xl"
                style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
                aria-label="Sender phone"
              />
              <button
                className="p-3 bg-[#FFD966] rounded-xl"
                style={{ minWidth: '48px', minHeight: '48px' }}
                aria-label="Voice input"
                onClick={() => {
                  if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
                  alert('🎤 Voice input for phone number');
                  setSenderPhone('+92 300 1234567');
                }}
              >
                <Mic className="w-5 h-5 text-[#000000]" />
              </button>
            </div>
          </div>
        </div>

        {/* Recipient Information */}
        <div className="mb-6 bg-white rounded-xl p-4 border-2 border-[#008037]/30">
          <h3 className="text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
            📍 Recipient Information / وصول کنند�� کی معلومات
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="text-[#000000] mb-1 block" style={{ fontSize: '14px' }}>Name / نام *</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Enter recipient name"
                className="w-full px-4 py-3 border-2 border-[#008037] rounded-xl"
                style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
                aria-label="Recipient name"
              />
            </div>
            
            <div className="flex gap-2">
              <input
                type="tel"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                placeholder="Phone / فون نمبر *"
                className="flex-1 px-4 py-3 border-2 border-[#008037] rounded-xl"
                style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
                aria-label="Recipient phone"
              />
              <button
                className="p-3 bg-[#FFD966] rounded-xl"
                style={{ minWidth: '48px', minHeight: '48px' }}
                aria-label="Voice input"
                onClick={() => {
                  if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
                  alert('🎤 Voice input for phone number');
                  setRecipientPhone('+92 321 9876543');
                }}
              >
                <Mic className="w-5 h-5 text-[#000000]" />
              </button>
            </div>

            <div>
              <label className="text-[#000000] mb-1 block" style={{ fontSize: '14px' }}>
                Nearest Landmark / قریبی نشان
              </label>
              <input
                type="text"
                value={recipientLandmark}
                onChange={(e) => setRecipientLandmark(e.target.value)}
                placeholder="e.g., Near Central Mosque"
                className="w-full px-4 py-3 border-2 border-[#008037] rounded-xl"
                style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '48px' }}
                aria-label="Nearest landmark"
              />
            </div>
          </div>
        </div>

        {/* Insurance Option */}
        <div className="mb-6 bg-white rounded-xl p-4 border-2 border-[#008037]/30">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={insurance}
              onChange={(e) => {
                setInsurance(e.target.checked);
                if (accessibilityMode) {
                  alert(`🔊 Text-to-Speech: Insurance ${e.target.checked ? 'enabled' : 'disabled'}`);
                  alert('📳 Haptic: Selection changed');
                }
              }}
              className="w-6 h-6 accent-[#008037]"
              style={{ minWidth: '24px', minHeight: '24px' }}
              aria-label="Add parcel insurance"
            />
            <div className="flex-1">
              <p className="text-[#000000]" style={{ fontSize: accessibilityMode ? '18px' : '16px' }}>
                📦 Add Insurance / انشورنس شامل کریں
              </p>
              <p className="text-[#000000]/70" style={{ fontSize: '14px' }}>
                Protect your parcel (Rs. 50 extra)
              </p>
            </div>
          </label>
        </div>

        {/* Weight Input */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-[#000000] mb-2" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
            <Weight className="w-5 h-5 text-[#008037]" />
            Weight (optional) / وزن (اختیاری)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter weight in kg"
              className="flex-1 px-4 py-3 border-2 border-[#008037] rounded-xl"
              style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '56px' }}
              aria-label="Enter parcel weight"
            />
            <button
              className="p-3 bg-[#FFD966] rounded-xl"
              style={{ minWidth: '56px', minHeight: '56px' }}
              aria-label="Voice input for weight"
              onClick={() => {
                if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
                alert('🎤 Voice input: Say the weight');
                setWeight('3');
              }}
            >
              <Mic className="w-5 h-5 text-[#000000]" />
            </button>
          </div>
        </div>

        {/* Notes/Instructions */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-[#000000] mb-2" style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>
            <FileText className="w-5 h-5 text-[#008037]" />
            Special Instructions / خاص ہدایات
          </label>
          <div className="flex flex-col gap-2">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any special instructions..."
              className="w-full px-4 py-3 border-2 border-[#008037] rounded-xl resize-none"
              style={{ fontSize: accessibilityMode ? '18px' : '16px', minHeight: '100px' }}
              rows={4}
              aria-label="Enter special instructions"
            />
            <button
              className="self-end p-3 bg-[#FFD966] rounded-xl"
              style={{ minWidth: '56px', minHeight: '48px' }}
              aria-label="Voice input for instructions"
              onClick={() => {
                if (accessibilityMode) alert('🔊 Text-to-Speech: Voice input activated');
                alert('🎤 Voice input: Say your instructions');
                setNotes('Handle with care');
              }}
            >
              <Mic className="w-5 h-5 text-[#000000]" />
            </button>
          </div>
        </div>

        {/* Quick Instructions */}
        <div className="bg-white rounded-xl p-4 border-2 border-[#008037]/30">
          <p className="text-[#000000] mb-2" style={{ fontSize: '16px' }}>
            Quick Instructions / فوری ہدایات
          </p>
          <div className="flex flex-wrap gap-2">
            {['Fragile', 'Handle with care', 'Call on arrival', 'Leave at gate'].map((instruction) => (
              <button
                key={instruction}
                onClick={() => {
                  setNotes(instruction);
                  if (accessibilityMode) alert(`🔊 Text-to-Speech: ${instruction} selected`);
                }}
                className="px-3 py-2 bg-[#E8F5E9] hover:bg-[#008037] hover:text-white rounded-lg transition-colors"
                style={{ fontSize: '14px', minHeight: '40px' }}
              >
                {instruction}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="px-6 py-4 bg-white border-t-2 border-[#008037]">
        <Button
          onClick={handleContinue}
          className="w-full bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
          style={{ minHeight: '56px', fontSize: accessibilityMode ? '20px' : '18px' }}
          aria-label="Continue to location selection"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          Continue / جاری رکھیں
        </Button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl border-2 border-[#008037] my-4">
            <h2 className="text-[#000000] mb-3" style={{ fontSize: accessibilityMode ? '22px' : '20px' }}>
              Confirm Parcel Details
              <br />
              <span style={{ fontSize: accessibilityMode ? '20px' : '18px' }}>پارسل کی تفصیلات کی تصدیق</span>
            </h2>
            <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
              <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                <strong>Size:</strong> {packageSize.charAt(0).toUpperCase() + packageSize.slice(1)}
              </p>
              <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                <strong>Sender:</strong> {senderName} ({senderPhone})
              </p>
              <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                <strong>Recipient:</strong> {recipientName} ({recipientPhone})
              </p>
              {recipientLandmark && (
                <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                  <strong>Landmark:</strong> {recipientLandmark}
                </p>
              )}
              {weight && (
                <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                  <strong>Weight:</strong> {weight} kg
                </p>
              )}
              {insurance && (
                <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                  <strong>Insurance:</strong> Yes (+Rs. 50)
                </p>
              )}
              {notes && (
                <p className="text-[#000000]" style={{ fontSize: '16px' }}>
                  <strong>Notes:</strong> {notes}
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowConfirmDialog(false)}
                variant="outline"
                className="flex-1 border-2 border-[#008037] text-[#008037] rounded-xl"
                style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                Change / تبدیل
              </Button>
              <Button
                onClick={confirmDetails}
                className="flex-1 bg-[#008037] hover:bg-[#006b2e] text-white rounded-xl"
                style={{ minHeight: '48px', fontSize: accessibilityMode ? '18px' : '16px' }}
              >
                Confirm / تصدیق
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}