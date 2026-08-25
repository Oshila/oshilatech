// src/components/home/ServicesPreview.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Card from '../shared/Card';
import SectionTitle from '../shared/SectionTitle';

const services = [
  {
    title: 'AI & Machine Learning',
    description: 'Build intelligent applications with custom AI models, NLP, computer vision, and predictive analytics.',
    color: 'from-cyan-500 to-blue-500',
    icon: '◆',
  },
  {
    title: 'Full-Stack Development',
    description: 'End-to-end web applications with Next.js, React, Node.js, and modern database technologies.',
    color: 'from-blue-500 to-purple-500',
    icon: '◈',
  },
  {
    title: 'App Development',
    description: 'Cross-platform mobile applications with React Native, Flutter, and native technologies for iOS and Android.',
    color: 'from-purple-500 to-cyan-500',
    icon: '◇',
  },
  {
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces with focus on user experience, accessibility, and modern design trends.',
    color: 'from-cyan-500 to-purple-500',
    icon: '◊',
  },
];

export default function ServicesPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle
          title="My Services"
          subtitle="Leveraging cutting-edge technology to build solutions that drive innovation and deliver measurable results."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <div className="text-3xl text-cyan-400 mb-3">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                  {service.description}
                </p>
                <div className={`w-12 h-1 bg-gradient-to-r ${service.color} rounded-full`} />
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium inline-flex items-center gap-2"
          >
            View All Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}