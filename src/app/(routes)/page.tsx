// src/app/(routes)/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/home/Hero';
import AboutPreview from '@/components/home/AboutPreview';
import ServicesPreview from '@/components/home/ServicesPreview';
import FeaturedCarousel from '@/components/home/FeaturedCarousel';
import { projectService } from '@/services/projectService';
import { Project } from '@/types';

export default function HomePage() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await projectService.getProjects();
      setAllProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      
      {/* All Projects - One Slideshow */}
      {!loading && allProjects.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Featured <span className="text-gradient">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto mt-2">
                Each project represents a commitment to excellence and innovation.
              </p>
            </div>
            <FeaturedCarousel projects={allProjects} />
            <div className="text-center mt-6">
              <a
                href="/projects"
                className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
              >
                View All Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}