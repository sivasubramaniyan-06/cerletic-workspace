/**
 * Complete Employee Profile Data
 * 
 * @description Extended employee profile schema for company internal portal
 * Includes personal, address, professional, and career history data
 * 
 * @author Cerletic Automation
 */

// Complete profile schema
export const completeProfileData = {
    1: {
        // Basic Information
        basic: {
            fullName: 'Alex Cerletic',
            dateOfBirth: '1985-03-15',
            gender: 'Male',
            phone: '+1 (555) 100-0001',
            alternateEmail: 'alex.personal@email.com',
        },
        // Address Information
        address: {
            current: {
                street: '123 Tech Boulevard, Suite 500',
                city: 'San Francisco',
                state: 'California',
                country: 'United States',
                pincode: '94105',
            },
            permanent: {
                street: '456 Home Street',
                city: 'Palo Alto',
                state: 'California',
                country: 'United States',
                pincode: '94301',
            },
            sameAsCurrent: false,
        },
        // Professional Information
        professional: {
            totalExperience: { years: 15, months: 6 },
            domains: ['Enterprise Software', 'Automation', 'AI/ML', 'Cloud Computing'],
            primarySkills: ['Leadership', 'Strategy', 'Product Vision', 'Team Building'],
            secondarySkills: ['Python', 'JavaScript', 'System Design', 'Public Speaking'],
            certifications: ['AWS Solutions Architect', 'PMP Certified', 'Scrum Master'],
            tools: ['Jira', 'Confluence', 'Figma', 'VS Code', 'GitHub', 'Slack'],
        },
        // Career History
        careerHistory: [
            {
                id: 1,
                company: 'TechCorp Inc.',
                role: 'VP of Engineering',
                duration: { from: '2018-01', to: '2020-01' },
                description: 'Led a team of 50+ engineers building enterprise solutions.',
                achievements: ['Scaled team from 20 to 50+', 'Launched 3 major products'],
            },
            {
                id: 2,
                company: 'StartupXYZ',
                role: 'CTO',
                duration: { from: '2015-06', to: '2017-12' },
                description: 'Built the technical foundation and engineering culture.',
                achievements: ['Raised Series A funding', 'Built MVP in 3 months'],
            },
        ],
        // Meta
        profileColor: 'from-violet-500 to-purple-600',
        bgLight: 'bg-violet-50',
        borderColor: 'border-violet-200',
        textColor: 'text-violet-700',
        lastUpdated: '2026-01-10T14:30:00Z',
    },
    2: {
        basic: {
            fullName: 'John Developer',
            dateOfBirth: '1992-08-22',
            gender: 'Male',
            phone: '+1 (555) 100-0002',
            alternateEmail: 'john.dev@email.com',
        },
        address: {
            current: {
                street: '789 Developer Lane',
                city: 'Austin',
                state: 'Texas',
                country: 'United States',
                pincode: '78701',
            },
            permanent: {
                street: '789 Developer Lane',
                city: 'Austin',
                state: 'Texas',
                country: 'United States',
                pincode: '78701',
            },
            sameAsCurrent: true,
        },
        professional: {
            totalExperience: { years: 6, months: 3 },
            domains: ['Web Development', 'API Design', 'Cloud Services'],
            primarySkills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
            secondarySkills: ['Python', 'Docker', 'Kubernetes', 'GraphQL'],
            certifications: ['AWS Developer Associate', 'MongoDB Developer'],
            tools: ['VS Code', 'Git', 'Docker', 'Postman', 'Figma'],
        },
        careerHistory: [
            {
                id: 1,
                company: 'WebTech Solutions',
                role: 'Senior Developer',
                duration: { from: '2022-03', to: '2025-06' },
                description: 'Led frontend development for SaaS products.',
                achievements: ['Reduced load time by 40%', 'Mentored 3 junior developers'],
            },
            {
                id: 2,
                company: 'Digital Agency',
                role: 'Full Stack Developer',
                duration: { from: '2019-06', to: '2022-02' },
                description: 'Built client websites and web applications.',
                achievements: ['Delivered 20+ client projects', 'Introduced CI/CD pipeline'],
            },
        ],
        profileColor: 'from-blue-500 to-cyan-600',
        bgLight: 'bg-blue-50',
        borderColor: 'border-blue-200',
        textColor: 'text-blue-700',
        lastUpdated: '2026-01-09T10:15:00Z',
    },
    3: {
        basic: {
            fullName: 'Sarah Designer',
            dateOfBirth: '1994-11-05',
            gender: 'Female',
            phone: '+1 (555) 100-0003',
            alternateEmail: 'sarah.design@email.com',
        },
        address: {
            current: {
                street: '321 Creative Avenue',
                city: 'New York',
                state: 'New York',
                country: 'United States',
                pincode: '10001',
            },
            permanent: {
                street: '654 Art Street',
                city: 'Brooklyn',
                state: 'New York',
                country: 'United States',
                pincode: '11201',
            },
            sameAsCurrent: false,
        },
        professional: {
            totalExperience: { years: 4, months: 8 },
            domains: ['UI/UX Design', 'Brand Design', 'Product Design'],
            primarySkills: ['UI Design', 'UX Research', 'Figma', 'Design Systems'],
            secondarySkills: ['HTML/CSS', 'Prototyping', 'Animation', 'Illustration'],
            certifications: ['Google UX Design Certificate', 'Figma Professional'],
            tools: ['Figma', 'Sketch', 'Adobe XD', 'Principle', 'Framer'],
        },
        careerHistory: [
            {
                id: 1,
                company: 'Design Studio NYC',
                role: 'Senior UI Designer',
                duration: { from: '2023-01', to: '2025-07' },
                description: 'Created design systems and led UI projects.',
                achievements: ['Built company design system', 'Won 2 design awards'],
            },
        ],
        profileColor: 'from-pink-500 to-rose-600',
        bgLight: 'bg-pink-50',
        borderColor: 'border-pink-200',
        textColor: 'text-pink-700',
        lastUpdated: '2026-01-08T16:45:00Z',
    },
    4: {
        basic: {
            fullName: 'Mike Operations',
            dateOfBirth: '1988-04-12',
            gender: 'Male',
            phone: '+1 (555) 100-0004',
            alternateEmail: 'mike.ops@email.com',
        },
        address: {
            current: {
                street: '555 Business Park',
                city: 'Chicago',
                state: 'Illinois',
                country: 'United States',
                pincode: '60601',
            },
            permanent: {
                street: '555 Business Park',
                city: 'Chicago',
                state: 'Illinois',
                country: 'United States',
                pincode: '60601',
            },
            sameAsCurrent: true,
        },
        professional: {
            totalExperience: { years: 8, months: 2 },
            domains: ['Operations', 'Process Improvement', 'Team Management'],
            primarySkills: ['Scrum', 'Process Optimization', 'Team Leadership', 'Jira'],
            secondarySkills: ['Data Analysis', 'Reporting', 'Stakeholder Management'],
            certifications: ['Scrum Master', 'Six Sigma Green Belt', 'PMP'],
            tools: ['Jira', 'Monday.com', 'Asana', 'Excel', 'Power BI'],
        },
        careerHistory: [
            {
                id: 1,
                company: 'Operations Pro Inc.',
                role: 'Operations Manager',
                duration: { from: '2020-06', to: '2025-08' },
                description: 'Managed operations for a 200-person organization.',
                achievements: ['Reduced costs by 25%', 'Improved efficiency by 40%'],
            },
        ],
        profileColor: 'from-emerald-500 to-teal-600',
        bgLight: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        textColor: 'text-emerald-700',
        lastUpdated: '2026-01-07T09:20:00Z',
    },
    5: {
        basic: {
            fullName: 'Emma Marketing',
            dateOfBirth: '1991-07-28',
            gender: 'Female',
            phone: '+1 (555) 100-0005',
            alternateEmail: 'emma.mkt@email.com',
        },
        address: {
            current: {
                street: '888 Marketing Plaza',
                city: 'Seattle',
                state: 'Washington',
                country: 'United States',
                pincode: '98101',
            },
            permanent: {
                street: '888 Marketing Plaza',
                city: 'Seattle',
                state: 'Washington',
                country: 'United States',
                pincode: '98101',
            },
            sameAsCurrent: true,
        },
        professional: {
            totalExperience: { years: 5, months: 4 },
            domains: ['Digital Marketing', 'Content Strategy', 'Growth'],
            primarySkills: ['SEO', 'Content Marketing', 'Analytics', 'Social Media'],
            secondarySkills: ['Copywriting', 'Email Marketing', 'PPC', 'Video'],
            certifications: ['Google Analytics', 'HubSpot Inbound Marketing'],
            tools: ['Google Analytics', 'SEMrush', 'HubSpot', 'Mailchimp', 'Canva'],
        },
        careerHistory: [],
        profileColor: 'from-orange-500 to-amber-600',
        bgLight: 'bg-orange-50',
        borderColor: 'border-orange-200',
        textColor: 'text-orange-700',
        lastUpdated: '2026-01-06T11:00:00Z',
    },
    6: {
        basic: {
            fullName: 'Tom Sales',
            dateOfBirth: '1989-02-14',
            gender: 'Male',
            phone: '+1 (555) 100-0006',
            alternateEmail: 'tom.sales@email.com',
        },
        address: {
            current: {
                street: '999 Commerce Street',
                city: 'Denver',
                state: 'Colorado',
                country: 'United States',
                pincode: '80202',
            },
            permanent: {
                street: '999 Commerce Street',
                city: 'Denver',
                state: 'Colorado',
                country: 'United States',
                pincode: '80202',
            },
            sameAsCurrent: true,
        },
        professional: {
            totalExperience: { years: 7, months: 0 },
            domains: ['B2B Sales', 'Account Management', 'Business Development'],
            primarySkills: ['Negotiation', 'Client Relations', 'Presentations', 'CRM'],
            secondarySkills: ['Lead Generation', 'Cold Calling', 'Networking'],
            certifications: ['Salesforce Certified', 'Sandler Sales Training'],
            tools: ['Salesforce', 'HubSpot CRM', 'LinkedIn Sales Navigator', 'Zoom'],
        },
        careerHistory: [],
        profileColor: 'from-indigo-500 to-blue-600',
        bgLight: 'bg-indigo-50',
        borderColor: 'border-indigo-200',
        textColor: 'text-indigo-700',
        lastUpdated: null,
    },
};

