/**
 * Loading Component
 * 
 * @description Loading spinner and skeleton components
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Spinner component
 */
export default function Loading({ size = 'md', className }) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    return (
        <div className={clsx('flex items-center justify-center', className)}>
            <div
                className={clsx(
                    'animate-spin rounded-full border-2 border-gray-200 border-t-primary-600',
                    sizes[size]
                )}
            />
        </div>
    );
}

/**
 * Full page loader
 */
Loading.Page = function PageLoader() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <Loading size="lg" />
                <p className="mt-4 text-gray-600">Loading...</p>
            </div>
        </div>
    );
};

/**
 * Skeleton loader for content
 */
Loading.Skeleton = function Skeleton({ className, ...props }) {
    return (
        <div
            className={clsx(
                'animate-pulse bg-gray-200 rounded',
                className
            )}
            {...props}
        />
    );
};

/**
 * Card skeleton
 */
Loading.CardSkeleton = function CardSkeleton() {
    return (
        <div className="card">
            <Loading.Skeleton className="h-4 w-3/4 mb-4" />
            <Loading.Skeleton className="h-3 w-full mb-2" />
            <Loading.Skeleton className="h-3 w-5/6" />
        </div>
    );
};
