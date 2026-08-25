// src/components/home/AboutPreview.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Button from '../shared/Button';

const stats = [
  { label: 'Projects Delivered', value: '20+' },
  { label: 'Years Experience', value: '3+' },
  { label: 'Happy Clients', value: '15+' },
  { label: 'Tech Stack', value: '10+' },
];

export default function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Digital Architect &{' '}
              <span className="text-gradient">Problem Solver</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm David Oshila, a passionate developer who bridges the gap between
              creative design and technical excellence. With a focus on AI,
              full-stack development, and cloud architecture, I build solutions
              that are both innovative and impactful.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              My approach combines deep technical knowledge with a user-centered
              mindset, ensuring that every project not only works flawlessly but
              also delivers an exceptional experience.
            </p>
            <Button href="/about">Learn More</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="glass p-6 rounded-2xl text-center hover:border-cyan-500/30 transition-all"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}