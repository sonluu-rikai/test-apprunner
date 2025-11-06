"use client";

import { cn } from "./utils";
import React from "react";

interface SelectableButtonProps {
  active?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  activeBgColor?: string;
  activeTextColor?: string;
  inactiveBgColor?: string;
  inactiveTextColor?: string;
  style?: React.CSSProperties;
}

export function SelectableButton({
  active = false,
  onClick,
  icon,
  children,
  className,
  style,
  activeBgColor = "#2563EB",
  activeTextColor = "#fff",
  inactiveBgColor = "transparent",
  inactiveTextColor = "#374151",
}: SelectableButtonProps) {
  const activeVisualClasses = active
    ? "ring-1 ring-gray-200 shadow-sm"
    : "";

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: active ? activeBgColor : inactiveBgColor,
        color: active ? activeTextColor : inactiveTextColor,
        ...style,
      }}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors hover:bg-gray-100",
        activeVisualClasses,
        className
      )}
    >
      {icon && (
        <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
      )}
      <span>{children}</span>
    </button>
  );
}
