/**
 * Card Component
 * 
 * @description Reusable card container
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Card component
 */
export default function Card({
    children,
    className,
    hover = false,
    padding = true,
    ...props
}) {
    return (
        <div
            className={clsx(
                'bg-white rounded-xl shadow-soft transition-all duration-200',
                padding && 'p-6',
                hover && 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/**
 * Card Header component
 */
Card.Header = function CardHeader({ children, className }) {
    return (
        <div className={clsx('mb-4', className)}>
            {children}
        </div>
    );
};

/**
 * Card Title component
 */
Card.Title = function CardTitle({ children, className }) {
    return (
        <h3 className={clsx('text-lg font-semibold text-gray-900', className)}>
            {children}
        </h3>
    );
};

/**
 * Card Body component
 */
Card.Body = function CardBody({ children, className }) {
    return (
        <div className={clsx('', className)}>
            {children}
        </div>
    );
};
