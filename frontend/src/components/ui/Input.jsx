/**
 * Input Component
 * 
 * @description Reusable form input
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Input component
 */
export default function Input({
    label,
    error,
    className,
    id,
    type = 'text',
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
            <input
                id={inputId}
                type={type}
                className={clsx(
                    'w-full px-4 py-2.5 bg-white border rounded-lg',
                    'text-gray-900 placeholder-gray-400',
                    'focus:ring-2 focus:ring-offset-0',
                    'transition-all duration-200',
                    error
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-primary-500 focus:ring-primary-500/20'
                )}
                {...props}
            />
            {error && (
                <p className="mt-1.5 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}

/**
 * Textarea component
 */
export function Textarea({
    label,
    error,
    className,
    id,
    rows = 4,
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
            <textarea
                id={inputId}
                rows={rows}
                className={clsx(
                    'w-full px-4 py-2.5 bg-white border rounded-lg',
                    'text-gray-900 placeholder-gray-400',
                    'focus:ring-2 focus:ring-offset-0',
                    'transition-all duration-200 resize-none',
                    error
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-primary-500 focus:ring-primary-500/20'
                )}
                {...props}
            />
            {error && (
                <p className="mt-1.5 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}
