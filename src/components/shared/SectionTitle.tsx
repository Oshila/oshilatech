// src/components/shared/SectionTitle.tsx
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({ title, subtitle, center = true }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
        {title.split(' ').map((word, i) => {
          if (word === 'My' || word === 'Our' || word === 'The') {
            return (
              <span key={i} className="text-white">
                {word}{' '}
              </span>
            );
          }
          if (i === title.split(' ').length - 1) {
            return (
              <span key={i} className="text-gradient">
                {word}
              </span>
            );
          }
          return (
            <span key={i} className="text-white">
              {word}{' '}
            </span>
          );
        })}
      </h2>
      <div className={`w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full ${center ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`text-gray-400 mt-4 max-w-2xl ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}