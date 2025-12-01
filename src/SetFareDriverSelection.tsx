import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState, useEffect } from 'react';
import { ArrowLeft, Star, MapPin, Check, X, SlidersHorizontal, RefreshCw, Car } from './Icons';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ReadAloudButton } from './ReadAloudButton';
import { QuickActionsButton } from './QuickActionsButton';

const translations = {
  en: {
    title: 'Set Fare & Select Driver',
    back: 'Back',
    yourFare: 'Your Fare',
    suggested: 'Suggested',
    driverBids: 'Driver Bids',
    accept: 'Accept',
    reject: 'Reject',
    distance: 'km away',
    filters: 'Filters',
    nearest: 'Nearest',
    bestRating: 'Best Rating',
    lowestFare: 'Lowest Fare',
    searching: 'Searching for drivers...',
    noDrivers: 'No drivers available',
    refreshDrivers: '🔄 Refresh Riders',
    refreshMessage: 'All drivers were rejected. Tap below to see new offers.',
    setFareFirst: 'Set your desired fare to see driver bids',
    updateFare: 'Update Fare',
    carModel: 'Car Model',
    carColor: 'Color',
  },
  ur: {
    title: 'کرایہ مقرر کریں اور ڈرائیور منتخب کریں',
    back: 'واپس',
    yourFare: 'آپ کا کرایہ',
    suggested: 'تجویز کردہ',
    driverBids: 'ڈرائیور کی پیشکش',
    accept: 'قبول کریں',
    reject: 'مسترد کریں',
    distance: 'کلومیٹر دور',
    filters: 'فلٹرز',
    nearest: 'قریب ترین',
    bestRating: 'بہترین درجہ بندی',
    lowestFare: 'کم سے کم کرایہ',
    searching: 'ڈرائیورز تلاش کر رہے ہیں...',
    noDrivers: 'کوئی ڈرائیور دستیاب نہیں',
    refreshDrivers: '🔄 ڈرائیورز تازہ کریں',
    refreshMessage: 'تمام ڈرائیورز مسترد کر دیے گئے۔ نئی پیشکشیں دیکھنے کے لیے نیچے ٹیپ کریں۔',
    setFareFirst: 'ڈرائیور کی پیشکشیں دیکھنے کے لیے اپنا کرایہ مقرر کریں',
    updateFare: 'کرایہ اپ ڈیٹ کریں',
    carModel: 'کار ماڈل',
    carColor: 'رنگ',
  },
};

const mockDrivers = [
  {
    id: 1,
    name: 'Ahmed Khan',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
    rating: 4.8,
    distance: '0.5',
    offer: 180,
    plate: 'KHI-1234',
    phone: '03001234567',
    carModel: 'Honda Civic',
    carColor: 'White',
  },
  {
    id: 2,
    name: 'Ali Hassan',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ali',
    rating: 4.9,
    distance: '0.8',
    offer: 170,
    plate: 'KHI-5678',
    phone: '03009876543',
    carModel: 'Toyota Corolla',
    carColor: 'Silver',
  },
  {
    id: 3,
    name: 'Bilal Shah',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    rating: 4.7,
    distance: '1.2',
    offer: 200,
    plate: 'KHI-9012',
    phone: '03011112222',
    carModel: 'Suzuki Alto',
    carColor: 'Red',
  },
  {
    id: 4,
    name: 'Kamran Ali',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kamran',
    rating: 4.6,
    distance: '1.5',
    offer: 190,
    plate: 'KHI-3456',
    phone: '03023334444',
    carModel: 'Honda City',
    carColor: 'Black',
  },
];

