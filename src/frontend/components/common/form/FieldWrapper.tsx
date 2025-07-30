import { clsx } from "clsx";

interface FieldWrapperProps {
  id?: string;
  label?: string;
  required?: boolean;
  errorMessage?: string;
  className?: string;
  children: React.ReactNode;
}

const FieldWrapper = ({
  id,
  label,
  required,
  errorMessage,
  className,
  children,
}: FieldWrapperProps) => {
  return (
    <div className={clsx("space-y-1", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium block">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}

      {children}

      {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default FieldWrapper;
