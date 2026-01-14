/**
 * Badge Component
 * 
 * @description Reusable badge/tag component
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Badge variants
 */
const variants = {
    primary: 'bg-primary-100 text-primary-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    gray: 'bg-gray-100 text-gray-700',
    purple: 'bg-purple-100 text-purple-700',
};

const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
};

/**
 * Badge component
 */
export default function Badge({
    children,
    variant = 'gray',
    size = 'md',
    className,
    ...props
}) {
    return (
        <span
            className={clsx(
                'inline-flex items-center rounded-full font-medium',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
