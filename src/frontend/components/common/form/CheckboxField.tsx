import type { InputHTMLAttributes, ReactNode } from "react";
import FieldWrapper from "./FieldWrapper";
import Checkbox from "../Checkbox";

interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  id: string;
  label: string | ReactNode;
  required?: boolean;
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  errorMessage?: string;
}

const CheckboxField = ({
  id,
  label,
  checked,
  required,
  onCheckedChange,
  errorMessage,
  className,
  ...props
}: CheckboxFieldProps) => {
  return (
    <FieldWrapper id={id} errorMessage={errorMessage} className={className}>
      <div className="flex items-start gap-2">
        <Checkbox
          id={id}
          checked={checked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          {...props}
        />
        <label htmlFor={id} className="text-sm leading-5">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      </div>
    </FieldWrapper>
  );
};

export default CheckboxField;
