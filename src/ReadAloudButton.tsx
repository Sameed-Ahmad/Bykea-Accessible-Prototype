import { Volume2 } from './Icons';
import { Button } from './ui/button';
import { useAccessibility } from '../contexts/AccessibilityContext';

interface ReadAloudButtonProps {
  message: string;
  className?: string;
}

export function ReadAloudButton({ message, className = '' }: ReadAloudButtonProps) {
  const { speak, triggerHaptic, accessibilityMode, language } = useAccessibility();

  const handleReadAloud = () => {
    triggerHaptic('light');
    speak(message);
  };

  const label = language === 'en' ? 'Read Aloud' : 'بلند آواز میں پڑھیں';

  return (
    <Button
      onClick={handleReadAloud}
      className={`bg-[#FFD966] hover:bg-[#FFED99] text-[#008037] p-3 rounded-full shadow-lg ${className}`}
      style={{ minWidth: '48px', minHeight: '48px' }}
      aria-label={label}
      title={label}
    >
      <Volume2 className="w-6 h-6" />
    </Button>
  );
}
