// src/components/home/ProjectsPreview.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import Link from 'next/link';
import { projectService } from '@/services/projectService';
import { Project } from '@/types';
import Card from '../shared/Card';
import SectionTitle from '../shared/SectionTitle';

// Website screenshot service
const getScreenshotUrl = (url: string) => {
  // Using screenshots.ws - a free screenshot service
  return `https://api.screenshotmachine.com/?key=YOUR_API_KEY&url=${encodeURIComponent(url)}&dimension=1024x768&format=jpg&cacheLimit=0`;
};

export default function ProjectsPreview() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getProjects();
      setProjects(data.slice(0, 3)); // Show only first 3 projects
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl text-center">
          <SectionTitle
            title="Featured Projects"
            subtitle="Check back soon for my latest work."
          />
          <div className="glass p-12 rounded-2xl">
            <p className="text-gray-400">No projects added yet. Check back soon!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle
          title="Featured Projects"
          subtitle="Each project represents a commitment to excellence and innovation."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            // Use provided image or generate screenshot URL
            const imageUrl = project.imageUrl || 
              `https://api.microlink.io/?url=${encodeURIComponent(project.link)}&screenshot=true&embed=screenshot.url`;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <Card className="h-full cursor-pointer">
                    <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                      <img
                        src={imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          // Fallback if image fails to load
                          (e.target as HTMLImageElement).src = '';
                          (e.target as HTMLImageElement).className = 'hidden';
                          // Show fallback icon
                          const parent = (e.target as HTMLImageElement).parentElement;
                          if (parent) {
                            const fallback = document.createElement('div');
                            fallback.className = 'w-full h-full flex items-center justify-center text-4xl text-gray-600';
                            fallback.textContent = '◆';
                            parent.appendChild(fallback);
                          }
                        }}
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
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs glass rounded-full border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-1 text-xs text-gray-500">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                  </Card>
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium inline-flex items-center gap-2"
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}