// Default profile template
export const defaultCompleteProfile = {
    basic: {
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phone: '',
        alternateEmail: '',
    },
    address: {
        current: { street: '', city: '', state: '', country: '', pincode: '' },
        permanent: { street: '', city: '', state: '', country: '', pincode: '' },
        sameAsCurrent: true,
    },
    professional: {
        totalExperience: { years: 0, months: 0 },
        domains: [],
        primarySkills: [],
        secondarySkills: [],
        certifications: [],
        tools: [],
    },
    careerHistory: [],
    profileColor: 'from-gray-500 to-slate-600',
    bgLight: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
    lastUpdated: null,
};

// Available domains for selection
export const availableDomains = [
    'Web Development', 'Mobile Development', 'API Design', 'Cloud Services',
    'DevOps', 'Data Science', 'AI/ML', 'UI/UX Design', 'Product Design',
    'Digital Marketing', 'Content Strategy', 'SEO', 'Sales', 'Operations',
    'Enterprise Software', 'Automation', 'Security', 'QA Testing',
];

// Calculate profile completion
export function calculateProfileCompletion(profile, baseEmployee) {
    const checks = [
        !!baseEmployee?.name,
        !!baseEmployee?.email,
        !!profile?.basic?.phone,
        !!profile?.basic?.dateOfBirth,
        !!profile?.address?.current?.city,
        profile?.professional?.primarySkills?.length > 0,
        profile?.professional?.domains?.length > 0,
        profile?.professional?.totalExperience?.years > 0,
        profile?.professional?.certifications?.length > 0,
        profile?.careerHistory?.length > 0,
    ];

    const completed = checks.filter(Boolean).length;
    return Math.round((completed / checks.length) * 100);
}
