"use client";

import * as React from "react";
import { cn } from "./utils";

interface SliderProps {
  value?: number[];
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number[]) => void;
  className?: string;
  disabled?: boolean;
}

function Slider({
  value,
  defaultValue = [0],
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  className,
  disabled = false,
}: SliderProps) {
  const [internalValue, setInternalValue] = React.useState<number[]>(
    value || defaultValue
  );

  React.useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = [Number(event.target.value)];
    setInternalValue(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  const currentValue = value !== undefined ? value[0] : internalValue[0];
  const percentage = ((currentValue - min) / (max - min)) * 100;

  return (
    <div
      className={cn(
        "relative flex w-full touch-none items-center select-none",
        disabled && "opacity-50",
        className
      )}
    >
      <div className="relative w-full h-4 flex items-center">
        <div className="absolute w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-[#008037] dark:bg-[#00A045]"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentValue}
          onChange={handleChange}
          disabled={disabled}
          className="absolute w-full h-4 opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
        <div
          className="absolute w-4 h-4 bg-white dark:bg-gray-100 border-2 border-[#008037] dark:border-[#00A045] rounded-full shadow-md transition-transform hover:scale-110 focus:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
}

export { Slider };
