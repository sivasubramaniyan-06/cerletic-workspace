-- ============================================
-- Cerletic Workspace - Database Schema
-- ============================================
-- PostgreSQL database schema for the internal
-- company management portal.
-- 
-- Author: Cerletic Automation
-- Version: 1.0.0
-- ============================================

-- Drop existing tables (in correct order for FK constraints)
DROP TABLE IF EXISTS announcements CASCADE;
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS company_info CASCADE;
DROP TABLE IF EXISTS employees CASCADE;

-- ============================================
-- EMPLOYEES TABLE
-- ============================================
-- Stores all company employees including founders
-- Role can be 'founder' or 'employee'

CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'employee' CHECK (role IN ('founder', 'employee')),
    department VARCHAR(100),
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for role-based queries
CREATE INDEX idx_employees_role ON employees(role);

-- ============================================
-- PROJECTS TABLE
-- ============================================
-- Stores company projects with ownership

CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'on-hold', 'completed', 'cancelled')),
    owner_id INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    start_date DATE,
    end_date DATE,
    created_by INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for common queries
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_owner ON projects(owner_id);

-- ============================================
-- TASKS TABLE
-- ============================================
-- Stores tasks within projects

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'todo' CHECK (status IN ('todo', 'in-progress', 'completed')),
    priority VARCHAR(50) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    assignee_id INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    created_by INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    deadline DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for common queries
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_deadline ON tasks(deadline);

-- ============================================
-- ANNOUNCEMENTS TABLE
-- ============================================
-- Stores company-wide announcements

CREATE TABLE announcements (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    priority VARCHAR(50) DEFAULT 'normal' CHECK (priority IN ('normal', 'important', 'critical')),
    author_id INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for recent announcements
CREATE INDEX idx_announcements_published ON announcements(published_at DESC);

-- ============================================
-- COMPANY INFO TABLE
-- ============================================
-- Stores static company information

CREATE TABLE company_info (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255),
    content TEXT,
    category VARCHAR(100) CHECK (category IN ('general', 'policy', 'document')),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for category-based queries
CREATE INDEX idx_company_info_category ON company_info(category);

-- ============================================
-- TRIGGER: Update timestamp on update
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to tables with updated_at
CREATE TRIGGER update_employees_updated_at
    BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
    BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_info_updated_at
    BEFORE UPDATE ON company_info
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE employees IS 'All company employees including founders';
COMMENT ON TABLE projects IS 'Company projects with ownership and status tracking';
COMMENT ON TABLE tasks IS 'Individual tasks within projects';
COMMENT ON TABLE announcements IS 'Company-wide announcements from founders';
COMMENT ON TABLE company_info IS 'Static company information (about, policies, documents)';
