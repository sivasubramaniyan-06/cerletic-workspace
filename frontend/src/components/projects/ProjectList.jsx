/**
 * Project List Component
 * 
 * @description Grid of project cards from central state
 * @author Cerletic Automation
 */

'use client';

import ProjectCard from './ProjectCard';
import { useAppData } from '@/context/AppDataContext';

export default function ProjectList({ filter = 'all' }) {
    const { projects, getEmployee, getProjectTasks } = useAppData();

    // Filter projects by status
    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.status === filter);

    // Enrich projects with owner name and task count
    const enrichedProjects = filteredProjects.map(project => ({
        ...project,
        ownerName: getEmployee(project.ownerId)?.name || 'Unassigned',
        taskCount: getProjectTasks(project.id).length,
    }));

    if (enrichedProjects.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">No projects found.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrichedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
}
