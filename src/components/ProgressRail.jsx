import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
];

const ProgressRail = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPercent(scrolled);

      // Detect active section
      let currentSection = 'home';
      for (const section of sections) {
        if (section.id === 'home') continue;
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            currentSection = section.id;
            break;
          }
        }
      }
      if (window.scrollY < 100) {
        currentSection = 'home';
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="hidden lg:flex progress-rail-container pointer-events-none">
      <div className="flex items-stretch gap-6 h-[340px]">
        {/* Progress bar line */}
        <div className="relative w-[2px] bg-tborder rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-tprimary origin-top rounded-full"
            style={{ height: `${scrollPercent}%` }}
          />
        </div>

        {/* Section labels */}
        <div className="flex flex-col justify-between py-2 pointer-events-auto">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => handleClick(section.id)}
                className={`text-left font-mono text-[9px] tracking-widest focus-ring p-1 rounded-sm origin-left transition-all duration-300 ${
                  isActive
                    ? 'text-tsecondary font-bold translate-x-2 scale-110'
                    : 'text-ttextMuted hover:text-ttext translate-x-0'
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressRail;
