// src/app/(routes)/services/page.tsx
import { Metadata } from 'next';
import SectionTitle from '@/components/shared/SectionTitle';

export const metadata: Metadata = {
  title: 'Services | David Oshila',
  description: 'Explore my services including AI & Machine Learning, Full-Stack Development, App Development, and UI/UX Design.',
};

const services = [
  {
    title: 'AI & Machine Learning',
    description: 'Build intelligent applications with custom AI models, NLP, computer vision, and predictive analytics.',
    icon: '◆',
    details: [
      'Custom AI model development',
      'Natural Language Processing',
      'Computer Vision solutions',
      'Predictive analytics',
      'Recommendation systems',
    ],
  },
  {
    title: 'Full-Stack Development',
    description: 'End-to-end web applications with Next.js, React, Node.js, and modern database technologies.',
    icon: '◈',
    details: [
      'Web applications & APIs',
      'Database design & optimization',
      'Performance tuning',
      'Testing & QA',
      'DevOps & CI/CD',
    ],
  },
  {
    title: 'App Development',
    description: 'Cross-platform mobile applications with React Native, Flutter, and native technologies for iOS and Android.',
    icon: '◇',
    details: [
      'React Native development',
      'Flutter applications',
      'iOS & Android native',
      'App store deployment',
      'Mobile UI/UX design',
    ],
  },
  {
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces with focus on user experience, accessibility, and modern design trends.',
    icon: '◊',
    details: [
      'User research & testing',
      'Wireframing & prototyping',
      'Visual design systems',
      'Design systems & components',
      'Accessibility (WCAG)',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle
          title="My Services"
          subtitle="Leveraging cutting-edge technology to build solutions that drive innovation and deliver measurable results."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div key={service.title} className="glass p-8 rounded-2xl glass-hover">
              <div className="text-3xl text-cyan-400 mb-3">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-white">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-cyan-400 mt-1">▸</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}