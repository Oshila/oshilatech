// src/app/(routes)/projects/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { projectService } from '@/services/projectService';
import { Project } from '@/types';
import SectionTitle from '@/components/shared/SectionTitle';
import Card from '@/components/shared/Card';
import ProjectImage from '@/components/shared/ProjectImage';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading projects...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-red-400">{error}</p>
          <button 
            onClick={loadProjects}
            className="mt-4 px-6 py-2 glass text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle
          title="All Projects"
          subtitle="A collection of my work showcasing innovation and technical excellence."
        />

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="glass p-12 rounded-2xl">
              <p className="text-gray-400">No projects added yet. Check back soon!</p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="h-full cursor-pointer">
                  <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                    <ProjectImage 
                      link={project.link} 
                      imageUrl={project.imageUrl}
                      title={project.title}
                    />
                    {project.featured && (
                      <div className="absolute top-3 right-3 px-2 py-1 text-xs bg-gradient-to-r from-cyan-500/80 to-blue-500/80 text-white rounded-full">
                        Featured
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs glass rounded-full border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}