export function SetFareDriverSelection() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    rideData,
    setRideData,
  } = useAccessibility();

  const t = translations[language];
  const suggestedFare = rideData.fare || 200;
  const [fare, setFare] = useState(suggestedFare);
  const [fareConfirmed, setFareConfirmed] = useState(true); // Start with true to show initial bids
  const [drivers, setDrivers] = useState<typeof mockDrivers>(mockDrivers); // Show initial bids
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'fare'>('distance');

  const handleBack = () => {
    triggerHaptic('light');
    setScreen('vehicle');
  };

  const handleUpdateFare = () => {
    triggerHaptic('heavy');
    setFareConfirmed(true);
    setLoading(true);
    speak(language === 'en' ? `Updating fare to ${fare} rupees` : `کرایہ ${fare} روپے میں تبدیل کر رہے ہیں`);
    
    // Simulate driver search with updated offers based on new fare
    setTimeout(() => {
      const updatedDrivers = mockDrivers.map(driver => ({
        ...driver,
        offer: Math.round(fare + (Math.random() * 40 - 20)) // Vary offers around the set fare
      }));
      setDrivers(updatedDrivers);
      setLoading(false);
      speak(language === 'en' ? `Found ${updatedDrivers.length} drivers with new offers` : `${updatedDrivers.length} ڈرائیورز نئی پیشکشوں کے ساتھ ملے`);
    }, 2000);
  };

  const handleAcceptDriver = (driver: typeof mockDrivers[0]) => {
    triggerHaptic('heavy');
    speak(language === 'en' 
      ? `Driver ${driver.name} accepted. Searching for confirmation.` 
      : `ڈرائیور ${driver.name} قبول کیا۔ تصدیق کی تلاش میں۔`
    );
    setRideData({ ...rideData, driver, fare: driver.offer });
    setScreen('search');
  };

  const handleRejectDriver = (driver: typeof mockDrivers[0]) => {
    triggerHaptic('light');
    speak(language === 'en' ? `Driver ${driver.name} rejected` : `ڈرائیور ${driver.name} مسترد کیا`);
    const remainingDrivers = drivers.filter(d => d.id !== driver.id);
    setDrivers(remainingDrivers);
    
    if (remainingDrivers.length === 0) {
      setTimeout(() => {
        speak(language === 'en' 
          ? 'All drivers rejected. You can refresh to see new offers.' 
          : 'تمام ڈرائیورز مسترد کر دیے گئے۔ آپ نئی پیشکشیں دیکھنے کے لیے تازہ کر سکتے ہیں۔'
        );
      }, 500);
    }
  };

  const handleRefreshDrivers = () => {
    triggerHaptic('heavy');
    speak(language === 'en' ? 'Refreshing driver list' : 'ڈرائیور کی فہرست تازہ کر رہے ہیں');
    setLoading(true);
    
    setTimeout(() => {
      setDrivers(mockDrivers);
      setLoading(false);
      speak(language === 'en' ? `Found ${mockDrivers.length} new drivers` : `${mockDrivers.length} نئے ڈرائیورز ملے`);
    }, 2000);
  };

  const sortedDrivers = [...drivers].sort((a, b) => {
    if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'fare') return a.offer - b.offer;
    return 0;
  });

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#e8f5e9] to-[#c8e6c9] dark:bg-gray-900 flex flex-col">
      {/* Compact Header */}
      <div className="relative bg-gradient-to-r from-[#00a651] to-[#00833d] dark:bg-gray-800 px-6 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-4">
          <Button
            onClick={handleBack}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-2xl transition-all shadow-lg backdrop-blur-sm"
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label={t.back}
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2.5} />
          </Button>
          <h1 
            className="text-white flex-1 text-shadow" 
            style={{ fontSize: accessibilityMode ? '24px' : '20px', fontWeight: 700 }}
          >
            {t.title}
          </h1>
          
          <div className="flex gap-3">
            <ReadAloudButton 
              message={language === 'en' 
                ? `You are on the fare negotiation screen. Set your fare using the slider and select a driver from the list. Current fare is ${fare} rupees. ${drivers.length} drivers available.` 
                : `آپ کرایہ کی گفت و شنید کی اسکرین پر ہیں۔ سلائیڈر استعمال کرتے ہوئے اپنا کرایہ مقرر کریں اور فہرست سے ڈرائیور منتخب کریں۔ موجودہ کرایہ ${fare} روپے ہے۔ ${drivers.length} ڈرائیورز دستیاب ہیں۔`
              }
              className="relative"
            />
            <QuickActionsButton className="relative" />
          </div>
        </div>
      </div>

      {/* Compact Fare Setting Section - Reduced padding and spacing */}
      <div className="bg-white dark:bg-gray-800 px-6 py-3 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span 
            className="text-gray-700 dark:text-gray-300" 
            style={{ fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 600 }}
          >
            {t.yourFare}
          </span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={fare}
              onChange={(e) => {
                const newFare = parseInt(e.target.value) || suggestedFare;
                setFare(newFare);
                triggerHaptic('light');
              }}
              className="w-24 px-3 py-1.5 bg-[#e8f5e9] dark:bg-gray-700 rounded-xl border-2 border-[#00a651] text-center"
              style={{ 
                fontSize: accessibilityMode ? '20px' : '18px', 
                fontWeight: 700,
                color: '#00a651',
              }}
              aria-label={t.yourFare}
            />
            <span 
              className="text-[#00a651]" 
              style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 700 }}
            >
              PKR
            </span>
          </div>
        </div>
        
        <Slider
          value={[fare]}
          onValueChange={(value) => {
            setFare(value[0]);
            triggerHaptic('light');
          }}
          min={suggestedFare - 50}
          max={suggestedFare + 100}
          step={10}
          className="w-full mb-2"
          aria-label={t.yourFare}
        />
        
        <div className="flex justify-between mb-2">
          <span 
            className="text-gray-600 dark:text-gray-400" 
            style={{ fontSize: accessibilityMode ? '12px' : '11px', fontWeight: 600 }}
          >
            ₨{suggestedFare - 50}
          </span>
          <span 
            className="text-[#00a651] px-2 py-0.5 bg-[#00a651]/10 rounded-lg" 
            style={{ fontSize: accessibilityMode ? '12px' : '11px', fontWeight: 700 }}
          >
            {t.suggested}: ₨{suggestedFare}
          </span>
          <span 
            className="text-gray-600 dark:text-gray-400" 
            style={{ fontSize: accessibilityMode ? '12px' : '11px', fontWeight: 600 }}
          >
            ₨{suggestedFare + 100}
          </span>
        </div>

        <Button
          onClick={handleUpdateFare}
          className="w-full gradient-green text-white py-2.5 rounded-2xl shadow-colored-green transition-all hover:scale-[1.02]"
          style={{ minHeight: '48px', fontSize: accessibilityMode ? '16px' : '14px', fontWeight: 700 }}
        >
          {t.updateFare}
        </Button>
      </div>

      {/* Filters - Only show when fare is confirmed */}
      {fareConfirmed && (
        <div className="bg-white dark:bg-gray-800 px-6 py-3 shadow-md flex items-center gap-4 overflow-x-auto">
          <div className="w-10 h-10 gradient-green rounded-full flex items-center justify-center flex-shrink-0 shadow-colored-green">
            <SlidersHorizontal className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          {[
            { key: 'distance', label: t.nearest },
            { key: 'rating', label: t.bestRating },
            { key: 'fare', label: t.lowestFare },
          ].map((filter) => (
            <Button
              key={filter.key}
              onClick={() => {
                setSortBy(filter.key as any);
                triggerHaptic('light');
                speak(`${language === 'en' ? 'Sorted by' : 'ترتیب دیا'} ${filter.label}`);
              }}
              className={`px-5 py-2 rounded-2xl flex-shrink-0 transition-all ${
                sortBy === filter.key
                  ? 'gradient-green text-white shadow-colored-green'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-2 border-gray-300 dark:border-gray-600 hover:border-[#00a651] shadow-sm'
              }`}
              style={{ minHeight: '40px', fontSize: accessibilityMode ? '15px' : '13px', fontWeight: 600 }}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      )}

      {/* Driver Bids Section */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <h2 
          className="text-[#00a651] dark:text-[#00D454] mb-6" 
          style={{ fontSize: accessibilityMode ? '24px' : '20px', fontWeight: 700 }}
        >
          {t.driverBids}
        </h2>

        {!fareConfirmed ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div
              className="w-24 h-24 bg-[#00a651]/10 rounded-full flex items-center justify-center mb-6 animate-scale-in"
            >
              <span className="text-5xl">💰</span>
            </div>
            <p 
              className="text-gray-600 dark:text-gray-400 text-center" 
              style={{ fontSize: accessibilityMode ? '20px' : '18px', fontWeight: 600 }}
            >
              {t.setFareFirst}
            </p>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center h-48">
            <div
              className="w-20 h-20 border-4 border-[#00a651] border-t-transparent rounded-full animate-spin"
            />
            <p 
              className="text-gray-600 dark:text-gray-400 mt-6" 
              style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 600 }}
            >
              {t.searching}
            </p>
          </div>
        ) : sortedDrivers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 px-6">
            <div
              className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6 shadow-lg animate-scale-in"
            >
              <span className="text-6xl">🚫</span>
            </div>
            <p 
              className="text-gray-600 dark:text-gray-400 text-center mb-3" 
              style={{ fontSize: accessibilityMode ? '22px' : '18px', fontWeight: 700 }}
            >
              {t.noDrivers}
            </p>
            <p 
              className="text-gray-500 dark:text-gray-500 text-center mb-8" 
              style={{ fontSize: accessibilityMode ? '16px' : '14px' }}
            >
              {t.refreshMessage}
            </p>
            <button
              onClick={handleRefreshDrivers}
              className="gradient-green text-white px-10 py-4 rounded-2xl flex items-center gap-3 shadow-colored-green transition-all hover:scale-105 active:scale-95"
              style={{ minHeight: '56px', fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 700 }}
            >
              <RefreshCw className="w-6 h-6" strokeWidth={2.5} />
              {t.refreshDrivers}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {sortedDrivers.map((driver, index) => (
              <div
                key={driver.id}
                className="bg-white dark:bg-gray-800 rounded-3xl p-4 border-l-4 border-[#00a651] shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-3 mb-3">
                  {/* Avatar */}
                  <div 
                    className="relative w-16 h-16 rounded-full flex-shrink-0"
                    style={{ 
                      border: '3px solid #00a651',
                      boxShadow: '0 4px 16px rgba(0, 166, 81, 0.3)'
                    }}
                  >
                    <ImageWithFallback
                      src={driver.photo}
                      alt={driver.name}
                      className="w-full h-full rounded-full"
                    />
                  </div>

                  {/* Driver Info - Flexible Column */}
                  <div className="flex-1 min-w-0">
                    <h3 
                      className="text-[#00a651] dark:text-[#00D454] truncate" 
                      style={{ fontSize: accessibilityMode ? '18px' : '16px', fontWeight: 700 }}
                    >
                      {driver.name}
                    </h3>
                    
                    {/* Rating & Distance - Compact Row */}
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-[#ffc107]/20 rounded-full">
                        <Star className="w-3.5 h-3.5 text-[#ffc107] fill-[#ffc107]" strokeWidth={2} />
                        <span 
                          className="text-gray-700 dark:text-gray-300" 
                          style={{ fontSize: accessibilityMode ? '13px' : '11px', fontWeight: 700 }}
                        >
                          {driver.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">
                        <MapPin className="w-3.5 h-3.5 text-[#00a651]" strokeWidth={2.5} />
                        <span 
                          className="text-gray-600 dark:text-gray-400" 
                          style={{ fontSize: accessibilityMode ? '12px' : '10px', fontWeight: 600 }}
                        >
                          {driver.distance}km
                        </span>
                      </div>
                    </div>

                    {/* Car Details - Compact Row */}
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-[#e8f5e9] dark:bg-gray-700 rounded-full">
                        <Car className="w-3.5 h-3.5 text-[#00a651]" strokeWidth={2} />
                        <span 
                          className="text-gray-700 dark:text-gray-300" 
                          style={{ fontSize: accessibilityMode ? '12px' : '10px', fontWeight: 600 }}
                        >
                          {driver.carModel}
                        </span>
                      </div>
                      <div 
                        className="px-2 py-0.5 rounded-full" 
                        style={{ 
                          backgroundColor: driver.carColor.toLowerCase() === 'white' ? '#f5f5f5' : 
                                          driver.carColor.toLowerCase() === 'silver' ? '#c0c0c0' :
                                          driver.carColor.toLowerCase() === 'black' ? '#333333' :
                                          driver.carColor.toLowerCase() === 'red' ? '#ef4444' : '#94a3b8',
                          border: '2px solid #00a651'
                        }}
                      >
                        <span 
                          className="text-gray-800" 
                          style={{ 
                            fontSize: accessibilityMode ? '12px' : '10px', 
                            fontWeight: 600,
                            color: driver.carColor.toLowerCase() === 'black' ? 'white' : 'inherit'
                          }}
                        >
                          {driver.carColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Fare Price - Fixed Width */}
                  <div className="flex-shrink-0">
                    <div 
                      className="px-3 py-1.5 bg-[#e8f5e9] dark:bg-[#00a651]/20 rounded-2xl"
                      style={{ 
                        fontSize: accessibilityMode ? '18px' : '16px', 
                        fontWeight: 700,
                        color: '#00a651',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                        boxShadow: '0 2px 8px rgba(0, 166, 81, 0.2)',
                      }}
                    >
                      <div className="text-center">
                        <div style={{ fontSize: '10px' }}>PKR</div>
                        <div>{driver.offer}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    onClick={() => handleRejectDriver(driver)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2.5 rounded-2xl flex items-center justify-center gap-2 border-2 border-gray-300 dark:border-gray-600 shadow-sm transition-all"
                    style={{ minHeight: '44px', fontSize: accessibilityMode ? '15px' : '13px', fontWeight: 600 }}
                  >
                    <X className="w-4 h-4" strokeWidth={2.5} />
                    {t.reject}
                  </Button>
                  <Button
                    onClick={() => handleAcceptDriver(driver)}
                    className="flex-[1.5] gradient-green text-white py-2.5 rounded-2xl flex items-center justify-center gap-2 shadow-colored-green transition-all"
                    style={{ minHeight: '44px', fontSize: accessibilityMode ? '15px' : '13px', fontWeight: 700 }}
                  >
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                    {t.accept}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}