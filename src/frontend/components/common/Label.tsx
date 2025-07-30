interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
}

const Label = ({ children, htmlFor }: LabelProps) => (
  <label
    htmlFor={htmlFor}
    className="block mb-1 text-sm font-medium text-gray-800"
  >
    {children}
  </label>
);

export default Label;
