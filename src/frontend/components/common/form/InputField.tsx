import clsx from "clsx";
import FieldWrapper from "./FieldWrapper";
import type { InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  required?: boolean;
  errorMessage?: string;
}

const InputField = ({
  id,
  label,
  required,
  errorMessage,
  className,
  ...props
}: InputFieldProps) => {
  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      errorMessage={errorMessage}
      className={className}
    >
      <input
        id={id}
        {...props}
        className={clsx(
          "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1",
          {
            "border-gray-300": !errorMessage,
            "border-red-500": !!errorMessage,
          },
          "focus:border-[var(--primary)] focus:ring-[var(--primary)]"
        )}
      />
    </FieldWrapper>
  );
};

export default InputField;
