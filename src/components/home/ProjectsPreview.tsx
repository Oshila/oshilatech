// src/components/home/ProjectsPreview.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { projectService } from '@/services/projectService';
import { Project } from '@/types';
import SectionTitle from '../shared/SectionTitle';

export default function ProjectsPreview() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const ref = useRef(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getProjects();
      
      // EXCLUDE featured projects from the grid (they're shown in carousel)
      const nonFeatured = data.filter(p => !p.featured);
      
      // Show non-featured projects, or if none, show all projects
      const projectsToShow = nonFeatured.length > 0 
        ? nonFeatured.slice(0, 5) 
        : data.slice(0, 5);
      
      setProjects(projectsToShow);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isHovered && projects.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
      }, 5000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isAutoPlaying, isHovered, projects.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(true);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getScreenshotUrl = (link: string) => {
    return `https://api.microlink.io/?url=${encodeURIComponent(link)}&screenshot=true&embed=screenshot.url`;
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
            title="Recent Projects"
            subtitle="Check back soon for my latest work."
          />
          <div className="glass p-12 rounded-2xl">
            <p className="text-gray-400">No projects added yet. Check back soon!</p>
          </div>
        </div>
      </section>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle
          title="Recent Projects"
          subtitle="A collection of my recent work and experiments."
        />

        <div 
          className="relative w-full rounded-2xl overflow-hidden glass"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="relative h-[400px] md:h-[500px] w-full overflow-hidden"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={getScreenshotUrl(currentProject.link)}
                  alt={currentProject.title}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 text-xs bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-full border border-cyan-500/20">
                      Recent Project
                    </span>
                    {currentProject.client && (
                      <span className="text-xs text-gray-400">
                        {currentProject.client}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">
                    {currentProject.title}
                  </h2>
                  <p className="text-gray-300 text-sm md:text-base mb-4 line-clamp-2">
                    {currentProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {currentProject.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs glass rounded-full border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {currentProject.tech.length > 4 && (
                      <span className="px-2 py-1 text-xs text-gray-500">
                        +{currentProject.tech.length - 4}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={currentProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-105 text-sm"
                    >
                      Visit Project
                    </a>
                    <Link
                      href={`/projects/${currentProject.id}`}
                      className="px-6 py-2 glass text-white rounded-lg font-semibold hover:bg-white/5 transition-all text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>

              {/* Slide Counter */}
              <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs text-gray-400">
                {currentIndex + 1} / {projects.length}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {projects.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-cyan-400 transition-colors hover:bg-white/10"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-cyan-400 transition-colors hover:bg-white/10"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {projects.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-cyan-500 to-blue-500'
                      : 'bg-gray-600 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Auto-play indicator */}
          {projects.length > 1 && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="text-xs text-gray-400 hover:text-white transition-colors glass px-2 py-1 rounded"
              >
                {isAutoPlaying ? '⏸' : '▶'}
              </button>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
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