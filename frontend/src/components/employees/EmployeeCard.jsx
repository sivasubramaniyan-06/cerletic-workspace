/**
 * Employee Card Component
 * 
 * @author Cerletic Automation
 */

import Link from 'next/link';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

export default function EmployeeCard({ employee }) {
    return (
        <Link
            href={`/employees/${employee.id}`}
            className="card card-hover flex items-center gap-4"
        >
            <Avatar name={employee.name} size="lg" />
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                    {employee.role === 'founder' && (
                        <Badge variant="primary" size="sm">Founder</Badge>
                    )}
                </div>
                <p className="text-sm text-gray-600">{employee.email}</p>
                <p className="text-sm text-gray-500">{employee.department}</p>
            </div>
        </Link>
    );
}
