import React, { useState, useEffect } from "react";

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps {
  id?: string;
  options: Option[];
  placeholder?: string;
  value?: string | number | null;
  defaultValue?: string | number;
  onChange: (value: string | number) => void;
  className?: string;
  disabled?: boolean;
}

const Select: React.FC<SelectProps> = ({
  id,
  options,
  placeholder = "Select an option",
  value,
  defaultValue = "",
  onChange,
  className = "",
  disabled = false,
}) => {
  // Manage the selected value for uncontrolled mode
  const [selectedValue, setSelectedValue] = useState<string | number>(defaultValue);

  // Use controlled value if provided, otherwise use internal state
  const currentValue = value !== undefined ? value : selectedValue;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    // Try to convert to number if the original option values are numbers
    const numericValue = Number(newValue);
    const finalValue = !isNaN(numericValue) && String(numericValue) === newValue ? numericValue : newValue;

    setSelectedValue(finalValue);
    onChange(finalValue);
  };

  return (
    <select
      id={id}
      disabled={disabled}
      className={`h-11 w-full appearance-none rounded-lg border border-gray-300  px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${currentValue
          ? "text-gray-800 dark:text-white/90"
          : "text-gray-400 dark:text-gray-400"
        } ${disabled ? "cursor-not-allowed opacity-50" : ""} ${className}`}
      value={String(currentValue)}
      onChange={handleChange}
    >
      {/* Placeholder option */}
      <option
        value=""
        disabled
        className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
      >
        {placeholder}
      </option>
      {/* Map over options */}
      {options.map((option) => (
        <option
          key={String(option.value)}
          value={String(option.value)}
          className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
        >
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
