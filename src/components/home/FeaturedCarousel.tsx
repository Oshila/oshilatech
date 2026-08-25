// src/components/home/FeaturedCarousel.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Project } from '@/types';

interface FeaturedCarouselProps {
  projects: Project[];
}

export default function FeaturedCarousel({ projects }: FeaturedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const featuredProjects = projects.filter(p => p.featured);

  if (featuredProjects.length === 0) {
    return null;
  }

  const currentProject = featuredProjects[currentIndex];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isHovered) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
      }, 5000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isAutoPlaying, isHovered, featuredProjects.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(true);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  // Get screenshot URL
  const getScreenshotUrl = (link: string) => {
    return `https://api.microlink.io/?url=${encodeURIComponent(link)}&screenshot=true&embed=screenshot.url`;
  };

  return (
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
                  Featured Project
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
            {currentIndex + 1} / {featuredProjects.length}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {featuredProjects.length > 1 && (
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
      {featuredProjects.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {featuredProjects.map((_, index) => (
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
      <div className="absolute bottom-4 right-4 flex items-center gap-2">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="text-xs text-gray-400 hover:text-white transition-colors glass px-2 py-1 rounded"
        >
          {isAutoPlaying ? '⏸' : '▶'}
        </button>
      </div>
    </div>
  );
}