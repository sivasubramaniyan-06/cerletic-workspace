/**
 * Select Component
 * 
 * @description Reusable dropdown select
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Select component
 */
export default function Select({
    label,
    error,
    className,
    id,
    options = [],
    placeholder = 'Select an option',
    ...props
}) {
    const inputId = id || props.name;

    return (
        <div className={clsx('', className)}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                    {label}
                </label>
            )}
            <select
                id={inputId}
                className={clsx(
                    'w-full px-4 py-2.5 bg-white border rounded-lg',
                    'text-gray-900',
                    'focus:ring-2 focus:ring-offset-0',
                    'transition-all duration-200',
                    error
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-primary-500 focus:ring-primary-500/20'
                )}
                {...props}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-1.5 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}
