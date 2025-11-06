"use client";

import { useState, useEffect } from "react";

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (val: boolean) => void;
  className?: string;
}

export function Checkbox({
  label,
  checked: checkedProp,
  defaultChecked = false,
  onChange,
  className = "",
}: CheckboxProps) {
  const isControlled = typeof checkedProp === "boolean";
  const [internalChecked, setInternalChecked] = useState<boolean>(defaultChecked);
  useEffect(() => {
    if (!isControlled) setInternalChecked(defaultChecked);
  }, [defaultChecked, isControlled]);
  const checked = isControlled ? (checkedProp as boolean) : internalChecked;

  const toggle = () => {
    const newVal = !checked;
    if (!isControlled) setInternalChecked(newVal);
    onChange?.(newVal);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      role="checkbox"
      aria-checked={checked}
      className={`flex items-center gap-2 cursor-pointer select-none focus:outline-none ${className}`}
    >
      <div
        className={`h-4 w-4 border-2 rounded-sm flex items-center justify-center transition-all
          ${checked ? "bg-black" : "bg-white"}
        `}
      >
        {checked && (
          <span
            style={{ color: "var(--primary-foreground, #ffffff)" }}
            className="text-[15px] font-bold leading-none"
            aria-hidden="true"
          >
            ✓
          </span>
        )}
      </div>

      {label && <span className="text-sm text-gray-700">{label}</span>}
    </button>
  );
}

// Export as default for backward compatibility
export default Checkbox;
