/**
 * Edit Employee Modal
 * 
 * @description Modal form for editing existing employees (Founder only)
 * @author Cerletic Automation
 */

'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

const departments = [
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Design', label: 'Design' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Sales', label: 'Sales' },
    { value: 'Operations', label: 'Operations' },
    { value: 'Executive', label: 'Executive' },
    { value: 'HR', label: 'Human Resources' },
    { value: 'Finance', label: 'Finance' },
];

const roles = [
    { value: 'employee', label: 'Employee' },
    { value: 'founder', label: 'Founder' },
];

export default function EditEmployeeModal({ isOpen, onClose, employee }) {
    const { updateEmployee } = useAppData();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'employee',
        department: '',
        status: 'active',
    });
    const [errors, setErrors] = useState({});

    // Load employee data when modal opens
    useEffect(() => {
        if (employee) {
            setFormData({
                name: employee.name || '',
                email: employee.email || '',
                role: employee.role || 'employee',
                department: employee.department || '',
                status: employee.status || 'active',
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
        if (!formData.department) newErrors.department = 'Department is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            updateEmployee(employee.id, formData);
            toast.success(`Employee "${formData.name}" updated successfully!`);
            onClose();
        } catch (error) {
            toast.error('Failed to update employee. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setErrors({});
        onClose();
    };

    if (!employee) return null;

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Edit Employee" size="md">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    error={errors.name}
                    required
                />

                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="employee@cerletic.com"
                    error={errors.email}
                    required
                />

                <div className="grid grid-cols-2 gap-4">
                    <Select
                        label="Role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        options={roles}
                    />

                    <Select
                        label="Department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        options={departments}
                        placeholder="Select department"
                        error={errors.department}
                    />
                </div>

                <Select
                    label="Status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={[
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' },
                    ]}
                />

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary" loading={loading}>
                        Save Changes
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
