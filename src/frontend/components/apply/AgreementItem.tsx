"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CheckboxField } from "../common/form";
import { Button } from "../common";

interface AgreementItemProps {
  id: string;
  label: string;
  required?: boolean;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  children: React.ReactNode;
}

const AgreementItem = ({
  id,
  label,
  required = false,
  checked,
  onCheckedChange,
  children,
}: AgreementItemProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="py-4">
      <div className="flex items-start justify-between gap-2">
        <CheckboxField
          id={id}
          checked={checked}
          onCheckedChange={onCheckedChange}
          label={
            <span className="text-base font-medium">
              {label}
              {required && <span className="text-red-500"> *</span>}
            </span>
          }
        />
        <Button
          styleType="custom"
          onClick={() => setOpen((prev) => !prev)}
          className="p-1 text-gray-400"
        >
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </Button>
      </div>
      {open && (
        <div className="mt-4 bg-gray-50 p-4 rounded-md text-sm leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

export default AgreementItem;
