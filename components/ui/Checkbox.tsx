import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
    id?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
    label,
    id,
    className = '',
    ...props
}) => {
    const checkboxId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className={`flex items-start gap-3 ${className}`}>
            <input
                type="checkbox"
                id={checkboxId}
                className="
          mt-1 h-5 w-5 rounded border-gray-300
          text-primary
          focus:ring-2 focus:ring-primary focus:ring-offset-2
          transition-all duration-200
          cursor-pointer
          accent-primary
        "
                {...props}
            />
            <label
                htmlFor={checkboxId}
                className="text-sm text-textDark dark:text-textLight cursor-pointer select-none"
            >
                {label}
            </label>
        </div>
    );
};

export default Checkbox;
