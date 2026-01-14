/**
 * Employee Profile Page
 * 
 * @description View employee profile and stats
 * @author Cerletic Automation
 */

'use client';

import { useParams } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import EmployeeProfile from '@/components/employees/EmployeeProfile';

export default function EmployeeDetailPage() {
    const params = useParams();
    const employeeId = params.id;

    return (
        <MainLayout>
            <EmployeeProfile employeeId={employeeId} />
        </MainLayout>
    );
}
