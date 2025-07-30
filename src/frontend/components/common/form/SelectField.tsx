import Select, { SelectProps } from "../Select";
import FieldWrapper from "./FieldWrapper";

interface SelectFieldProps extends SelectProps {
  label: string;
  required?: boolean;
  errorMessage?: string;
}

const SelectField = ({
  label,
  required = false,
  errorMessage,
  ...selectProps
}: SelectFieldProps) => {
  return (
    <FieldWrapper
      id={selectProps.id}
      label={label}
      required={required}
      errorMessage={errorMessage}
      className={selectProps.className}
    >
      <Select {...selectProps} />
    </FieldWrapper>
  );
};

export default SelectField;
