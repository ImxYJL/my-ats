"use client";

import type { TextareaHTMLAttributes } from "react";
import { clsx } from "clsx";

const Textarea = ({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <textarea
      className={clsx(
        "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm",
        "focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  );
};

export default Textarea;
