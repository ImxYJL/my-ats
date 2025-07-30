const Input = ({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={`w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[--primary] ${className}`}
    {...props}
  />
);

export default Input;
