import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const educationData = [
  {
    id: 1,
    institution: 'Sree Vidyanikethan Engineering College',
    location: 'Tirupati, AP',
    degree: 'Bachelor of Technology in Electronics & Instrumentation',
    years: '2021 – 2025',
    scoreLabel: 'CGPA',
    score: '8.9',
    slideFrom: 'left'
  },
  {
    id: 2,
    institution: 'Guthikonda Sreeramulu Junior College',
    location: 'Nellore, AP',
    degree: 'Intermediate (MPC — Maths, Physics, Chemistry)',
    years: '2019 – 2021',
    scoreLabel: 'Score',
    score: '96%',
    slideFrom: 'right'
  },
  {
    id: 3,
    institution: 'Vivekananda High School',
    location: 'Nellore, AP',
    degree: 'SSC (Class X)',
    years: '2018 – 2019',
    scoreLabel: 'GPA',
    score: '9.8',
    slideFrom: 'left'
  }
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start text-left mb-16">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          EDUCATION
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Academic <span className="text-tsecondary">Ledger</span>
        </h2>
      </div>

      {/* Ledger Container */}
      <div className="border-t border-tborder">
        {educationData.map((item, idx) => {
          const isLeft = item.slideFrom === 'left';
          return (
            <motion.div
              key={item.id}
              className="border-b border-tborder py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center group hover:bg-tborder/10 transition-colors px-2 rounded-sm"
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.1 }}
            >
              {/* Left Column: Icon + Institution + Degree */}
              <div className="md:col-span-8 text-left flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-tsurface border border-tborder text-tsecondary group-hover:text-tprimary transition-colors shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-ttext group-hover:text-tprimary transition-colors">
                    {item.institution}
                  </h3>
                  <p className="font-sans text-sm text-ttextMuted mt-1">
                    {item.degree}
                  </p>
                  <span className="inline-block mt-1.5 font-mono text-[9px] text-ttextMuted bg-tbg border border-tborder px-2 py-0.5 rounded">
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Right Column: Date + Score */}
              <div className="md:col-span-4 flex md:flex-col items-baseline md:items-end justify-between md:justify-center gap-2 text-right mt-2 md:mt-0 border-t border-tborder/20 md:border-t-0 pt-3 md:pt-0">
                <span className="font-mono text-xs text-ttextMuted font-medium">
                  {item.years}
                </span>
                
                <div className="flex items-center gap-1.5 mt-1">
                  <Award className="w-4 h-4 text-tprimary" />
                  <span className="font-mono text-xs text-ttextMuted font-medium">
                    {item.scoreLabel}:
                  </span>
                  <span className="font-mono text-base font-bold text-tprimary tracking-tight">
                    {item.score}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;
