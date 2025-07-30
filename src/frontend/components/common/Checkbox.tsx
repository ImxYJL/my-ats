import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {}

const Checkbox = ({ className, ...props }: CheckboxProps) => {
  return (
    <input
      type="checkbox"
      {...props}
      className={clsx(
        "w-5 h-5 rounded-md border-gray-300 text-white",
        "accent-[var(--primary)]",
        className
      )}
    />
  );
};

export default Checkbox;
