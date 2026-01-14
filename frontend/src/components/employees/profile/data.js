/**
 * Extended Employee Data
 * 
 * @description Rich employee biodata for profile system
 * This extends the basic employee data with profile information
 * 
 * @author Cerletic Automation
 */

// Extended employee profiles with full biodata
export const extendedEmployeeData = {
    1: {
        phone: '+1 (555) 100-0001',
        location: 'San Francisco, CA',
        bio: 'Visionary founder and CEO with 15+ years of experience in enterprise automation. Passionate about building tools that empower teams.',
        yearsOfExperience: 15,
        skills: ['Leadership', 'Strategy', 'Product Vision', 'Automation', 'AI/ML'],
        joinDate: '2020-01-01',
        employeeId: 'CRL-001',
        reportingTo: null,
        color: 'from-violet-500 to-purple-600',
        bgLight: 'bg-violet-50',
        borderColor: 'border-violet-200',
        textColor: 'text-violet-700',
        profileCompletion: 100,
    },
    2: {
        phone: '+1 (555) 100-0002',
        location: 'Austin, TX',
        bio: 'Full-stack developer specializing in React and Node.js. Love building scalable applications and mentoring junior developers.',
        yearsOfExperience: 6,
        skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
        joinDate: '2025-06-15',
        employeeId: 'CRL-002',
        reportingTo: 1,
        color: 'from-blue-500 to-cyan-600',
        bgLight: 'bg-blue-50',
        borderColor: 'border-blue-200',
        textColor: 'text-blue-700',
        profileCompletion: 85,
    },
    3: {
        phone: '+1 (555) 100-0003',
        location: 'New York, NY',
        bio: 'Creative UI/UX designer with a passion for creating beautiful and intuitive user experiences. Figma enthusiast.',
        yearsOfExperience: 4,
        skills: ['UI Design', 'UX Research', 'Figma', 'Prototyping', 'Design Systems'],
        joinDate: '2025-07-01',
        employeeId: 'CRL-003',
        reportingTo: 1,
        color: 'from-pink-500 to-rose-600',
        bgLight: 'bg-pink-50',
        borderColor: 'border-pink-200',
        textColor: 'text-pink-700',
        profileCompletion: 90,
    },
    4: {
        phone: '+1 (555) 100-0004',
        location: 'Chicago, IL',
        bio: 'Operations specialist focused on process optimization and team efficiency. Certified Scrum Master.',
        yearsOfExperience: 8,
        skills: ['Operations', 'Scrum', 'Process Optimization', 'Team Management', 'Jira'],
        joinDate: '2025-08-10',
        employeeId: 'CRL-004',
        reportingTo: 1,
        color: 'from-emerald-500 to-teal-600',
        bgLight: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        textColor: 'text-emerald-700',
        profileCompletion: 75,
    },
    5: {
        phone: '+1 (555) 100-0005',
        location: 'Seattle, WA',
        bio: 'Growth marketer with expertise in digital campaigns and content strategy. Data-driven decision maker.',
        yearsOfExperience: 5,
        skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics', 'Social Media'],
        joinDate: '2025-09-01',
        employeeId: 'CRL-005',
        reportingTo: 1,
        color: 'from-orange-500 to-amber-600',
        bgLight: 'bg-orange-50',
        borderColor: 'border-orange-200',
        textColor: 'text-orange-700',
        profileCompletion: 80,
    },
    6: {
        phone: '+1 (555) 100-0006',
        location: 'Denver, CO',
        bio: 'Sales professional with a track record of exceeding targets. Building relationships that last.',
        yearsOfExperience: 7,
        skills: ['B2B Sales', 'Negotiation', 'CRM', 'Client Relations', 'Presentations'],
        joinDate: '2025-10-15',
        employeeId: 'CRL-006',
        reportingTo: 1,
        color: 'from-indigo-500 to-blue-600',
        bgLight: 'bg-indigo-50',
        borderColor: 'border-indigo-200',
        textColor: 'text-indigo-700',
        profileCompletion: 60,
    },
};

// Default profile for new employees
export const defaultEmployeeProfile = {
    phone: '',
    location: '',
    bio: '',
    yearsOfExperience: 0,
    skills: [],
    joinDate: new Date().toISOString().split('T')[0],
    employeeId: '',
    reportingTo: 1,
    color: 'from-gray-500 to-slate-600',
    bgLight: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
    profileCompletion: 20,
};

// Color options for employees
export const employeeColors = [
    { color: 'from-violet-500 to-purple-600', bgLight: 'bg-violet-50', borderColor: 'border-violet-200', textColor: 'text-violet-700' },
    { color: 'from-blue-500 to-cyan-600', bgLight: 'bg-blue-50', borderColor: 'border-blue-200', textColor: 'text-blue-700' },
    { color: 'from-pink-500 to-rose-600', bgLight: 'bg-pink-50', borderColor: 'border-pink-200', textColor: 'text-pink-700' },
    { color: 'from-emerald-500 to-teal-600', bgLight: 'bg-emerald-50', borderColor: 'border-emerald-200', textColor: 'text-emerald-700' },
    { color: 'from-orange-500 to-amber-600', bgLight: 'bg-orange-50', borderColor: 'border-orange-200', textColor: 'text-orange-700' },
    { color: 'from-indigo-500 to-blue-600', bgLight: 'bg-indigo-50', borderColor: 'border-indigo-200', textColor: 'text-indigo-700' },
    { color: 'from-red-500 to-pink-600', bgLight: 'bg-red-50', borderColor: 'border-red-200', textColor: 'text-red-700' },
    { color: 'from-cyan-500 to-blue-600', bgLight: 'bg-cyan-50', borderColor: 'border-cyan-200', textColor: 'text-cyan-700' },
];
