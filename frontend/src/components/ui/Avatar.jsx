/**
 * Avatar Component
 * 
 * @description User avatar with fallback
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Avatar sizes
 */
const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
};

/**
 * Avatar component
 */
export default function Avatar({
    src,
    alt,
    name,
    size = 'md',
    className,
    ...props
}) {
    // Get initials from name
    const getInitials = (name) => {
        if (!name) return '?';
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    // Generate consistent color based on name
    const getColor = (name) => {
        if (!name) return 'bg-gray-400';
        const colors = [
            'bg-primary-500',
            'bg-accent-500',
            'bg-green-500',
            'bg-yellow-500',
            'bg-red-500',
            'bg-indigo-500',
            'bg-pink-500',
            'bg-teal-500',
        ];
        const index = name.charCodeAt(0) % colors.length;
        return colors[index];
    };

    if (src) {
        return (
            <img
                src={src}
                alt={alt || name}
                className={clsx(
                    'rounded-full object-cover',
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }

    return (
        <div
            className={clsx(
                'rounded-full flex items-center justify-center font-medium text-white',
                sizes[size],
                getColor(name),
                className
            )}
            {...props}
        >
            {getInitials(name)}
        </div>
    );
}
