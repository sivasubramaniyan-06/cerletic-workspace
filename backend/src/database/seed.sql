-- ============================================
-- Cerletic Workspace - Seed Data
-- ============================================
-- Sample data for development and testing
-- 
-- Author: Cerletic Automation
-- Version: 1.0.0
-- ============================================

-- ============================================
-- EMPLOYEES (1 Founder + 5 Employees)
-- ============================================

INSERT INTO employees (email, name, role, department) VALUES
-- Founder (always ID 1)
('founder@cerletic.com', 'Alex Cerletic', 'founder', 'Executive'),
-- Employees
('john.dev@cerletic.com', 'John Developer', 'employee', 'Engineering'),
('sarah.designer@cerletic.com', 'Sarah Designer', 'employee', 'Design'),
('mike.ops@cerletic.com', 'Mike Operations', 'employee', 'Operations'),
('lisa.marketing@cerletic.com', 'Lisa Marketing', 'employee', 'Marketing'),
('david.sales@cerletic.com', 'David Sales', 'employee', 'Sales');

-- ============================================
-- PROJECTS
-- ============================================

INSERT INTO projects (name, description, status, owner_id, start_date, end_date, created_by) VALUES
('Company Website Redesign', 'Complete overhaul of the public company website with modern design and improved UX.', 'active', 2, '2026-01-01', '2026-03-31', 1),
('Internal Tools v2', 'Upgrade internal productivity tools and integrate with existing systems.', 'active', 2, '2026-01-15', '2026-04-30', 1),
('Marketing Campaign Q1', 'First quarter marketing initiatives including digital ads and content strategy.', 'active', 5, '2026-01-01', '2026-03-31', 1),
('Customer Portal', 'Self-service portal for customers to manage their accounts and support tickets.', 'on-hold', 2, '2026-02-01', '2026-06-30', 1),
('Sales Dashboard', 'Real-time analytics dashboard for the sales team.', 'completed', 6, '2025-10-01', '2025-12-31', 1);

-- ============================================
-- TASKS
-- ============================================

INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, created_by, deadline) VALUES
-- Website Redesign tasks
('Design homepage mockup', 'Create initial wireframes and high-fidelity mockups for the new homepage.', 'completed', 'high', 1, 3, 1, '2026-01-15'),
('Implement responsive layout', 'Build the responsive grid system and ensure mobile compatibility.', 'in-progress', 'high', 1, 2, 1, '2026-01-25'),
('Content migration', 'Transfer existing content to the new website structure.', 'todo', 'medium', 1, 2, 1, '2026-02-10'),
-- Internal Tools tasks
('API integration research', 'Research available APIs and document integration requirements.', 'completed', 'medium', 2, 2, 1, '2026-01-20'),
('Database schema design', 'Design the new database schema for tool upgrades.', 'in-progress', 'high', 2, 2, 1, '2026-01-30'),
('UI component library', 'Build reusable UI component library for internal tools.', 'todo', 'medium', 2, 3, 1, '2026-02-15'),
-- Marketing Campaign tasks
('Social media calendar', 'Plan and schedule Q1 social media content.', 'in-progress', 'medium', 3, 5, 1, '2026-01-20'),
('Email campaign setup', 'Configure email automation and create newsletter templates.', 'todo', 'high', 3, 5, 1, '2026-01-28'),
('Analytics dashboard setup', 'Set up tracking and analytics for campaign performance.', 'todo', 'low', 3, 5, 1, '2026-02-05'),
-- Operations tasks (unassigned to project)
('Review vendor contracts', 'Annual review of all vendor contracts and negotiations.', 'in-progress', 'high', NULL, 4, 1, '2026-01-31'),
('Office supplies inventory', 'Complete inventory of office supplies and order restocking.', 'todo', 'low', NULL, 4, 1, '2026-02-15'),
-- Sales tasks
('Q1 target planning', 'Define sales targets and quotas for Q1.', 'completed', 'urgent', NULL, 6, 1, '2026-01-10'),
('CRM data cleanup', 'Clean up outdated leads and update customer information.', 'in-progress', 'medium', NULL, 6, 1, '2026-01-20');

-- ============================================
-- ANNOUNCEMENTS
-- ============================================

INSERT INTO announcements (title, content, priority, author_id) VALUES
('Welcome to 2026!', 'Happy New Year everyone! Let''s make 2026 our best year yet. We have exciting projects ahead and I''m confident in our team''s ability to deliver excellence.', 'important', 1),
('New Project Management System', 'We are launching our new internal project management system today. Please take some time to explore the features and provide feedback.', 'normal', 1),
('Q4 Results Announcement', 'I''m thrilled to announce that we exceeded our Q4 targets by 15%! Thank you all for your hard work and dedication.', 'important', 1),
('Office Closure - Holiday', 'The office will be closed on January 26th for Republic Day. Enjoy the long weekend!', 'normal', 1),
('Team Building Event', 'Mark your calendars! We are planning a team building event for February 15th. More details coming soon.', 'normal', 1);

-- ============================================
-- COMPANY INFO
-- ============================================

INSERT INTO company_info (key, title, content, category) VALUES
-- General / About
('about', 'About Cerletic Automation', 'Cerletic Automation is a forward-thinking technology company specializing in automation solutions for modern businesses. Founded in 2023, we are committed to innovation, quality, and customer success. Our team of dedicated professionals works tirelessly to deliver cutting-edge solutions that drive efficiency and growth.', 'general'),
('mission', 'Our Mission', 'To empower businesses with intelligent automation solutions that transform operations and unlock new possibilities.', 'general'),
('vision', 'Our Vision', 'To be the global leader in business automation, making advanced technology accessible to organizations of all sizes.', 'general'),
-- Policies
('remote-work', 'Remote Work Policy', 'Cerletic Automation supports flexible work arrangements. Employees may work remotely up to 3 days per week with manager approval. Core hours are 10 AM - 4 PM IST for collaboration. All remote work must comply with security guidelines.', 'policy'),
('leave-policy', 'Leave Policy', 'Full-time employees are entitled to 24 days of paid leave annually, plus 10 public holidays. Sick leave is granted as needed with appropriate documentation. Maternity/Paternity leave follows statutory requirements.', 'policy'),
('code-of-conduct', 'Code of Conduct', 'All employees are expected to maintain the highest standards of professional conduct. This includes respect for colleagues, ethical business practices, and adherence to company values. Any violations should be reported to HR.', 'policy'),
-- Documents
('employee-handbook', 'Employee Handbook', 'The complete employee handbook is available in the shared drive. It contains detailed information about company policies, benefits, and procedures. Last updated: January 2026.', 'document'),
('security-guidelines', 'Security Guidelines', 'All employees must follow security best practices: use strong passwords, enable 2FA, never share credentials, and report suspicious activities immediately. Review the full security documentation quarterly.', 'document'),
('expense-policy', 'Expense Reimbursement', 'Business expenses must be submitted within 30 days via the expense portal. Receipts are required for all expenses over ₹500. Manager approval is needed for expenses exceeding ₹5000.', 'document');
