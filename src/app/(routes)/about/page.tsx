// src/app/(routes)/about/page.tsx
import { Metadata } from 'next';
import SectionTitle from '@/components/shared/SectionTitle';

export const metadata: Metadata = {
  title: 'About Me | David Oshilaru',
  description: 'Learn about David Oshila, a Full-Stack Developer & AI Enthusiast specializing in AI, Full-Stack Development, and App Development.',
};

const skills = [
  { category: 'Frontend Web', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Python', 'Go', 'GraphQL', 'PostgreSQL'] },
  { category: 'AI & Machine Learning', items: ['TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'LangChain'] },
  { category: 'Mobile Development', items: ['React Native', 'Flutter', 'iOS', 'Android'] },
  { category: 'Tools & Others', items: ['Git', 'Docker', 'AWS', 'Firebase', 'Vercel'] },
];

const experience = [
  {
    title: 'Full-Stack Developer',
    company: 'Tech Innovations Inc.',
    period: '2022 - Present',
    description: 'Leading development of AI-powered web and mobile applications. Building scalable full-stack solutions with React, Next.js, and Node.js.',
  },
  {
    title: 'AI Engineer',
    company: 'DataFlow Labs',
    period: '2020 - 2022',
    description: 'Developed machine learning models for predictive analytics and natural language processing. Built APIs to serve AI models in production.',
  },
  {
    title: 'Mobile Developer',
    company: 'AppWorks Studio',
    period: '2019 - 2020',
    description: 'Created cross-platform mobile applications using React Native and Flutter. Deployed apps to both iOS App Store and Google Play Store.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle title="About Me" subtitle="Get to know the person behind the code." />

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-4">My Journey</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                I'm David Oshila, a passionate Full-Stack Developer and AI 
                Enthusiast with a love for solving complex problems through 
                technology. My journey began with a curiosity for how things 
                work, which evolved into a career in software development.
              </p>
              <p>
                Today, I specialize in building intelligent applications that 
                combine the power of AI with robust full-stack development and 
                mobile technologies. I believe in creating solutions that are 
                not just functional, but also beautiful, intuitive, and 
                user-centric.
              </p>
              <p>
                I'm currently expanding my skills into App Development with 
                React Native and Flutter, aiming to deliver seamless experiences 
                across all platforms. When I'm not coding, you'll find me 
                exploring new technologies, contributing to open-source projects, 
                or sharing knowledge with the developer community.
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Skills & Expertise</h3>
            <div className="space-y-4">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h4 className="text-cyan-400 font-semibold mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 glass rounded-full text-sm border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 text-center">Experience</h3>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.title} className="glass p-6 rounded-2xl">
                <div className="flex flex-wrap justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                  <span className="text-sm text-cyan-400">{exp.period}</span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{exp.company}</p>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}