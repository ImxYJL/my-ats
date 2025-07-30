import clsx from "clsx";
import FieldWrapper from "./FieldWrapper";
import type { TextareaHTMLAttributes } from "react";

interface TextareaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  required?: boolean;
  errorMessage?: string;
}

const TextareaField = ({
  id,
  label,
  required,
  errorMessage,
  className,
  ...props
}: TextareaFieldProps) => {
  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      errorMessage={errorMessage}
      className={className}
    >
      <textarea
        id={id}
        {...props}
        className={clsx(
          "w-full px-3 py-2 border rounded-md resize-none focus:outline-none focus:ring-1",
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

export default TextareaField;
