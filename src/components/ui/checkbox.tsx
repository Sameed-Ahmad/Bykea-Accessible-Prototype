"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "./utils";

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
}

function Checkbox({
  checked = false,
  onCheckedChange,
  className,
  disabled = false,
}: CheckboxProps) {
  const handleClick = () => {
    if (!disabled && onCheckedChange) {
      onCheckedChange(!checked);
    }
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "peer border bg-white dark:bg-gray-800 size-4 shrink-0 rounded-[4px] border-gray-300 dark:border-gray-600 shadow-sm transition-all outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#008037] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center",
        checked && "bg-[#008037] dark:bg-[#00A045] border-[#008037] dark:border-[#00A045] text-white",
        className,
      )}
    >
      {checked && <Check className="size-3.5" />}
    </button>
  );
}

export { Checkbox };
