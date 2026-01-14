/**
 * Table Component
 * 
 * @description Reusable data table
 * @author Cerletic Automation
 */

import { clsx } from 'clsx';

/**
 * Table container
 */
export default function Table({ children, className }) {
    return (
        <div className={clsx('overflow-x-auto', className)}>
            <table className="min-w-full divide-y divide-gray-200">
                {children}
            </table>
        </div>
    );
}

/**
 * Table Head
 */
Table.Head = function TableHead({ children }) {
    return (
        <thead className="bg-gray-50">
            {children}
        </thead>
    );
};

/**
 * Table Body
 */
Table.Body = function TableBody({ children }) {
    return (
        <tbody className="bg-white divide-y divide-gray-200">
            {children}
        </tbody>
    );
};

/**
 * Table Row
 */
Table.Row = function TableRow({ children, className, onClick }) {
    return (
        <tr
            className={clsx(
                onClick && 'cursor-pointer hover:bg-gray-50',
                className
            )}
            onClick={onClick}
        >
            {children}
        </tr>
    );
};

/**
 * Table Header Cell
 */
Table.Th = function TableTh({ children, className }) {
    return (
        <th
            className={clsx(
                'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
                className
            )}
        >
            {children}
        </th>
    );
};

/**
 * Table Data Cell
 */
Table.Td = function TableTd({ children, className }) {
    return (
        <td className={clsx('px-6 py-4 whitespace-nowrap', className)}>
            {children}
        </td>
    );
};
