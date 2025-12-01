import { useAccessibility } from "../contexts/AccessibilityContext";
import { useState } from "react";
import { Volume2, HelpCircle } from "./Icons";
import { Button } from "./ui/button";
import { HelpModal } from "./HelpModal";

const translations = {
  en: {
    title: "Bykea",
    bookRide: "Book Ride",
    sendParcel: "Send Parcel",
    voiceAssist: "Voice Assist",
    readAloud: "Read Aloud",
    darkMode: "Dark Mode",
    accessibilityMode: "Accessibility Mode",
    help: "Help",
  },
  ur: {
    title: "بائیکیا",
    bookRide: "سواری بک کریں",
    sendParcel: "پارسل بھیجیں",
    voiceAssist: "آواز سے مدد",
    readAloud: "بلند آواز میں پڑھیں",
    darkMode: "ڈارک موڈ",
    accessibilityMode: "رسائی موڈ",
    help: "مدد",
  },
};

export function HomeScreen() {
  const {
    language,
    accessibilityMode,
    triggerHaptic,
    speak,
    setScreen,
    voiceEnabled,
    setVoiceEnabled,
    darkMode,
    setDarkMode,
    toggleAccessibility,
    setLanguage,
  } = useAccessibility();

  const t = translations[language];
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const handleBookRide = () => {
    triggerHaptic("medium");
    speak(
      language === "en"
        ? "Book Ride selected"
        : "سواری بک کریں منتخب",
    );
    setScreen("pickup");
  };

  const handleSendParcel = () => {
    triggerHaptic("medium");
    speak(
      language === "en"
        ? "Send Parcel selected"
        : "پارسل بھیجیں منتخب",
    );
    setScreen("parcel-details");
  };

  const toggleLanguage = () => {
    triggerHaptic("light");
    const newLang = language === "en" ? "ur" : "en";
    setLanguage(newLang);
    speak(newLang === "en" ? "English selected" : "اردو منتخب");
  };

  const toggleVoice = () => {
    triggerHaptic("light");
    setVoiceEnabled(!voiceEnabled);
    speak(
      voiceEnabled
        ? language === "en"
          ? "Voice assist disabled"
          : "آواز سے مدد غیر فعال"
        : language === "en"
          ? "Voice assist enabled"
          : "آواز سے مدد فعال",
    );
  };

  const toggleDarkMode = () => {
    triggerHaptic("light");
    setDarkMode(!darkMode);
    speak(
      darkMode
        ? language === "en"
          ? "Light mode enabled"
          : "لائٹ موڈ فعال"
        : language === "en"
          ? "Dark mode enabled"
          : "ڈارک موڈ فعال",
    );
  };

  // SVG Icons as inline components
  const BikeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18.5" cy="17.5" r="3.5" />
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="15" cy="5" r="1" />
      <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
    </svg>
  );

  const PackageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );

  const AccessibilityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="4" r="2" />
      <path d="m16 8 1-4" />
      <path d="M8 8 7 4" />
      <path d="M12 8v4" />
      <path d="m8 12-2 4" />
      <path d="m16 12 2 4" />
      <path d="M12 12v6" />
      <path d="m10 18-1 3" />
      <path d="m14 18 1 3" />
    </svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );

  const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#e8f5e9] to-[#c8e6c9] dark:from-gray-900 dark:to-gray-800 flex flex-col">
      {/* Premium Top Bar with Gradient */}
      <div className="relative bg-gradient-to-r from-[#00a651] to-[#00833d] dark:bg-gray-800 px-6 py-6 shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 gradient-green rounded-full flex items-center justify-center shadow-[0_4px_16px_rgba(0,166,81,0.4)]"
              style={{
                boxShadow:
                  "inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 16px rgba(0, 166, 81, 0.4)",
              }}
            >
              <BikeIcon />
            </div>
            <div>
              <h1
                className="text-white text-shadow"
                style={{
                  fontSize: accessibilityMode ? "28px" : "24px",
                  fontWeight: 700,
                }}
              >
                {t.title}
              </h1>
            </div>
          </div>
          <Button
            onClick={toggleLanguage}
            className="bg-[#ffc107] hover:bg-[#ffca28] text-black px-6 py-3 rounded-2xl shadow-[0_4px_16px_rgba(255,193,7,0.4)] transition-all"
            style={{
              minWidth: "72px",
              minHeight: "56px",
              fontWeight: 700,
              fontSize: "18px",
            }}
            aria-label="Toggle Language"
          >
            {language === "en" ? "اردو" : "EN"}
          </Button>
        </div>

        {/* Premium Accessibility Toggle with Glassmorphism */}
        <div className="glassmorphism rounded-2xl px-6 py-4 shadow-[0_4px_12px_rgba(0,0,0,0.1)] mb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
                <AccessibilityIcon />
              </div>
              <span
                className="text-white"
                style={{
                  fontSize: accessibilityMode ? "20px" : "18px",
                  fontWeight: 600,
                }}
              >
                {t.accessibilityMode} ♿
              </span>
            </div>
            <button
              onClick={toggleAccessibility}
              className={`relative w-16 h-8 rounded-full transition-colors shadow-inner ${
                accessibilityMode
                  ? "bg-[#ffc107]"
                  : "bg-white/30"
              }`}
              style={{ minWidth: "64px", minHeight: "36px" }}
              aria-label={t.accessibilityMode}
              aria-checked={accessibilityMode}
              role="switch"
            >
              <div
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg toggle-switch"
                style={{
                  transform: accessibilityMode ? 'translateX(36px)' : 'translateX(4px)',
                  transition: 'transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)'
                }}
              />
            </button>
          </div>
        </div>

        {/* Help & Voice Assist Row */}
        <div className="flex gap-3">
          <button
            onClick={() => {
              triggerHaptic("medium");
              setIsHelpModalOpen(true);
              speak(
                language === "en"
                  ? "Opening help and support"
                  : "مدد اور سپورٹ کھول رہے ہیں",
              );
            }}
            className="flex-1 glassmorphism rounded-2xl px-4 py-3 flex items-center gap-3 hover:bg-white/20 transition-all shadow-md"
          >
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>
              {t.help}
            </span>
          </button>
          
          <button
            onClick={toggleVoice}
            className="flex-1 glassmorphism rounded-2xl px-4 py-3 flex items-center gap-3 hover:bg-white/20 transition-all shadow-md"
          >
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>
              {t.voiceAssist}
            </span>
          </button>
        </div>
      </div>

      {/* Premium Main Content with Dramatic Cards */}
      <div className="flex-1 px-6 py-8 space-y-5 overflow-y-auto">
        {/* Book Ride Card */}
        <button
          onClick={handleBookRide}
          className="w-full bg-white dark:bg-gray-800 rounded-3xl p-6 flex items-center gap-5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_32px_rgba(0,166,81,0.25)] transition-all border-2 border-transparent hover:border-[#00a651] card-hover"
        >
          <div className="w-16 h-16 gradient-green rounded-2xl flex items-center justify-center shadow-md">
            <BikeIcon />
          </div>
          <div className="flex-1 text-left">
            <h3
              className="text-gray-900 dark:text-white mb-1"
              style={{
                fontSize: accessibilityMode ? "22px" : "20px",
                fontWeight: 700,
              }}
            >
              {t.bookRide}
            </h3>
            <p
              className="text-gray-600 dark:text-gray-400"
              style={{
                fontSize: accessibilityMode ? "15px" : "14px",
              }}
            >
              {language === "en"
                ? "Fast and affordable rides"
                : "تیز اور سستی سواریاں"}
            </p>
          </div>
        </button>

        {/* Send Parcel Card */}
        <button
          onClick={handleSendParcel}
          className="w-full bg-white dark:bg-gray-800 rounded-3xl p-6 flex items-center gap-5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_32px_rgba(0,166,81,0.25)] transition-all border-2 border-transparent hover:border-[#00a651] card-hover"
        >
          <div className="w-16 h-16 gradient-green rounded-2xl flex items-center justify-center shadow-md">
            <PackageIcon />
          </div>
          <div className="flex-1 text-left">
            <h3
              className="text-gray-900 dark:text-white mb-1"
              style={{
                fontSize: accessibilityMode ? "22px" : "20px",
                fontWeight: 700,
              }}
            >
              {t.sendParcel}
            </h3>
            <p
              className="text-gray-600 dark:text-gray-400"
              style={{
                fontSize: accessibilityMode ? "15px" : "14px",
              }}
            >
              {language === "en"
                ? "Reliable parcel delivery"
                : "قابل اعتماد پارسل ڈیلیوری"}
            </p>
          </div>
        </button>

        {/* Quick Settings Row */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          <button
            onClick={toggleVoice}
            className={`p-4 rounded-2xl shadow-md transition-all ${
              voiceEnabled
                ? "bg-[#00a651] dark:bg-[#00D454] text-white"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            }`}
          >
            <Volume2
              className="w-6 h-6 mx-auto mb-2"
              strokeWidth={2.5}
            />
            <p style={{ fontSize: "11px", fontWeight: 600 }}>
              {t.readAloud}
            </p>
          </button>

          <button
            onClick={toggleDarkMode}
            className={`p-4 rounded-2xl shadow-md transition-all ${
              darkMode
                ? "bg-gray-800 dark:bg-gray-700 text-white"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            }`}
          >
            {darkMode ? (
              <MoonIcon />
            ) : (
              <SunIcon />
            )}
            <p style={{ fontSize: "11px", fontWeight: 600 }}>
              {t.darkMode}
            </p>
          </button>
        </div>
      </div>

      {/* Help Modal */}
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />

      <style>{`
        .card-hover {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .card-hover:hover {
          transform: scale(1.02) translateY(-4px);
        }
        
        .card-hover:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  );
}