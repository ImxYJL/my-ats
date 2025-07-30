"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { Option } from "@/types/utils";

export interface SelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  placeholder?: string;
  className?: string;
  error?: boolean;
}

const Select = ({
  id,
  value,
  onChange,
  options,
  placeholder = "선택해주세요",
  className,
  error,
}: SelectProps) => {
  const [open, setOpen] = useState(false);
  const selectedLabel = options.find((opt) => opt.value === value)?.label ?? "";

  return (
    <div className={clsx("relative", className)}>
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={clsx(
          "w-full px-3 py-2 border rounded-md bg-white text-left text-sm",
          "hover:border-gray-400 focus:outline-none focus:ring-1",
          open && "ring-1",
          error ? "border-red-500" : "border-gray-300",
          "focus:border-[var(--primary)] focus:ring-[var(--primary)]",
          open && "ring-[var(--primary)] border-[var(--primary)]"
        )}
      >
        <span className={clsx(!value && "text-gray-400")}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown className="w-4 h-4 absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400" />
      </button>

      {open && (
        <ul
          className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-sm text-sm max-h-60 overflow-y-auto"
          onBlur={() => setOpen(false)}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              className={clsx(
                "px-3 py-2 hover:bg-gray-100 cursor-pointer",
                value === opt.value && "bg-gray-100"
              )}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Select;
