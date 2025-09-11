import React from 'react';

const Checkbox = React.forwardRef(({ id, label, className = "", ...props }, ref) => {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={id}
        ref={ref}
        className={`h-4 w-4 shrink-0 rounded-sm border border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      <label
        htmlFor={id}
        className={`text-sm font-medium leading-none text-gray-700 dark:text-gray-300 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className.includes('!text-white') ? '!text-white' : ''}`}
      >
        {label}
      </label>
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export { Checkbox };